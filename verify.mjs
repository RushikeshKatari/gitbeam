// Verify a local GitBeam transfer without camera or browser access.
import {readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {Receiver} from './docs/gitbeam.js'
import {GifReader} from 'omggif'
import jsQR from 'jsqr'
const dir=process.argv[2]
if(!dir) throw Error('Usage: node verify.mjs DIRECTORY [TRUSTED_SHA256] [OUTPUT_PATH]')
const digest=b=>createHash('sha256').update(b).digest('hex')
const manifest=JSON.parse(await readFile(join(dir,'transfer.json'),'utf8'))
if(!Array.isArray(manifest.parts)||!manifest.parts.length)throw Error('Missing parts')
const receiver=new Receiver()
let scanned=0
for(const part of manifest.parts){
 if(!/^part-\d+\.gif$/.test(part.file))throw Error('Invalid part name')
 const bytes=await readFile(join(dir,part.file))
 if(digest(bytes)!==part.sha256)throw Error('Damaged part '+part.file)
 const gif=new GifReader(bytes)
 if(gif.width!==190||gif.height!==190||gif.numFrames()!==part.frames)throw Error('Expected one QR per frame')
 const pixels=new Uint8ClampedArray(190*190*4)
 for(let i=0;i<gif.numFrames()&&!receiver.complete;i++){
  gif.decodeAndBlitFrameRGBA(i,pixels)
  const qr=jsQR(pixels,190,190,{inversionAttempts:'dontInvert'})
  if(qr)receiver.add(qr.binaryData)
  scanned++
 }
}
const result=await receiver.finish()
const actual=digest(new Uint8Array(await result.arrayBuffer()))
if(result.name!==manifest.name||result.size!==manifest.bytes||actual!==manifest.sha256|| (process.argv[3]&&actual!==process.argv[3]))throw Error('Recovered file mismatch')
if(process.argv[4]){
 if(!process.argv[3])throw Error('Provide a trusted SHA-256 digest to save the file')
 await writeFile(process.argv[4],new Uint8Array(await result.arrayBuffer()),{flag:'wx'})
}
console.log(result.name,result.size,'bytes verified from',scanned,'frames',actual)
