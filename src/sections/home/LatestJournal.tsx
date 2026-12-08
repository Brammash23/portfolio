import { Link } from 'react-router-dom'
import { getLatestArticles } from '@/lib/data'
import { formatReadingTime } from '@/lib/readingTime'
import styles from './LatestJournal.module.css'

export function LatestJournal() {
  const posts = getLatestArticles(3)

  return (
    <section className="section" aria-labelledby="journal-heading">
      <div className={styles.header}>
        <div>
          <h2 id="journal-heading" className="section-title">
            Latest from the journal
          </h2>
          <p className="section-lead">Short technical notes tied to real systems work.</p>
        </div>
        <Link to="/journal" className={styles.more}>
          All posts →
        </Link>
      </div>

      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/journal/${post.slug}`} className={styles.card}>
              <div className={styles.meta}>
                <span>{post.category}</span>
                <span>{formatReadingTime(post.readingTime)}</span>
              </div>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.description}>{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
