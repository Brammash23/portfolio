import { describe, expect, it } from 'vitest'
import type { Article } from '@/types/schemas'
import { collectArticleTags, filterArticles } from './searchArticles'

const sample: Article[] = [
  {
    title: 'N+1 to JOINs',
    slug: 'n1',
    category: 'SQL Optimization',
    description: 'Party listing performance',
    publishedAt: '2025-10-01',
    tags: ['Laravel', 'PostgreSQL'],
    content: 'body',
    featured: true,
  },
  {
    title: 'Outbox cursors',
    slug: 'outbox',
    category: 'Backend Architecture',
    description: 'Incremental sync design',
    publishedAt: '2025-10-08',
    tags: ['sync', 'cursors'],
    content: 'body',
    featured: false,
  },
]

describe('filterArticles', () => {
  it('filters by query across title description and tags', () => {
    expect(filterArticles(sample, { query: 'sync', category: null, tag: null })).toHaveLength(1)
    expect(filterArticles(sample, { query: 'laravel', category: null, tag: null })[0]?.slug).toBe(
      'n1',
    )
  })

  it('filters by category and tag together', () => {
    expect(
      filterArticles(sample, {
        query: '',
        category: 'SQL Optimization',
        tag: 'PostgreSQL',
      }),
    ).toHaveLength(1)
    expect(
      filterArticles(sample, {
        query: '',
        category: 'SQL Optimization',
        tag: 'sync',
      }),
    ).toHaveLength(0)
  })
})

describe('collectArticleTags', () => {
  it('returns sorted unique tags', () => {
    expect(collectArticleTags(sample)).toEqual(['cursors', 'Laravel', 'PostgreSQL', 'sync'])
  })
})
