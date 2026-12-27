import { Link } from 'react-router-dom'
import { isTodo, profile } from '@/lib/data'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.meta}>
            {profile.title}
            {isTodo(profile.location.city)
              ? ` · ${profile.location.country}`
              : ` · ${profile.location.city}, ${profile.location.country}`}
          </p>
        </div>
        <div className={styles.links}>
          <Link to="/github">GitHub</Link>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            github.com
          </a>
          {!isTodo(profile.links.linkedin) ? (
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : null}
          {!isTodo(profile.links.email) ? (
            <a href={`mailto:${profile.links.email}`}>Email</a>
          ) : null}
          <a href={`tel:${profile.links.phone.replace(/[^\d+]/g, '')}`}>{profile.links.phone}</a>
          {!isTodo(profile.links.resumePdf) ? (
            <a href={profile.links.resumePdf}>Resume</a>
          ) : null}
          <Link to="/contact">Contact</Link>
        </div>
        <p className={styles.copy}>© {year} {profile.name}</p>
      </div>
    </footer>
  )
}
