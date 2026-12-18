import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { encodeParts, decode } from '../docs/gitbeam.js'
import { ImportSession } from '../docs/multipart.js'

const sha = async (blob) =>
  createHash('sha256')
    .update(new Uint8Array(await blob.arrayBuffer()))
    .digest('hex')
const source = new File(['multipart test'.repeat(350)], 'original.txt')
const manifest = {
  name: source.name,
  bytes: source.size,
  sha256: await sha(source),
  parts: [],
}
const gifs = []
for await (const { gif, length } of encodeParts(source, { maxFrames: 4 })) {
  const file = 'part-' + String(gifs.length + 1).padStart(3, '0') + '.gif'
  manifest.parts.push({ file, frames: length, sha256: await sha(gif) })
  gifs.push(new File([gif], file))
}
const json = new File([JSON.stringify(manifest)], 'transfer.json')
const report = () => {}
async function verify(result) {
  assert.equal(result.name, source.name)
  assert.equal(await sha(result), manifest.sha256)
}

test('sorts multiple GIFs and skips duplicates without a manifest', async () => {
  const session = new ImportSession()
  await verify(await session.read([...gifs, gifs[0]].reverse(), report))
})
test('retains progress through missing and corrupted local parts', async () => {
  const session = new ImportSession()
  assert.equal(await session.read([json, gifs[0]], report), undefined)
  const count = session.receiver.received
  assert.ok(count > 0)
  await assert.rejects(
    session.read([new File(['bad'], gifs[1].name)], report),
    /checksum/,
  )
  assert.equal(session.receiver.received, count)
  await verify(await session.read(gifs.slice(1), report))
})
test('fetches parts in order and retries only the failed and remaining parts', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url.hostname, 'raw.githubusercontent.com')
    if (url.pathname.endsWith('transfer.json')) return new Response(json)
    const file = gifs.find((f) => url.pathname.endsWith('/' + f.name))
    calls.push(file.name)
    return new Response(calls.length === 2 ? 'broken' : file)
  })
  const session = new ImportSession()
  const link = 'https://github.com/example/repo/blob/main/release/transfer.json'
  await assert.rejects(session.read(link, report), /checksum/)
  await verify(await session.read(link, report))
  assert.deepEqual(calls.slice(0, 3), [
    gifs[0].name,
    gifs[1].name,
    gifs[1].name,
  ])
})
test('standalone decode still returns the original file', async () => {
  for await (const { gif } of encodeParts(source))
    await verify(await decode(gif))
})
test('continues past redundant parts in a multi-group transfer', async () => {
  const large = new File([new Uint8Array(85000)], 'two-groups.bin')
  const parts = []
  for await (const { gif } of encodeParts(large, { maxFrames: 20 }))
    parts.push(new File([gif], 'part-' + (parts.length + 1) + '.gif'))
  const output = await new ImportSession().read(parts, report)
  assert.equal(await sha(output), await sha(large))
})
