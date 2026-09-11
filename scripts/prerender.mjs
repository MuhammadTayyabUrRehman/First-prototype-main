import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

// Reuse the actual React tree. No duplicate marketing copy or runtime server.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const html = await readFile('dist/index.html', 'utf8')
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${renderToString(createElement(App))}</div>`))
  console.log('Prerendered the complete one-page website to dist/index.html.')
} finally { await server.close() }
