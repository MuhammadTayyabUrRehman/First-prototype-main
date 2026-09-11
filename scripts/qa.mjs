import { mkdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const out = join(tmpdir(), 'neptabolt-main-qa')
await mkdir(out, { recursive: true })
const pages = await (await fetch('http://127.0.0.1:9232/json')).json()
const ws = new WebSocket(pages.find(p => p.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let id = 0
const pending = new Map(), errors = [], failures = []
ws.addEventListener('message', event => {
  const msg = JSON.parse(event.data)
  if (msg.id) { pending.get(msg.id)?.(msg); pending.delete(msg.id) }
  if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails)
  if (msg.method === 'Network.loadingFailed' && !msg.params.canceled) failures.push(msg.params)
})
const call = (method, params = {}) => new Promise(resolve => { pending.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })) })
const evaluate = async expression => (await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const screenshot = async name => { const result = await call('Page.captureScreenshot', { format: 'png' }); await writeFile(join(out, name + '.png'), Buffer.from(result.result.data, 'base64')) }
await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable')
await call('Page.navigate', { url: process.env.QA_URL || 'http://127.0.0.1:5179/' })
await sleep(2500)
const results = []
for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false })
  await evaluate('scrollTo({top:0,behavior:"instant"})'); await sleep(650)
  results.push(await evaluate(`({width:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('h1,h2,h3,p,button,input,select,textarea,a')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0 && (r.right>document.documentElement.clientWidth+1||r.left< -1)&&!e.closest('[aria-hidden=true]')&&!e.matches('.skip-link,.final-cta__wordmark')}).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,60),right:Math.round(e.getBoundingClientRect().right)}))})`))
  if (!process.env.QA_FAST && [390,768,1440].includes(width)) {
    await screenshot(`${width}-hero`)
    for (const selector of ['#system-architecture','#direction','#ownership','#solutions','#work','.case-record:nth-child(1)','.case-record:nth-child(2)','.case-record:nth-child(3)','#products','.labs-product--1','.labs-product--2','.labs-product--3','#how-we-work','#leadership','#start']) {
      await evaluate(`{const e=document.querySelector('${selector}');scrollTo({top:e.getBoundingClientRect().top+scrollY-85,behavior:'instant'})}`)
      await sleep(650)
      await screenshot(`${width}-${selector.replace(/[^a-zA-Z0-9-]/g,'')}`)
    }
  }
}
const state = await evaluate(`({sections:[...document.querySelectorAll('main>section')].map(s=>({id:s.id,height:Math.round(s.getBoundingClientRect().height)})),links:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.querySelector(a.getAttribute('href'))).map(a=>a.outerHTML),images:[...document.images].map(i=>({src:i.getAttribute('src'),complete:i.complete,loaded:i.naturalWidth>0})),motion:!!window.gsap,fonts:document.fonts.status})`)
await writeFile(join(out,'report.json'),JSON.stringify({results,state,errors,failures},null,2))
console.log(JSON.stringify({out,results,state,errors,failures}))
ws.close()
