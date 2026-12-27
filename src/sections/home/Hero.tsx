import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Icon, type IconName } from '@/components/ui/Icon'
import { isTodo, profile } from '@/lib/data'
import styles from './Hero.module.css'

const PROOF = [
  { label: 'Party listing API', value: '40s → <1s', icon: 'database' as IconName },
  { label: 'Initial sync, 1M+ records', value: '12+ min → 15s', icon: 'layers' as IconName },
  { label: 'Mobile CRM sync', value: '5–10s → 800ms', icon: 'zap' as IconName },
  { label: 'Stack', value: 'C# · PHP · SQL', icon: 'code' as IconName },
] as const

const STACK = [
  { id: 'csharp', label: 'C# / .NET 10', hint: 'ASP.NET Core · EF Core', icon: 'server' as IconName },
  { id: 'php', label: 'PHP / Laravel', hint: 'REST · Redis · sync', icon: 'code' as IconName },
  { id: 'sql', label: 'SQL', hint: 'PostgreSQL · SQLite', icon: 'database' as IconName },
] as const

export function Hero() {
  const resumeReady = !isTodo(profile.links.resumePdf)

  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.stage}>
        <div className={styles.panel}>
          <div className={styles.texture} aria-hidden="true" />
          <div className={styles.arc} aria-hidden="true" />

          <p className={styles.kicker}>
            <Icon name="map" size={16} />
            {profile.location.city}, {profile.location.country}
          </p>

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
          <ul className={styles.stack} aria-label="Primary stack">
            {STACK.map((item) => (
              <li key={item.id}>
                <span className={styles.stackIcon}>
                  <Icon name={item.icon} size={16} />
                </span>
                <span>
                  {item.label}
                  <small>{item.hint}</small>
                </span>
              </li>
            ))}
          </ul>
          <p className={styles.skills}>{profile.headlineSkills}</p>
          <p className={styles.summary}>{profile.summary}</p>

          <div className={styles.actions}>
            <Button to="/case-studies" variant="primary">
              View case studies
            </Button>
            {resumeReady ? (
              <Button href={profile.links.resumePdf} variant="secondary" download>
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

        <aside className={styles.snapshot} aria-label="Hiring snapshot">
          <div className={styles.snapshotArt} aria-hidden="true" />
          <p className={styles.snapshotKicker}>Hiring snapshot</p>
          <h2 className={styles.snapshotHeading}>Production ERP and POS backend</h2>
          <ul className={styles.proofList}>
            {PROOF.map((item) => (
              <li key={item.label}>
                <span className={styles.proofLabel}>
                  <Icon name={item.icon} size={15} />
                  {item.label}
                </span>
                <span className={styles.proofValue}>{item.value}</span>
              </li>
            ))}
          </ul>
          <p className={styles.meta}>
            Software Developer at Elroi Software Solutions · ~2 years production experience
          </p>
          <Link to="/experience" className={styles.snapshotLink}>
            Read experience
            <Icon name="arrow" size={15} />
          </Link>
        </aside>
      </div>
    </section>
  )
}
