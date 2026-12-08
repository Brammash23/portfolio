import type { Article } from '@/types/schemas'

export type ArticleFilters = {
  query: string
  category: string | null
  tag: string | null
}

function normalize(value: string): string {
  return value.trim().toLowerCase()
}

export function filterArticles(articles: Article[], filters: ArticleFilters): Article[] {
  const query = normalize(filters.query)

  return articles.filter((article) => {
    if (filters.category && article.category !== filters.category) return false
    if (filters.tag && !article.tags.includes(filters.tag)) return false

    if (!query) return true

    const haystack = [article.title, article.description, ...article.tags]
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
}

export function collectArticleCategories(articles: Article[]): string[] {
  return [...new Set(articles.map((article) => article.category))].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' }),
  )
}

export function collectArticleTags(articles: Article[]): string[] {
  return [...new Set(articles.flatMap((article) => article.tags))].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' }),
  )
}
