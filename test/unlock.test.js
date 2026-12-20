import test from 'node:test'
import assert from 'node:assert/strict'
import {transform} from '../docs/protect.js'
import {isProtected,unlock} from '../docs/unlock.js'
import {encodeParts} from '../docs/gitbeam.js'
import {ImportSession} from '../docs/multipart.js'
const phrase='temporary demo phrase'
const plain=new File(['office records'.repeat(60)],'demo.apk')
test('ordinary data, empty and misleading names skip the prompt',async()=>{
  for(const f of [plain,new File([],'a'),new File([plain],'fake.gblock'),new File(['GBLOCK01'],'tiny')])
    assert.equal(await isProtected(f),false)
})
test('recover protected GIF, retry wrong phrase and restore original name and bytes',async()=>{
  const locked=await transform(await plain.arrayBuffer(),phrase,false)
  assert.ok(await isProtected(new File([locked],'no-extension')))
  const file=new File([locked],'demo.apk.gblock')
  const gifs=[]
  for await (const part of encodeParts(file,{maxFrames:2}))
    gifs.push(new File([part.gif],gifs.length+'.gif'))
  const result=await new ImportSession().read(gifs,()=>{})
  assert.ok(await isProtected(result))
  await assert.rejects(unlock(result,'incorrect phrase'))
  const output=await unlock(result,phrase)
  assert.equal(output.name,plain.name)
  assert.deepEqual(await output.arrayBuffer(),await plain.arrayBuffer())
})
