// Menyisipkan HTML yang sudah dirender Svelte ke dist/index.html.
// Tujuannya: konten tetap terbaca crawler tanpa JavaScript (SEO).
import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { profile } from '../src/lib/data/profile.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const server = await createServer({
  root,
  configFile: path.join(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'warn',
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.svelte')
  const { render } = await server.ssrLoadModule('svelte/server')
  const { body, head } = render(App)

  const target = path.join(root, 'dist', 'index.html')
  let html = await fs.readFile(target, 'utf8')

  html = html.replace('<div id="app"></div>', `<div id="app">${body}</div>`)
  if (head) html = html.replace('</head>', `${head}\n  </head>`)
  if (profile.siteUrl) {
    html = html.replace('</head>', `  <link rel="canonical" href="${profile.siteUrl}" />\n  </head>`)
  }

  await fs.writeFile(target, html)
  console.log(`Prerendered ${body.length} chars of content into dist/index.html`)
} finally {
  await server.close()
}
