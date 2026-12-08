import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { caseStudies } from '@/lib/data'
import styles from './CaseStudiesPage.module.css'

const DIAGRAM_READY = new Set([
  'n1',
  'crm',
  'export-pipeline',
  'outbox-cursor',
  'idempotency',
  'inventory-lock',
  'lan-hub',
])

export function CaseStudiesPage() {
  return (
    <div className={`container page ${styles.page}`}>
      <header>
        <h1 className="page-title">Case Studies</h1>
        <p className="page-lead">
          Architecture decisions, SQL-shaped performance work, sync semantics, and failure modes—
          written for senior engineers and interviewers, not brochure copy.
        </p>
      </header>

      <ol className={styles.list}>
        {caseStudies.map((study, index) => (
          <li key={study.slug}>
            <Link to={`/case-studies/${study.slug}`} className={styles.card}>
              <div className={styles.meta}>
                <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                {study.featured ? <Badge tone="accent">Flagship</Badge> : null}
                {study.diagram && DIAGRAM_READY.has(study.diagram) ? (
                  <Badge tone={study.diagram === 'outbox-cursor' ? 'accent' : 'success'}>
                    {study.diagram === 'outbox-cursor' ? 'Interactive' : 'Diagram'}
                  </Badge>
                ) : null}
              </div>
              <h2 className={styles.title}>{study.title}</h2>
              <p className={styles.result}>{study.headlineResult}</p>
              <p className={styles.teaser}>{study.teaser}</p>
              <ul className={styles.stack}>
                {study.stack.slice(0, 5).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
