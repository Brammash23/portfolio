import { useMemo, useState } from 'react'
import { ArticleCard } from '@/components/journal/ArticleCard'
import { JournalFilters } from '@/components/journal/JournalFilters'
import { articlesWithMeta, getFeaturedArticles, withArticleMeta } from '@/lib/data'
import {
  collectArticleCategories,
  collectArticleTags,
  filterArticles,
} from '@/lib/searchArticles'
import styles from './JournalPage.module.css'

export function JournalPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [tag, setTag] = useState<string | null>(null)

  const categories = useMemo(() => collectArticleCategories(articlesWithMeta), [])
  const tags = useMemo(() => collectArticleTags(articlesWithMeta), [])
  const featured = useMemo(() => getFeaturedArticles(), [])

  const filtered = useMemo(
    () =>
      filterArticles(articlesWithMeta, { query, category, tag }).map(withArticleMeta),
    [query, category, tag],
  )

  const filtersActive = Boolean(query || category || tag)

  return (
    <div className={`container page ${styles.page}`}>
      <header>
        <h1 className="page-title">Engineering Journal</h1>
        <p className="page-lead">
          Short technical notes on SQL performance, sync semantics, locking, and moving
          fundamentals into C#/.NET Core—aligned with the case studies.
        </p>
      </header>

      <JournalFilters
        query={query}
        category={category}
        tag={tag}
        categories={categories}
        tags={tags}
        resultCount={filtered.length}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        onTagChange={setTag}
      />

      {!filtersActive && featured.length > 0 ? (
        <section aria-labelledby="featured-heading" className={styles.section}>
          <h2 id="featured-heading" className={styles.sectionTitle}>
            Featured
          </h2>
          <div className={styles.grid}>
            {featured.map((article) => (
              <ArticleCard key={article.slug} article={article} featured />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="all-heading" className={styles.section}>
        <h2 id="all-heading" className={styles.sectionTitle}>
          {filtersActive ? 'Results' : 'All posts'}
        </h2>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No articles match these filters.</p>
        ) : (
          <div className={styles.grid}>
            {filtered.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
