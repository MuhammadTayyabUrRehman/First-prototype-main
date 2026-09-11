import { writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const pages = await (await fetch('http://127.0.0.1:9232/json')).json()
const ws = new WebSocket(pages.find(p => p.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let id=0
const pending=new Map(), report={}
ws.addEventListener('message',event=>{const m=JSON.parse(event.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id)}})
const call=(method,params={})=>new Promise(resolve=>{pending.set(++id,resolve);ws.send(JSON.stringify({id,method,params}))})
const run=async expression=>(await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})).result?.result?.value
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const key=async key=>{const code=key===' '?'Space':key,windowsVirtualKeyCode=key==='Enter'?13:key==='Escape'?27:key==='Tab'?9:32;await call('Input.dispatchKeyEvent',{type:'keyDown',key,code,windowsVirtualKeyCode,...(key==='Enter'?{text:'\r'}:{})});await call('Input.dispatchKeyEvent',{type:'keyUp',key,code,windowsVirtualKeyCode})}
const screenshot=async name=>{const r=await call('Page.captureScreenshot',{format:'png'});await writeFile(join(tmpdir(),'neptabolt-main-qa',name+'.png'),Buffer.from(r.result.data,'base64'))}
await call('Page.enable');await call('Runtime.enable');await call('Network.enable')
await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await call('Page.navigate',{url:'http://127.0.0.1:5179/'});await wait(2000)
report.initialVideos=await run(`[...document.querySelectorAll('video')].map(v=>v.getAttribute('src'))`)
report.capabilities=[]
for(let i=0;i<7;i++){
  await run(`document.querySelectorAll('.capability-entry button')[${i}].focus()`);await key(' ');await wait(40)
  report.capabilities.push(await run(`({pressed:document.querySelectorAll('.capability-entry button')[${i}].getAttribute('aria-pressed'),title:document.querySelector('.capability-canvas h3').textContent})`))
}
report.ownership=[]
for(let i=0;i<3;i++){
  await run(`document.querySelectorAll('.ownership-row__trigger')[${i}].focus()`);await key(' ')
  report.ownership.push(await run(`document.querySelectorAll('.ownership-row__trigger')[${i}].getAttribute('aria-expanded')`))
}
report.media=[]
for(let i=0;i<6;i++){
  await run(`document.querySelectorAll('.labs-media')[${i}].scrollIntoView({behavior:'instant',block:'center'})`);await wait(1100)
  report.media.push(await run(`(()=>{const e=document.querySelectorAll('.labs-media')[${i}],v=e.querySelector('video'),r=e.getBoundingClientRect();return {poster:e.querySelector('img').getAttribute('src'),src:v?.getAttribute('src'),ready:v?.readyState,playing:v?!v.paused:false,ratio:r.width/r.height,offscreenPlaying:[...document.querySelectorAll('video')].filter(v=>!v.paused&&(v.getBoundingClientRect().bottom < -60 || v.getBoundingClientRect().top > innerHeight+60)).length}})()`))
}
await run(`scrollTo({top:0,behavior:'instant'})`);await wait(700)
report.offscreen=await run(`[...document.querySelectorAll('.labs-media video')].every(v=>v.paused)`)
const before=await run(`[...document.querySelectorAll('.labs-media')].map(e=>({w:e.offsetWidth,h:e.offsetHeight}))`)
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(700)
report.reduced=await run(`({videos:document.querySelectorAll('video').length,images:[...document.querySelectorAll('.labs-media img')].every(i=>i.complete&&i.naturalWidth>0),dimensions:[...document.querySelectorAll('.labs-media')].map(e=>({w:e.offsetWidth,h:e.offsetHeight})),scroll:getComputedStyle(document.documentElement).scrollBehavior,triggers:window.ScrollTrigger?.getAll().length})`)
report.reduced.sameDimensions=JSON.stringify(before)===JSON.stringify(report.reduced.dimensions)
await run(`document.querySelector('.labs-product--3').scrollIntoView({behavior:'instant',block:'start'})`);await screenshot('reduced-labs-3')
await call('Emulation.setEmulatedMedia',{features:[]});await wait(100)
await run(`document.querySelector('.video-pause').click()`);await wait(200)
report.manualPause=await run(`({videos:document.querySelectorAll('video').length,pressed:document.querySelector('.video-pause').getAttribute('aria-pressed')})`)
await run(`document.querySelector('.video-pause').click()`)
await run(`document.querySelector('.project-form').requestSubmit()`);await wait(100)
report.invalidForm=await run(`({errors:document.querySelectorAll('.form-error').length,focus:document.activeElement.id})`)
await run(`{const form=document.querySelector('.project-form');for(const [n,v] of Object.entries({name:'QA Test',email:'qa@example.com',company:'QA & Review',type:'Web Application',brief:'A local test of encoding: & + ? #',budget:'Not specified',timeline:'Not specified'}))form.elements.namedItem(n).value=v;form.requestSubmit()}`);await wait(200)
report.validForm=await run(`({status:document.querySelector('.form-submit [role=status]').innerText,mailto:document.querySelector('.form-submit a')?.getAttribute('href'),retained:document.querySelector('[name=brief]').value})`)
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false})
await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1})
await wait(400)
await run(`scrollTo({top:0,behavior:'instant'});document.querySelector('.menu-toggle').focus()`);await key('Enter');await wait(150);await key('Tab')
report.menuKeyboard=await run(`({open:document.querySelector('.menu-toggle').getAttribute('aria-expanded'),focus:document.activeElement.textContent})`)
await key('Escape')
await wait(100)
report.menuEscape=await run(`({open:document.querySelector('.menu-toggle').getAttribute('aria-expanded'),focus:document.activeElement.className})`)
const tap=async selector=>{const p=await run(`(()=>{const r=document.querySelector('${selector}').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[p]});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(300)}
await tap('.menu-toggle');await tap('#mobile-navigation a[href="#work"]');await wait(1500)
report.touchWork=await run(`({hash:location.hash,open:document.querySelector('.menu-toggle').getAttribute('aria-expanded'),targetTop:document.querySelector('#work').getBoundingClientRect().top})`)
report.mobileRatios=await run(`[...document.querySelectorAll('.labs-media')].map(e=>e.getBoundingClientRect().width/e.getBoundingClientRect().height)`)
await call('Emulation.setScriptExecutionDisabled',{value:true});await call('Page.reload');await wait(1200)
report.noJS=await run(`({sections:document.querySelectorAll('main>section').length,text:document.body.innerText.length,videos:document.querySelectorAll('video').length,capabilities:[...document.querySelectorAll('.capability-static')].every(e=>getComputedStyle(e).display!=='none'),directContact:!!document.querySelector('.direct-contact a'),htmlClass:document.documentElement.className})`)
await screenshot('no-js-mobile')
await call('Emulation.setScriptExecutionDisabled',{value:false});await call('Emulation.setTouchEmulationEnabled',{enabled:false})
await call('Network.setBlockedURLs',{urls:['*/*.mp4']});await call('Page.reload');await wait(1200)
await run(`document.querySelector('.labs-product--1').scrollIntoView({behavior:'instant'})`);await wait(1100)
report.posterFallback=await run(`({poster:document.querySelector('.labs-product--1 img').naturalWidth,videoOpacity:document.querySelector('.labs-product--1 video')?.style.opacity||'no video'})`)
await call('Network.setBlockedURLs',{urls:[]})
await writeFile(join(tmpdir(),'neptabolt-main-qa','interactions.json'),JSON.stringify(report,null,2))
console.log(JSON.stringify(report));ws.close()
