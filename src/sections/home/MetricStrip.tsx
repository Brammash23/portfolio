import { Link } from 'react-router-dom'
import { achievementsFile, getHeadlineAchievements, profile } from '@/lib/data'
import { computeImprovement, formatMetricDisplay } from '@/lib/metrics'
import styles from './MetricStrip.module.css'

export function MetricStrip() {
  const items = getHeadlineAchievements(4)

  return (
    <section className={styles.section} aria-labelledby="metrics-heading">
      <div className={styles.header}>
        <h2 id="metrics-heading" className={styles.heading}>
          Engineering impact
        </h2>
        <Link to="/impact" className={styles.more}>
          Full dashboard →
        </Link>
      </div>

      <ul className={styles.grid}>
        {items.map((item) => {
          const improvement = computeImprovement(item.before, item.after)
          return (
            <li key={item.id}>
              <Link to={`/case-studies/${item.caseStudySlug}`} className={styles.card}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.values}>
                  <span className={styles.before}>
                    {item.before ? formatMetricDisplay(item.before) : '—'}
                  </span>
                  <span aria-hidden="true" className={styles.arrow}>
                    →
                  </span>
                  <span className={styles.after}>{formatMetricDisplay(item.after)}</span>
                </p>
                <p className={styles.improvement}>{improvement.label}</p>
              </Link>
            </li>
          )
        })}
      </ul>

      <ul className={styles.chips} aria-label="Scale">
        {achievementsFile.scaleChips.map((chip) => (
          <li key={chip}>{chip}</li>
        ))}
      </ul>

      <p className={styles.footnote}>{profile.selfReportedFootnote}</p>
    </section>
  )
}
