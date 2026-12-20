// Versioned envelope: magic, random salt, GCM nonce, authenticated ciphertext.
const magic=new TextEncoder().encode('GBLOCK01')
const limit=128*1024*1024
export async function transform(input,password,unlock){
 if(password.length<12)throw Error('Use at least 12 characters.')
 const bytes=new Uint8Array(input)
 if(!bytes.length||bytes.length>limit-(unlock?0:52))throw Error('Choose a nonempty file within the transfer limit.')
 if(unlock&&(bytes.length<=52||!magic.every((b,i)=>b===bytes[i])))throw Error('Choose a GitBeam protected file.')
 const salt=unlock?bytes.slice(8,24):crypto.getRandomValues(new Uint8Array(16))
 const iv=unlock?bytes.slice(24,36):crypto.getRandomValues(new Uint8Array(12))
 const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey'])
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const params={name:'AES-GCM',iv,additionalData:magic}
 if(unlock)return new Blob([await crypto.subtle.decrypt(params,key,bytes.slice(36))])
 return new Blob([magic,salt,iv,await crypto.subtle.encrypt(params,key,bytes)])
}
if(typeof document!=='undefined' && document.querySelector('form input[name=pass]')){
 const form=document.querySelector('form input[name=pass]').form
 form.onsubmit=async event=>{
  event.preventDefault()
  const file=form.elements.source.files[0],unlock=event.submitter.value==='unlock'
  const status=document.querySelector('output')
  status.textContent='Processing locally…'
  try{
   if(file.size>limit)throw Error('File exceeds 128 MiB.')
   const result=await transform(await file.arrayBuffer(),form.elements.pass.value,unlock)
   const a=document.createElement('a')
   a.href=URL.createObjectURL(result)
   a.download=unlock?file.name.replace(/\.gblock$/i,'')||'recovered.bin':file.name+'.gblock'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),60000)
   status.textContent=unlock?'Decrypted. Check your downloads.':'Open Encoder and select the downloaded .gblock file.'
  }catch(e){status.textContent=e.name==='OperationError'?'Incorrect passphrase or damaged file.':e.message}
  finally{form.elements.pass.value=''}
 }
}
