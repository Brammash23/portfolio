import { articles, caseStudies, isTodo, profile } from '@/lib/data'

export type SeoConfig = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedAt?: string
  tags?: string[]
}

export function getSiteOrigin(): string | null {
  const url = profile.seo.siteUrl.trim()
  if (!url || isTodo(url)) return null
  return url.replace(/\/$/, '')
}

export function absoluteUrl(path: string): string | null {
  const origin = getSiteOrigin()
  if (!origin) return null
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${origin}${normalized}`
}

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle || pageTitle === profile.seo.defaultTitle) {
    return profile.seo.defaultTitle
  }
  return `${pageTitle} · ${profile.name}`
}

export function getStaticRoutes(): string[] {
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
  ]
}

export function getPrerenderRoutes(): string[] {
  return [
    ...getStaticRoutes(),
    ...caseStudies.map((study) => `/case-studies/${study.slug}`),
    ...articles.map((article) => `/journal/${article.slug}`),
  ]
}

export function personJsonLd() {
  const sameAs = [profile.links.github]
  if (!isTodo(profile.links.linkedin)) sameAs.push(profile.links.linkedin)

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    email: isTodo(profile.links.email) ? undefined : profile.links.email,
    telephone: profile.links.phone,
    url: getSiteOrigin() ?? undefined,
    sameAs,
    address: {
      '@type': 'PostalAddress',
      addressCountry: profile.location.country,
      addressLocality: isTodo(profile.location.city) ? undefined : profile.location.city,
    },
  }
}

export function articleJsonLd(input: {
  title: string
  description: string
  path: string
  publishedAt: string
  tags: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.publishedAt,
    author: {
      '@type': 'Person',
      name: profile.name,
    },
    keywords: input.tags.join(', '),
    mainEntityOfPage: absoluteUrl(input.path) ?? input.path,
  }
}
