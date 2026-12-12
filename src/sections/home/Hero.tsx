import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { isTodo, profile } from '@/lib/data'
import styles from './Hero.module.css'

export function Hero() {
  const resumeReady = !isTodo(profile.links.resumePdf)

  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.stage}>
        <div className={styles.panel}>
          <div className={styles.webOverlay} aria-hidden="true" />
          <div className={styles.slash} aria-hidden="true" />
          <div className={styles.glow} aria-hidden="true" />

          <p className={styles.kicker}>Earth-65 · Across the backend multiverse</p>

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
          </div>
        </div>

        <aside className={styles.flipWorld} aria-hidden="true">
          <div className={styles.flipInner}>
            <p className={styles.flipLabel}>Gwen dimension</p>
            <p className={styles.flipTitle}>gravity optional</p>
            <div className={styles.flipSkyline} />
            <div className={styles.flipWeb} />
            <p className={styles.flipEcho}>{profile.name.split(' ')[0]}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
