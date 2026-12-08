import achievementsJson from '@/data/achievements.json'
import articlesJson from '@/data/articles.json'
import caseStudiesJson from '@/data/caseStudies.json'
import experienceJson from '@/data/experience.json'
import expertiseJson from '@/data/expertise.json'
import profileJson from '@/data/profile.json'
import projectsJson from '@/data/projects.json'
import {
  achievementsFileSchema,
  articlesFileSchema,
  caseStudiesFileSchema,
  experienceFileSchema,
  expertiseFileSchema,
  profileSchema,
  projectsFileSchema,
  type Achievement,
  type Article,
  type CaseStudy,
  type Experience,
  type Profile,
  type Project,
} from '@/types/schemas'
import { computeReadingTimeMinutes } from './readingTime'

export const profile: Profile = profileSchema.parse(profileJson)
export const achievementsFile = achievementsFileSchema.parse(achievementsJson)
export const experienceFile = experienceFileSchema.parse(experienceJson)
export const expertiseFile = expertiseFileSchema.parse(expertiseJson)
export const projectsFile = projectsFileSchema.parse(projectsJson)
export const caseStudiesFile = caseStudiesFileSchema.parse(caseStudiesJson)
export const articlesFile = articlesFileSchema.parse(articlesJson)

export const achievements: Achievement[] = achievementsFile.items
export const experience: Experience[] = [...experienceFile.entries].sort(
  (a, b) => a.order - b.order,
)
export const projects: Project[] = projectsFile.items
export const caseStudies: CaseStudy[] = [...caseStudiesFile.items].sort(
  (a, b) => a.priority - b.priority,
)
export const articles: Article[] = [...articlesFile.items].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
)

export function getFeaturedCaseStudy(): CaseStudy | undefined {
  return caseStudies.find((c) => c.featured) ?? caseStudies[0]
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug)
}

export function getAdjacentCaseStudies(slug: string): {
  previous?: CaseStudy
  next?: CaseStudy
} {
  const index = caseStudies.findIndex((c) => c.slug === slug)
  if (index < 0) return {}
  return {
    previous: index > 0 ? caseStudies[index - 1] : undefined,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined,
  }
}


export type ArticleWithMeta = Article & { readingTime: number }

export function withArticleMeta(article: Article): ArticleWithMeta {
  return {
    ...article,
    readingTime: computeReadingTimeMinutes(article.content),
  }
}

export const articlesWithMeta: ArticleWithMeta[] = articles.map(withArticleMeta)

export function getArticleBySlug(slug: string): ArticleWithMeta | undefined {
  const article = articles.find((a) => a.slug === slug)
  return article ? withArticleMeta(article) : undefined
}

export function getFeaturedArticles(): ArticleWithMeta[] {
  return articlesWithMeta.filter((article) => article.featured)
}

export function getAdjacentArticles(slug: string): {
  previous?: ArticleWithMeta
  next?: ArticleWithMeta
} {
  const index = articlesWithMeta.findIndex((article) => article.slug === slug)
  if (index < 0) return {}
  return {
    previous: index > 0 ? articlesWithMeta[index - 1] : undefined,
    next: index < articlesWithMeta.length - 1 ? articlesWithMeta[index + 1] : undefined,
  }
}

export function getHeadlineAchievements(limit = 4): Achievement[] {
  return achievements.filter((a) => a.before !== null).slice(0, limit)
}

export function getLatestArticles(limit = 3): ArticleWithMeta[] {
  return articlesWithMeta.slice(0, limit)
}

export function isTodo(value: string): boolean {
  return value.trim().toUpperCase().startsWith('TODO')
}
