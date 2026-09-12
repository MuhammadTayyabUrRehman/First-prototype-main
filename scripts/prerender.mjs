import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

// Static route documents retain complete HTML without JavaScript.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const template = await readFile('dist/index.html', 'utf8')
  for (const path of ['/', '/portfolio', '/privacy', '/cookies', '/terms', '/404']) {
    let html = template.replace('<div id="root"></div>', () => `<div id="root" data-route="${path}">${renderToString(createElement(App, { path }))}</div>`)
    if (path !== '/') {
      html = html.replace(/<script src="https:\/\/cdn\.jsdelivr\.net[^>]*><\/script>/g, '')
      const title = path.slice(1).toUpperCase()
      html = html.replace(/<title>.*?<\/title>/, `<title>${title} — NEPTABOLT</title>`)
        .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title} — NEPTABOLT" />`)
      if (path !== '/portfolio') html = html.replace('content="index,follow"', 'content="noindex,follow"')
    }
    const destination = path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}/index.html`
    if (path !== '/' && path !== '/404') await mkdir(`dist${path}`, { recursive: true })
    await writeFile(destination, html)
    // Serve slashless routes on static hosts that resolve /name to /name.html.
    if (path !== '/' && path !== '/404') await writeFile(`dist${path}.html`, html)
  }
  console.log('Prerendered homepage, portfolio, legal route shells and 404.')
} finally { await server.close() }
