import assert from 'node:assert/strict'
import {transform} from './docs/protect.js'
const sample=new TextEncoder().encode('FileManager transfer')
const pass='a sample test phrase'
const locked=await (await transform(sample,pass,false)).arrayBuffer()
assert.deepEqual(new Uint8Array(await (await transform(locked,pass,true)).arrayBuffer()),sample)
await assert.rejects(transform(locked,'wrong sample passphrase',true))
new Uint8Array(locked)[40]^=1
await assert.rejects(transform(locked,pass,true))
console.log('PASS round trip, wrong passphrase and changed ciphertext')
