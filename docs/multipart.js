import { Receiver, decode } from './gitbeam.js'

const gifLimit = 64 * 1024 * 1024
const jsonLimit = 8 * 1024 * 1024
const hash = (value) =>
  typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)

export function manifestURL(link) {
  const url = new URL(link)
  if (url.protocol !== 'https:' || url.username || url.password || url.port)
    throw Error('Use a public HTTPS link.')
  if (
    url.hostname === 'github.com' &&
    /^\/[^/]+\/[^/]+\/blob\//.test(url.pathname)
  ) {
    url.hostname = 'raw.githubusercontent.com'
    url.pathname = url.pathname.replace(/^(\/[^/]+\/[^/]+)\/blob\//, '$1/')
  }
  if (
    !(
      url.hostname === 'raw.githubusercontent.com' ||
      url.hostname.endsWith('.github.io')
    ) ||
    !url.pathname.endsWith('/transfer.json')
  )
    throw Error('Paste a GitHub or GitHub Pages link to transfer.json.')
  url.search = url.hash = ''
  return url
}

async function download(url, limit) {
  const response = await fetch(url, {
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
  })
  if (!response.ok)
    throw Error(
      'Download failed for ' +
        url.pathname.split('/').pop() +
        '. Retry or select local files.',
    )
  const reader = response.body.getReader()
  const chunks = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) return new Blob(chunks)
    if ((size += value.length) > limit) {
      await reader.cancel()
      throw Error('Download exceeds the file size limit.')
    }
    chunks.push(value)
  }
}

async function readManifest(blob) {
  if (blob.size > jsonLimit) throw Error('Manifest too large.')
  const m = JSON.parse(await blob.text())
  if (
    !hash(m?.sha256) ||
    typeof m.name !== 'string' ||
    !m.name ||
    m.name.length > 128 ||
    !Number.isSafeInteger(m.bytes) ||
    m.bytes < 1 ||
    m.bytes > 134217728 ||
    !Array.isArray(m.parts) ||
    !m.parts.length ||
    m.parts.length > 24000 ||
    !m.parts.every(
      (p, i) =>
        p?.file === 'part-' + String(i + 1).padStart(3, '0') + '.gif' &&
        hash(p.sha256) &&
        Number.isInteger(p.frames) &&
        p.frames >= 1 &&
        p.frames <= 2400,
    )
  )
    throw Error('Choose a valid GitBeam transfer.json.')
  return m
}

async function digest(file) {
  if (file.size > gifLimit) throw Error('GIF too large.')
  const result = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  return Array.from(new Uint8Array(result), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('')
}

// A session lives in one Decoder tab. Camera checkpoints use a separate Receiver.
export class ImportSession {
  receiver = new Receiver()
  seen = new Set()

  async read(source, report) {
    const remote = typeof source === 'string' ? manifestURL(source) : null
    const files = remote ? [] : Array.from(source)
    const manifests = files.filter((f) => /\.json$/i.test(f.name))
    if (manifests.length > 1) throw Error('Choose one transfer at a time.')
    const descriptor = remote ? await download(remote, jsonLimit) : manifests[0]
    const r = this.receiver
    if (descriptor) {
      const m = await readManifest(descriptor)
      if (
        (r.total && (r.sha256 !== m.sha256 || r.length !== m.bytes)) ||
        (this.manifest && this.manifest.sha256 !== m.sha256)
      )
        throw Error(
          'Different transfer. Choose matching parts or select Start over.',
        )
      const byHash = new Map(
        m.parts.map((p, i) => [p.sha256, { ...p, index: i + 1 }]),
      )
      for (const id of this.seen)
        if (!byHash.has(id))
          throw Error('This manifest does not match the imported GIFs.')
      this.manifest = m
      this.byHash = byHash
    }
    const queue = remote
      ? this.manifest.parts
      : files
          .filter((f) => f !== descriptor)
          .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
    let unmatched = false
    for (const entry of queue) {
      if (r.complete) break
      if (remote && this.seen.has(entry.sha256)) continue
      const name = remote ? entry.file : entry.name
      report((remote ? 'Downloading ' : 'Checking ') + name)
      const file = remote
        ? await download(new URL(name, remote), gifLimit)
        : entry
      const id = await digest(file)
      const part = this.byHash?.get(id)
      if ((remote && id !== entry.sha256) || (this.manifest && !part))
        throw Error(
          name + ' failed the manifest checksum. Choose the original GIF.',
        )
      if (this.seen.has(id)) continue
      const before = r.received
      const label = part
        ? 'Part ' + part.index + ' of ' + this.manifest.parts.length
        : name
      await decode(file, {
        receiver: r,
        frames: part?.frames,
        onProgress: (ratio, frame, count) =>
          report(
            label + ' · ' + Math.floor((frame * 100) / count) + '%',
            ratio,
          ),
      })
      if (
        this.manifest &&
        r.total &&
        (r.sha256 !== this.manifest.sha256 || r.length !== this.manifest.bytes)
      )
        throw Error(
          'GIF contents do not match the manifest. Select Start over.',
        )
      // A short part may contain only redundant codes from an already sealed group.
      if (!part && before === r.received) {
        unmatched = true
        continue
      }
      this.seen.add(id)
    }
    if (r.complete) {
      if (
        this.manifest &&
        (r.sha256 !== this.manifest.sha256 || r.length !== this.manifest.bytes)
      )
        throw Error(
          'GIF contents do not match the manifest. Select Start over.',
        )
      report('Verifying SHA-256…', 1)
      return r.finish()
    }
    if (unmatched)
      throw Error(
        'Some GIFs added no matching codes. Choose the remaining parts of the same transfer.',
      )
    const missing = this.manifest?.parts.find((p) => !this.seen.has(p.sha256))
    if (this.manifest && !missing)
      throw Error('Missing codes. Check the original GIFs and start over.')
    report(
      missing
        ? 'Choose ' + missing.file + ' or load the remaining parts by link.'
        : 'Choose the next GIF or select all remaining parts.',
      r.received / r.total || 0,
    )
  }
}
