import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Match GitHub Pages for missing documents in local development and preview.
function serveNotFound(server, dir) {
  const file = resolve(server.config.root, dir, '404.html')
  return () => server.middlewares.use(async (req, res, next) => {
    const path = req.url.split('?')[0]
    const accept = req.headers.accept || '*/*'
    if (!['GET', 'HEAD'].includes(req.method) || ['/index.html', '/404.html'].includes(path) ||
        !(accept.includes('text/html') || accept === '*/*')) {
      return next()
    }
    try {
      const html = await readFile(file)
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(html)
    } catch (error) {
      next(error)
    }
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), {
    name: 'github-pages-404',
    configureServer: server => serveNotFound(server, server.config.publicDir),
    configurePreviewServer: server => serveNotFound(server, server.config.build.outDir),
  }],
  base: "/",
})
