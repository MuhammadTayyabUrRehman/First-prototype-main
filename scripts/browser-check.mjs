import { writeFile } from 'node:fs/promises'
const pages = await (await fetch('http://127.0.0.1:9232/json')).json()
const ws = new WebSocket(pages.find(p => p.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let id = 0
const pending = new Map()
ws.addEventListener('message', event => { const msg = JSON.parse(event.data); if (msg.id) { pending.get(msg.id)?.(msg); pending.delete(msg.id) } })
const call = (method, params = {}) => new Promise(resolve => { pending.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })) })
await call('Page.enable')
await call('Runtime.enable')
const width = Number(process.argv[2] || 1440)
await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false })
await call('Page.navigate', { url: process.env.QA_URL || 'http://127.0.0.1:5178/' })
await new Promise(resolve => setTimeout(resolve, 1800))
const expression = process.env.QA_EXPRESSION || `JSON.stringify({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,sections:[...document.querySelectorAll('main section')].map(s=>({id:s.id,height:Math.round(s.getBoundingClientRect().height)}))})`
console.log(JSON.stringify(await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })))
await new Promise(resolve => setTimeout(resolve, 300))
if (process.argv[3]) { const result = await call('Page.captureScreenshot', { format: 'png' }); await writeFile(process.argv[3], Buffer.from(result.result.data, 'base64')) }
ws.close()
