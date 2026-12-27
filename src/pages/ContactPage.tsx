import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { TerminalCard } from '@/components/ui/TerminalCard'
import { isTodo, profile } from '@/lib/data'
import styles from './ContactPage.module.css'

const TARGET_ROLES = [
  'Backend Software Developer',
  'C# / ASP.NET Core Developer',
  'PHP / Laravel Backend Developer',
  'SQL-focused Backend Engineer',
]

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function ContactPage() {
  return (
    <div className={`container page ${styles.page}`}>
      <header className={styles.header}>
        {profile.openTo.status ? (
          <Badge tone="accent">
            {profile.openTo.label} · {profile.openTo.targets.join(' / ')}
          </Badge>
        ) : null}
        <h1 className="page-title">Contact</h1>
        <p className="page-lead">
          Open to Backend Software Developer roles across C#/.NET, PHP/Laravel, and SQL.
          Email, phone, or LinkedIn all work for first contact.
        </p>
      </header>

      <TerminalCard title="contact">
        <dl className={styles.list}>
          <div>
            <dt>
              <Icon name="mail" size={14} /> Email
            </dt>
            <dd>
              {isTodo(profile.links.email) ? (
                <span>TODO</span>
              ) : (
                <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
              )}
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="phone" size={14} /> Phone
            </dt>
            <dd>
              <a href={telHref(profile.links.phone)}>{profile.links.phone}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              {isTodo(profile.links.linkedin) ? (
                <span>TODO</span>
              ) : (
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  {profile.links.linkedin}
                </a>
              )}
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                {profile.links.github}
              </a>
              {' · '}
              <Link to="/github">Portfolio GitHub page</Link>
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="download" size={14} /> Resume
            </dt>
            <dd>
              {isTodo(profile.links.resumePdf) ? (
                <span>TODO — PDF not provided yet</span>
              ) : (
                <a href={profile.links.resumePdf}>Download resume</a>
              )}
            </dd>
          </div>
          <div>
            <dt>
              <Icon name="map" size={14} /> Location
            </dt>
            <dd>
              {profile.location.city}, {profile.location.country}
            </dd>
          </div>
        </dl>

        <div className={styles.actions}>
          {!isTodo(profile.links.email) ? (
            <Button href={`mailto:${profile.links.email}`} variant="primary">
              Email {profile.name.split(' ')[0]}
            </Button>
          ) : null}
          <Button href={telHref(profile.links.phone)} variant="secondary">
            Call {profile.links.phone}
          </Button>
          {!isTodo(profile.links.linkedin) ? (
            <Button
              href={profile.links.linkedin}
              variant="secondary"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </Button>
          ) : null}
          {!isTodo(profile.links.resumePdf) ? (
            <Button href={profile.links.resumePdf} variant="ghost">
              Resume
            </Button>
          ) : null}
        </div>
      </TerminalCard>

      <section className={styles.targets} aria-labelledby="targets-heading">
        <h2 id="targets-heading" className={styles.targetsTitle}>
          Target roles
        </h2>
        <ul className={styles.targetList}>
          {TARGET_ROLES.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
