import { Link } from 'react-router-dom'
import { AskMeAbout } from '@/components/experience/AskMeAbout'
import { Badge } from '@/components/ui/Badge'
import { expertiseFile, profile } from '@/lib/data'
import type { Depth } from '@/types/schemas'
import styles from './ExpertisePage.module.css'

const DEPTH_LABEL: Record<Depth, string> = {
  production: 'Used in production',
  'professional-growing': 'Used professionally, growing',
  familiar: 'Familiar',
}

const DEPTH_TONE: Record<Depth, 'success' | 'accent' | 'neutral'> = {
  production: 'success',
  'professional-growing': 'accent',
  familiar: 'neutral',
}

export function ExpertisePage() {
  return (
    <div className={`container page ${styles.page}`}>
      <header>
        <h1 className="page-title">Technical Expertise</h1>
        <p className="page-lead">
          Depth labels are evidence-based. C#, PHP, and SQL are all production skills. Strongest area:{' '}
          {profile.strongestArea}.
        </p>
      </header>

      <div className={styles.legend} aria-label="Depth legend">
        {(Object.keys(DEPTH_LABEL) as Depth[]).map((depth) => (
          <Badge key={depth} tone={DEPTH_TONE[depth]}>
            {DEPTH_LABEL[depth]}
          </Badge>
        ))}
      </div>

      <div className={styles.groups}>
        {expertiseFile.groups.map((group) => (
          <section
            key={group.id}
            className={styles.group}
            aria-labelledby={`expertise-${group.id}`}
          >
            <h2 id={`expertise-${group.id}`} className={styles.groupTitle}>
              {group.label}
            </h2>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item.name} className={styles.item}>
                  <div className={styles.itemHead}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <Badge tone={DEPTH_TONE[item.depth]}>{DEPTH_LABEL[item.depth]}</Badge>
                  </div>
                  {item.caseStudySlugs.length > 0 ? (
                    <ul className={styles.links}>
                      {item.caseStudySlugs.map((slug) => (
                        <li key={slug}>
                          <Link to={`/case-studies/${slug}`}>{slug}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.noLink}>No linked case study yet</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <AskMeAbout />
    </div>
  )
}
