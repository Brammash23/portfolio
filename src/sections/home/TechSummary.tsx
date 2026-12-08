import { Link } from 'react-router-dom'
import { expertiseFile } from '@/lib/data'
import styles from './TechSummary.module.css'

const DEPTH_LABEL: Record<string, string> = {
  production: 'Used in production',
  'professional-growing': 'Used professionally, growing',
  familiar: 'Familiar',
}

export function TechSummary() {
  return (
    <section className="section" aria-labelledby="tech-heading">
      <div className={styles.header}>
        <div>
          <h2 id="tech-heading" className="section-title">
            Technical stack
          </h2>
          <p className="section-lead">
            Grouped by evidence depth—not percentage bars.
          </p>
        </div>
        <Link to="/expertise" className={styles.more}>
          Full expertise →
        </Link>
      </div>

      <div className={styles.groups}>
        {expertiseFile.groups.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={styles.groupLabel}>{group.label}</h3>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item.name} title={DEPTH_LABEL[item.depth]}>
                  <span>{item.name}</span>
                  <span className={styles.depth}>{DEPTH_LABEL[item.depth]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
