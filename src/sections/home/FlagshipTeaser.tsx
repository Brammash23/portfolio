import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { TerminalCard } from '@/components/ui/TerminalCard'
import { getFeaturedCaseStudy } from '@/lib/data'
import styles from './FlagshipTeaser.module.css'

const STEPS = [
  'Web ERP',
  'SQL functions',
  'Change log',
  'Desktop pull',
  'Process',
  'Ack',
  'Cursor',
] as const

export function FlagshipTeaser() {
  const study = getFeaturedCaseStudy()
  if (!study) return null

  return (
    <section className="section" aria-labelledby="flagship-heading">
      <h2 id="flagship-heading" className="section-title">
        Flagship case study
      </h2>
      <p className="section-lead">{study.teaser}</p>

      <TerminalCard title="sync · outbox · cursor">
        <p className={styles.kicker}>Transactional outbox · per-device acks</p>
        <h3 className={styles.title}>{study.title}</h3>
        <p className={styles.result}>{study.headlineResult}</p>

        <ol className={styles.flow} aria-label="Sync flow overview">
          {STEPS.map((step, index) => (
            <li key={step}>
              <span className={styles.stepIndex}>{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <p className={styles.caption}>
          At-least-once delivery · cursor advances only on acknowledgement · client applies
          changes idempotently · new machines get an initial snapshot and their own cursor
        </p>

        <div className={styles.actions}>
          <Button to={`/case-studies/${study.slug}`} variant="primary">
            Read case study
          </Button>
          <Link to="/case-studies" className={styles.all}>
            All case studies
          </Link>
        </div>
      </TerminalCard>
    </section>
  )
}
