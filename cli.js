#!/usr/bin/env node
import{readFile as v,writeFile as p,stat as f,mkdir as S,rename as k,mkdtemp as C,rm as F}from"node:fs/promises";import{basename as O,dirname as g,resolve as B,join as n}from"node:path";import{createHash as E}from"node:crypto";import{encodeParts as H}from"./docs/gitbeam.js";function U(t,o){return`<!doctype html>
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
<img alt="5 by 5 GitBeam transfer" hidden>
<div><button disabled>Pause</button> <a href="https://rushikeshkatari.github.io/gitbeam/decoder/" target="_blank" rel="noopener">Open decoder \u2197</a></div>
<small>SHA-256 ${o}</small><small>Powered by GitBeam by Rushikesh Katari</small></main>
<script>
const parts=${JSON.stringify(t)}, img=document.querySelector('img'),label=document.querySelector('strong'),button=document.querySelector('button')
let index=0,timer,paused=false
function next(){
  clearTimeout(timer)
  const part=parts[index]
  label.textContent='Part '+(index+1)+' of '+parts.length+' \xB7 Offline ready'
  img.onload=()=>{
    if(!paused)timer=setTimeout(()=>{index=(index+1)%parts.length;next()},part.frames*200+350)
  }
  img.hidden=false
  img.src=part.url
}
button.onclick=()=>{
  paused=!paused
  clearTimeout(timer)
  button.textContent=paused?'Resume switching':'Hold this part'
  if(!paused)next()
}
async function prepare(){
  for(const [i,part] of parts.entries()){
    label.textContent='Loading part '+(i+1)+' of '+parts.length
    const res=await fetch(part.file)
    if(!res.ok)throw Error()
    const bytes=await res.arrayBuffer()
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
    if(hash!==part.sha256)throw Error()
    part.url=URL.createObjectURL(new Blob([bytes],{type:'image/gif'}))
  }
  button.disabled=false
  button.hidden=parts.length===1
  button.textContent='Hold this part'
  next()
}
prepare().catch(()=>label.textContent='Could not verify the GIFs. Open this page over HTTPS and reload with all parts available.')
</script></html>`}const b=t=>E("sha256").update(t).digest("hex");async function A(){const[t,o="gitbeam-transfer",w="96",...y]=process.argv.slice(2);if(!t||t==="--help"||y.length){console.log("Usage: gitbeam <release-file> [new-output-directory] [frames-per-GIF, 1\u201396]"),t!=="--help"&&(process.exitCode=1);return}const i=Number(w);if(!Number.isInteger(i)||i<1||i>96)throw Error("Use 1\u201396 frames per GIF.");const s=await f(t);if(!s.isFile()||s.size<1||s.size>10485760)throw Error("Use a file from 1 byte through 10 MiB.");const r=B(o);if(await f(r).then(()=>!0,e=>{if(e.code!=="ENOENT")throw e;return!1}))throw Error("Output exists. Choose a new folder.");const l=await v(t),d=b(l),u=O(t),x=new File([l],u);await S(g(r),{recursive:!0});const a=await C(n(g(r),".gitbeam-"));try{const e=[];for await(const h of H(x,{maxFrames:i})){const c="part-"+String(e.length+1).padStart(3,"0")+".gif",m=new Uint8Array(await h.gif.arrayBuffer());await p(n(a,c),m),e.push({file:c,frames:h.length,sha256:b(m)}),console.log(c,m.length,"bytes")}await p(n(a,"index.html"),U(e,d)),await p(n(a,"transfer.json"),JSON.stringify({name:u,bytes:l.length,sha256:d,parts:e},null,2)+`
`),await k(a,r),console.log("Created",r,`
SHA-256`,d)}finally{await F(a,{recursive:!0,force:!0})}}A().catch(t=>{console.error(t.message),process.exitCode=1});
