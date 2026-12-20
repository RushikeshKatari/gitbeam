import {transform} from './protect.js'

// A manifest or filename alone is not evidence of encryption.
export async function isProtected(file) {
  if (file.size <= 52) return false
  const header = new Uint8Array(await file.slice(0,8).arrayBuffer())
  return new TextEncoder().encode('GBLOCK01').every((value,i) => header[i] === value)
}

export async function unlock(file, phrase) {
  const data = await transform(await file.arrayBuffer(), phrase, true)
  const name = file.name.replace(/\.gblock$/i,'') || 'recovered.bin'
  return new File([data], name, {type:'application/octet-stream'})
}

export function askToUnlock(file) {
  return new Promise(resolve => {
    const dialog = document.createElement('dialog')
    dialog.className = 'unlockDialog'
    dialog.innerHTML = `
      <form>
        <h2>Unlock this file</h2>
        <p class="fileName"></p>
        <p>GitBeam verified this encrypted transfer. Enter its passphrase on this device. Never enter your GitHub password here.</p>
        <label>Transfer passphrase
          <input autofocus type="password" minlength="12" required autocomplete="off">
        </label>
        <p role="status" aria-live="polite"></p>
        <button type="submit">Unlock file</button>
        <button type="button">Keep encrypted</button>
      </form>`
    const form = dialog.querySelector('form')
    const input = form.querySelector('input')
    const status = form.querySelector('[role=status]')
    const [submit, keep] = form.querySelectorAll('button')
    form.querySelector('.fileName').textContent = file.name
    function finish(value) {
      input.value = ''
      dialog.close()
      dialog.remove()
      resolve(value)
    }
    dialog.oncancel = e => { e.preventDefault(); if (!submit.disabled) finish(file) }
    keep.onclick = () => finish(file)
    form.onsubmit = async e => {
      e.preventDefault()
      if (submit.disabled) return
      submit.disabled = keep.disabled = input.disabled = true
      status.textContent = 'Unlocking on this device…'
      try {
        finish(await unlock(file,input.value))
      } catch (err) {
        status.textContent = err.name === 'OperationError'
          ? 'Incorrect passphrase or damaged file. Try again.'
          : 'Cannot unlock here. Keep the encrypted file and try Protect in a secure browser.'
        input.value = ''
        submit.disabled = keep.disabled = input.disabled = false
        input.focus()
      }
    }
    document.body.append(dialog)
    dialog.showModal()
  })
}
