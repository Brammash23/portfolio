import { useLocation } from 'react-router-dom'
import { getArticleBySlug, getCaseStudyBySlug, profile } from '@/lib/data'
import { articleJsonLd, personJsonLd } from '@/lib/seo'
import { Seo } from './Seo'

function matchPath(pathname: string): {
  title: string
  description: string
  type?: 'website' | 'article'
  publishedAt?: string
  tags?: string[]
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
} {
  if (pathname === '/') {
    return {
      title: profile.seo.defaultTitle,
      description: profile.seo.defaultDescription,
      jsonLd: personJsonLd(),
    }
  }

  if (pathname === '/impact') {
    return {
      title: 'Engineering Impact',
      description:
        'Self-reported before/after backend performance results from Abacux ERP and desktop sync work.',
    }
  }

  if (pathname === '/experience') {
    return {
      title: 'Professional Experience',
      description:
        'Junior Backend Software Developer at Elroi Software Solutions — Laravel, PostgreSQL, and C#/.NET Core.',
    }
  }

  if (pathname === '/case-studies') {
    return {
      title: 'Case Studies',
      description:
        'Backend case studies on API performance, sync architecture, idempotency, locking, and LAN inventory sync.',
    }
  }

  const caseMatch = /^\/case-studies\/([^/]+)\/?$/.exec(pathname)
  if (caseMatch?.[1]) {
    const study = getCaseStudyBySlug(caseMatch[1])
    if (study) {
      return {
        title: study.title,
        description: study.teaser,
      }
    }
  }

  if (pathname === '/projects') {
    return {
      title: 'Featured Projects',
      description:
        'PostgreSQL Query Analyzer, LAN inventory synchronization, and professional desktop sync architecture.',
    }
  }

  if (pathname === '/expertise') {
    return {
      title: 'Technical Expertise',
      description:
        'Evidence-based backend skills across PHP/Laravel, C#/.NET Core, PostgreSQL, sync, and performance work.',
    }
  }

  if (pathname === '/journal') {
    return {
      title: 'Engineering Journal',
      description:
        'Notes on SQL performance, outbox/cursor sync, idempotency, locking, and Laravel to ASP.NET Core.',
    }
  }

  const journalMatch = /^\/journal\/([^/]+)\/?$/.exec(pathname)
  if (journalMatch?.[1]) {
    const article = getArticleBySlug(journalMatch[1])
    if (article) {
      return {
        title: article.title,
        description: article.description,
        type: 'article',
        publishedAt: article.publishedAt,
        tags: article.tags,
        jsonLd: articleJsonLd({
          title: article.title,
          description: article.description,
          path: pathname,
          publishedAt: article.publishedAt,
          tags: article.tags,
        }),
      }
    }
  }

  if (pathname === '/github') {
    return {
      title: 'GitHub',
      description: `Public repositories and GitHub profile for ${profile.name}.`,
    }
  }

  if (pathname === '/contact') {
    return {
      title: 'Contact',
      description: `Contact ${profile.name} for junior .NET / ASP.NET Core and backend roles.`,
    }
  }

  return {
    title: 'Page not found',
    description: profile.seo.defaultDescription,
  }
}

export function RouteSeo() {
  const { pathname } = useLocation()
  const seo = matchPath(pathname)

  return (
    <Seo
      title={seo.title}
      description={seo.description}
      path={pathname}
      type={seo.type}
      publishedAt={seo.publishedAt}
      tags={seo.tags}
      jsonLd={seo.jsonLd}
    />
  )
}
