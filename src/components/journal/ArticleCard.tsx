import { Link } from 'react-router-dom'
import type { ArticleWithMeta } from '@/lib/data'
import { formatReadingTime } from '@/lib/readingTime'
import styles from './ArticleCard.module.css'

type ArticleCardProps = {
  article: ArticleWithMeta
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <article className={[styles.card, featured ? styles.featured : ''].filter(Boolean).join(' ')}>
      <Link to={`/journal/${article.slug}`} className={styles.link}>
        <div className={styles.meta}>
          <span>{article.category}</span>
          <span>{article.publishedAt}</span>
          <span>{formatReadingTime(article.readingTime)}</span>
        </div>
        <h3 className={styles.title}>{article.title}</h3>
        <p className={styles.description}>{article.description}</p>
        <ul className={styles.tags}>
          {article.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </Link>
    </article>
  )
}
