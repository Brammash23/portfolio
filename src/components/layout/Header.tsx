import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { isTodo, profile } from '@/lib/data'
import styles from './Header.module.css'

const NAV = [
  { to: '/impact', label: 'Impact' },
  { to: '/experience', label: 'Experience' },
  { to: '/case-studies', label: 'Case studies' },
  { to: '/projects', label: 'Projects' },
  { to: '/expertise', label: 'Expertise' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandMark}>BM</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{profile.name.split(' ')[0]}</span>
            <span className={styles.brandRole}>{profile.title}</span>
          </span>
        </NavLink>

        {profile.openTo.status ? (
          <Badge tone="accent" className={styles.openBadge}>
            <span className={styles.pulse} aria-hidden="true" />
            {profile.openTo.label}
          </Badge>
        ) : null}

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>

        <nav
          id="site-nav"
          className={[styles.nav, open ? styles.navOpen : ''].join(' ')}
          aria-label="Primary"
        >
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [styles.link, isActive ? styles.active : ''].join(' ')
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          {!isTodo(profile.links.resumePdf) ? (
            <a className={styles.link} href={profile.links.resumePdf}>
              Resume
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
