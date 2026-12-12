import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { isTodo, profile } from '@/lib/data'
import styles from './Hero.module.css'

const PORTAL_PROOF = [
  { label: 'API latency', value: '~40s → <1s' },
  { label: 'CRM sync', value: '~5–10s → ~800ms' },
  { label: 'Focus', value: 'SQL · Sync · .NET' },
] as const

export function Hero() {
  const resumeReady = !isTodo(profile.links.resumePdf)

  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.stage}>
        <div className={styles.panel}>
          <div className={styles.webOverlay} aria-hidden="true" />
          <div className={styles.slash} aria-hidden="true" />
          <div className={styles.glow} aria-hidden="true" />

          <p className={styles.kicker}>Earth-65 aesthetic · Backend systems focus</p>

          {profile.openTo.status ? (
            <Badge tone="accent" className={styles.status}>
              {profile.openTo.label}
              <span className={styles.targets}>
                · {profile.openTo.targets.join(' / ')}
              </span>
            </Badge>
          ) : null}

          <h1 id="hero-name" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.skills}>{profile.headlineSkills}</p>
          <p className={styles.summary}>{profile.summary}</p>

          <div className={styles.actions}>
            <Button to="/case-studies" variant="primary">
              View case studies
            </Button>
            {resumeReady ? (
              <Button href={profile.links.resumePdf} variant="secondary">
                Download resume
              </Button>
            ) : (
              <Button to="/contact" variant="secondary">
                Contact
              </Button>
            )}
            <Button to="/impact" variant="ghost">
              Impact metrics
            </Button>
          </div>
        </div>

        <aside className={styles.portal} aria-label="Quick recruiter snapshot">
          <div className={styles.portalWorld} aria-hidden="true">
            <div className={styles.portalSkyline} />
            <div className={styles.portalWeb} />
            <div className={styles.portalWeb} data-alt="" />
            <p className={styles.portalWatermark}>gravity optional</p>
          </div>

          <div className={styles.portalGlass}>
            <p className={styles.portalKicker}>Recruiter snapshot</p>
            <h2 className={styles.portalHeading}>Production backend proof</h2>
            <ul className={styles.proofList}>
              {PORTAL_PROOF.map((item) => (
                <li key={item.label}>
                  <span className={styles.proofLabel}>{item.label}</span>
                  <span className={styles.proofValue}>{item.value}</span>
                </li>
              ))}
            </ul>
            <Link to="/case-studies" className={styles.portalLink}>
              Open case studies →
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
