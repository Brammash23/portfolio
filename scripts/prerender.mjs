import { createServer } from 'node:http'
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const indexHtml = join(distDir, 'index.html')

if (!existsSync(indexHtml)) {
  console.error('dist/index.html missing. Run vite build first.')
  process.exit(1)
}

const { getPrerenderRoutes } = await import(pathToFileURL(join(root, 'scripts/prerender-routes.mjs')).href)
const routes = getPrerenderRoutes()

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0] ?? '')
  const direct = join(distDir, clean.replace(/^\//, ''))
  if (clean.includes('.') && existsSync(direct) && statSync(direct).isFile()) {
    return direct
  }
  return indexHtml
}

const server = createServer((req, res) => {
  const filePath = resolveFile(req.url ?? '/')
  const type = mime[extname(filePath)] ?? 'application/octet-stream'
  res.writeHead(200, { 'Content-Type': type })
  createReadStream(filePath).pipe(res)
})

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const address = server.address()
if (!address || typeof address === 'string') {
  throw new Error('Failed to bind prerender server')
}
const base = `http://127.0.0.1:${address.port}`

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

for (const route of routes) {
  const url = `${base}${route}`
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(150)
  const html = await page.content()

  const outPath =
    route === '/'
      ? join(distDir, 'index.html')
      : join(distDir, route.replace(/^\//, ''), 'index.html')

  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, html, 'utf8')
  console.log(`prerendered ${route}`)
}

// GitHub Pages serves 404.html for unknown paths. Keep a SPA shell so client
// routes such as /resume still boot React Router after a hard refresh.
writeFileSync(join(distDir, '404.html'), readFileSync(indexHtml, 'utf8'), 'utf8')

await browser.close()
server.close()
console.log(`Prerendered ${routes.length} routes into dist/`)
