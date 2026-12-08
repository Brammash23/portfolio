import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data')

function readJson(name) {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf8'))
}

export function getPrerenderRoutes() {
  const caseStudies = readJson('caseStudies.json').items ?? []
  const articles = readJson('articles.json').items ?? []

  return [
    '/',
    '/impact',
    '/experience',
    '/case-studies',
    '/projects',
    '/expertise',
    '/journal',
    '/github',
    '/contact',
    ...caseStudies.map((item) => `/case-studies/${item.slug}`),
    ...articles.map((item) => `/journal/${item.slug}`),
  ]
}
