import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  achievementsFileSchema,
  articlesFileSchema,
  caseStudiesFileSchema,
  experienceFileSchema,
  expertiseFileSchema,
  profileSchema,
  projectsFileSchema,
} from '../src/types/schemas.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data')

function load(name: string): unknown {
  return JSON.parse(readFileSync(join(root, name), 'utf8'))
}

const checks = [
  ['profile.json', () => profileSchema.parse(load('profile.json'))],
  ['achievements.json', () => achievementsFileSchema.parse(load('achievements.json'))],
  ['experience.json', () => experienceFileSchema.parse(load('experience.json'))],
  ['expertise.json', () => expertiseFileSchema.parse(load('expertise.json'))],
  ['projects.json', () => projectsFileSchema.parse(load('projects.json'))],
  ['caseStudies.json', () => caseStudiesFileSchema.parse(load('caseStudies.json'))],
  ['articles.json', () => articlesFileSchema.parse(load('articles.json'))],
] as const

let failed = false

for (const [file, run] of checks) {
  try {
    run()
    console.log(`✓ ${file}`)
  } catch (error) {
    failed = true
    console.error(`✗ ${file}`)
    console.error(error)
  }
}

if (failed) {
  process.exit(1)
}

console.log('All data files valid.')
