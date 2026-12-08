import { Link } from 'react-router-dom'
import type { Achievement } from '@/types/schemas'
import type { BarScaleMode } from '@/lib/barScale'
import { computeImprovement, formatMetricDisplay } from '@/lib/metrics'
import { BeforeAfterBar } from './BeforeAfterBar'
import styles from './MetricCard.module.css'

type MetricCardProps = {
  achievement: Achievement
  mode: BarScaleMode
}

export function MetricCard({ achievement, mode }: MetricCardProps) {
  const improvement = computeImprovement(achievement.before, achievement.after)
  const hasPair = achievement.before !== null

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.title}>{achievement.title}</h3>
        <p className={styles.improvement}>{improvement.label}</p>
      </div>

      {hasPair && achievement.before ? (
        <BeforeAfterBar before={achievement.before} after={achievement.after} mode={mode} />
      ) : (
        <p className={styles.single}>
          After: <strong>{formatMetricDisplay(achievement.after)}</strong>
          <span> (no confirmed before measurement)</span>
        </p>
      )}

      {achievement.scaleTags && achievement.scaleTags.length > 0 ? (
        <ul className={styles.tags}>
          {achievement.scaleTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}

      {achievement.notes ? <p className={styles.notes}>{achievement.notes}</p> : null}

      <Link to={`/case-studies/${achievement.caseStudySlug}`} className={styles.link}>
        Open case study →
      </Link>
    </article>
  )
}
