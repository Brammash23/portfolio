import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'src', 'data')
const outDir = join(root, 'public')

function readJson<T>(name: string): T {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8')) as T
}

const profile = readJson<{ seo: { siteUrl: string } }>('profile.json')
const caseStudies = readJson<{ items: Array<{ slug: string }> }>('caseStudies.json')
const articles = readJson<{ items: Array<{ slug: string }> }>('articles.json')

const siteUrl = profile.seo.siteUrl.trim()
const origin =
  siteUrl && !siteUrl.toUpperCase().startsWith('TODO') ? siteUrl.replace(/\/$/, '') : null

const routes = [
  '/',
  '/impact',
  '/experience',
  '/case-studies',
  '/projects',
  '/expertise',
  '/journal',
  '/github',
  '/contact',
  ...caseStudies.items.map((item) => `/case-studies/${item.slug}`),
  ...articles.items.map((item) => `/journal/${item.slug}`),
]

mkdirSync(outDir, { recursive: true })

const urls = routes
  .map((path) => {
    const loc = origin ? `${origin}${path}` : path
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

writeFileSync(join(outDir, 'sitemap.xml'), xml, 'utf8')

const robots = `User-agent: *
Allow: /

Sitemap: ${origin ? `${origin}/sitemap.xml` : '/sitemap.xml'}
`

writeFileSync(join(outDir, 'robots.txt'), robots, 'utf8')

console.log(`Wrote sitemap.xml (${routes.length} urls) and robots.txt`)
