import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { getAdjacentArticles, getArticleBySlug, profile } from '@/lib/data'
import { formatReadingTime } from '@/lib/readingTime'
import styles from './JournalArticlePage.module.css'

const MarkdownBody = lazy(async () => {
  const mod = await import('@/components/journal/MarkdownBody')
  return { default: mod.MarkdownBody }
})

export function JournalArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="container page">
        <h1 className="page-title">Article not found</h1>
        <p className="page-lead">No journal post matches “{slug}”.</p>
        <Link to="/journal">← All posts</Link>
      </div>
    )
  }

  const { previous, next } = getAdjacentArticles(article.slug)

  return (
    <div className={`container page ${styles.page}`}>
      <p className={styles.crumb}>
        <Link to="/journal">Journal</Link>
        <span aria-hidden="true"> / </span>
        <span>{article.title}</span>
      </p>

      <header className={styles.header}>
        <div className={styles.badges}>
          <Badge tone="accent">{article.category}</Badge>
          {article.featured ? <Badge tone="success">Featured</Badge> : null}
        </div>
        <h1 className={styles.title}>{article.title}</h1>
        <p className={styles.description}>{article.description}</p>
        <p className={styles.meta}>
          <span>{article.publishedAt}</span>
          <span>{formatReadingTime(article.readingTime)}</span>
          <span>{profile.name}</span>
        </p>
        <ul className={styles.tags}>
          {article.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <Suspense fallback={<p className={styles.loading}>Loading article…</p>}>
        <MarkdownBody content={article.content} />
      </Suspense>

      <p className={styles.footnote}>{profile.selfReportedFootnote}</p>
      <p className={styles.disclaimer}>{profile.codeDisclaimer}</p>

      <nav className={styles.pager} aria-label="Adjacent articles">
        {previous ? (
          <Link to={`/journal/${previous.slug}`} className={styles.prev}>
            <span className={styles.pagerLabel}>Previous</span>
            <span>{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/journal/${next.slug}`} className={styles.next}>
            <span className={styles.pagerLabel}>Next</span>
            <span>{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </div>
  )
}
