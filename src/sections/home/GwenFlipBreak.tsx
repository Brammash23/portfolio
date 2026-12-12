import { Link } from 'react-router-dom'
import styles from './GwenFlipBreak.module.css'

const HIRING_POINTS = [
  { to: '/case-studies', label: 'Case studies', hint: 'Decisions + trade-offs' },
  { to: '/impact', label: 'Impact metrics', hint: 'Before → after results' },
  { to: '/experience', label: 'Experience', hint: 'ERP / POS production' },
] as const

/**
 * Wild Gwen portal strip — atmosphere can flip; hiring content stays upright.
 */
export function GwenFlipBreak() {
  return (
    <section className={styles.break} aria-label="Spider-Verse dimension break">
      <div className={styles.rail}>
        <div className={styles.upright}>
          <p className={styles.kicker}>Portal seam · still readable</p>
          <h2 className={styles.title}>Same systems. Different gravity.</h2>
          <p className={styles.copy}>
            The visual theme is Spider-Verse. The work is backend: query plans, sync
            cursors, locking, and .NET services you can review in minutes.
          </p>
          <ul className={styles.points}>
            {HIRING_POINTS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.pointLink}>
                  <span className={styles.pointLabel}>{item.label}</span>
                  <span className={styles.pointHint}>{item.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.inverted} aria-hidden="true">
          <div className={styles.skyWorld}>
            <div className={styles.skyline} />
            <div className={styles.webs}>
              <span />
              <span />
              <span />
            </div>
            <p className={styles.flipMark}>Earth-65</p>
          </div>
          <p className={styles.caption}>Upside-down city · decorative only</p>
        </div>
      </div>
    </section>
  )
}
