#!/usr/bin/env node
import{openAsBlob as y}from"node:fs";import{writeFile as u,stat as h,mkdir as x,rename as k,mkdtemp as S,rm as v}from"node:fs/promises";import{basename as C,dirname as g,resolve as R,join as s}from"node:path";import{createHash as U}from"node:crypto";import{encodeParts as O,fileHash as j}from"./docs/gitbeam.js";function B(e,i){return`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GitBeam transfer</title>
<style>
body{margin:0;background:#17201d;color:white;font:16px system-ui;text-align:center}
main{max-width:100%;display:grid;justify-items:center;gap:12px;padding:14px}
img{width:min(95vw,75dvh);image-rendering:pixelated;background:white}
button,a{font:inherit;background:#ff804c;color:#101512;padding:9px 15px;border:0;border-radius:8px;text-decoration:none}
button:disabled{opacity:.6}small{max-width:95vw;overflow-wrap:anywhere}
</style>
<main><strong id="label" role="status">Loading transfer\u2026</strong>
<img alt="Single QR GitBeam transfer" hidden>
<div><button disabled>Pause</button> <a href="https://rushikeshkatari.github.io/gitbeam/decoder/" target="_blank" rel="noopener">Open decoder \u2197</a></div>
<button id="clear">Clear cached GIFs</button><small>SHA-256 ${i}</small><small>Powered by GitBeam by Rushikesh Katari</small></main>
<script>
const parts=${JSON.stringify(e)}, img=document.querySelector('img'),label=document.querySelector('strong'),button=document.querySelector('button')
const key='gitbeam-player-${i}-'+parts[0].sha256
let index=0,timer,paused=false,cache,url,cleared=false
const position=()=>{try{return Number(localStorage.getItem(key))||0}catch{return 0}}
const fail=()=>{if(!cleared)label.textContent='Could not load parts. Check HTTPS, storage space and the GIF files.'}
async function next(){
  clearTimeout(timer)
  const part=parts[index]
  const response=await cache.match(part.file)
  if(!response)throw Error()
  const blob=await response.blob()
  if(cleared)return
  if(url)URL.revokeObjectURL(url)
  url=URL.createObjectURL(blob)
  try{localStorage.setItem(key,String(index))}catch{}
  label.textContent='Part '+(index+1)+' of '+parts.length+' \xB7 Offline ready'
  img.onload=()=>{
    if(!paused&&parts.length>1)timer=setTimeout(()=>{index=(index+1)%parts.length;next().catch(fail)},part.frames*200+350)
  }
  img.hidden=false
  img.src=url
}
button.onclick=()=>{
  paused=!paused
  clearTimeout(timer)
  button.textContent=paused?'Resume switching':'Hold this part'
  if(!paused)next().catch(fail)
}
document.querySelector('#clear').onclick=async()=>{
  if(!confirm('Remove this transfer from browser storage?'))return
  cleared=true;clearTimeout(timer)
  if(url)URL.revokeObjectURL(url)
  await caches.delete(key)
  try{localStorage.removeItem(key)}catch{}
  img.hidden=true;button.disabled=true;label.textContent='Cleared. Reload to prepare again.'
}
async function prepare(){
  cache=await caches.open(key)
  for(const [i,part] of parts.entries()){
    if(cleared)return
    label.textContent='Checking part '+(i+1)+' of '+parts.length
    const res=await cache.match(part.file)||await fetch(part.file)
    if(!res.ok)throw Error()
    const bytes=await res.arrayBuffer()
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
    if(hash!==part.sha256){await cache.delete(part.file);throw Error()}
    if(!cleared)await cache.put(part.file,new Response(bytes,{headers:{'Content-Type':'image/gif'}}))
  }
  if(cleared)return
  index=position()%parts.length
  button.disabled=false
  button.hidden=parts.length===1
  button.textContent='Hold this part'
  await next()
}
prepare().catch(fail)
</script></html>`}const E=e=>U("sha256").update(e).digest("hex");async function H(){const[e,i="gitbeam",b="2400",...w]=process.argv.slice(2);if(!e||e==="--help"||w.length){console.log("Usage: gitbeam <release-file> [new-output-directory] [frames-per-GIF, 1\u20132400]"),console.log("Default output: gitbeam/ (choose gitbeam/v2 for a new release)."),e!=="--help"&&(process.exitCode=1);return}const o=Number(b);if(!Number.isInteger(o)||o<1||o>2400)throw Error("Use 1\u20132400 frames per GIF.");const n=await h(e);if(!n.isFile()||n.size<1||n.size>134217728)throw Error("Use a file from 1 byte through 128 MiB.");const r=R(i);if(await h(r).then(()=>!0,t=>{if(t.code!=="ENOENT")throw t;return!1}))throw Error("Output exists. Choose a new folder.");const f=C(e),l=await y(e);Object.defineProperty(l,"name",{value:f});const c=Buffer.from(await j(l)).toString("hex");await x(g(r),{recursive:!0});const a=await S(s(g(r),".gitbeam-"));try{const t=[];for await(const p of O(l,{maxFrames:o})){const d="part-"+String(t.length+1).padStart(3,"0")+".gif",m=new Uint8Array(await p.gif.arrayBuffer());await u(s(a,d),m),t.push({file:d,frames:p.length,sha256:E(m)}),console.log(d,m.length,"bytes")}await u(s(a,"index.html"),B(t,c)),await u(s(a,"transfer.json"),JSON.stringify({name:f,bytes:n.size,sha256:c,parts:t},null,2)+`
`),await k(a,r),console.log("Created",r,`
SHA-256`,c)}finally{await v(a,{recursive:!0,force:!0})}}H().catch(e=>{console.error(e.message),process.exitCode=1});
