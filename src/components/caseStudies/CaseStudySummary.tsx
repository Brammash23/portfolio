import { Badge } from '@/components/ui/Badge'
import type { CaseStudy } from '@/types/schemas'
import styles from './CaseStudySummary.module.css'

type CaseStudySummaryProps = {
  study: CaseStudy
}

export function CaseStudySummary({ study }: CaseStudySummaryProps) {
  return (
    <section id="summary" className={styles.summary} aria-labelledby="summary-heading">
      <div className={styles.badges}>
        {study.featured ? <Badge tone="accent">Flagship</Badge> : null}
        <Badge tone="neutral">Case study</Badge>
      </div>
      <h1 id="summary-heading" className={styles.title}>
        {study.title}
      </h1>
      <p className={styles.result}>{study.headlineResult}</p>
      <p className={styles.teaser}>{study.teaser}</p>

      <dl className={styles.meta}>
        <div>
          <dt>Role</dt>
          <dd>{study.role}</dd>
        </div>
        <div>
          <dt>Scope</dt>
          <dd>{study.scope}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>
            <ul className={styles.stack}>
              {study.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  )
}
