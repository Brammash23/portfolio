import { Link } from 'react-router-dom'
import type { Experience } from '@/types/schemas'
import styles from './AchievementCard.module.css'

type AchievementItem = Experience['achievements'][number]

type AchievementCardProps = {
  achievement: AchievementItem
  index: number
}

export function AchievementCard({ achievement, index }: AchievementCardProps) {
  const letter = String.fromCharCode(65 + index)

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.letter} aria-hidden="true">
          {letter}
        </span>
        <h3 className={styles.title}>{achievement.headline}</h3>
      </div>

      <dl className={styles.par}>
        <div>
          <dt>Problem</dt>
          <dd>{achievement.problem}</dd>
        </div>
        <div>
          <dt>Action</dt>
          <dd>{achievement.action}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{achievement.result}</dd>
        </div>
      </dl>

      {achievement.caseStudySlug ? (
        <Link to={`/case-studies/${achievement.caseStudySlug}`} className={styles.link}>
          Full case study →
        </Link>
      ) : null}
    </article>
  )
}
