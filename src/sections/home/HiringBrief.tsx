import { Icon, type IconName } from '@/components/ui/Icon'
import { profile } from '@/lib/data'
import styles from './HiringBrief.module.css'

const BRIEF: Array<{ icon: IconName; title: string; body: string }> = [
  {
    icon: 'briefcase',
    title: 'Production ERP and POS',
    body: 'About 2 years building AbacuX backend services in C#, .NET 10, ASP.NET Core, Entity Framework Core, and SQL, alongside PHP, Laravel, and PostgreSQL.',
  },
  {
    icon: 'network',
    title: 'LAN POS hub',
    body: 'Centralized LAN hub with Minimal APIs, dependency injection, and SQLite. Atomic inventory reservations stop concurrent overselling across terminals.',
  },
  {
    icon: 'radio',
    title: 'Real-time terminal coordination',
    body: 'SignalR table reservation and Kitchen Order Ticket workflows keep desktop and web POS clients aligned.',
  },
  {
    icon: 'layers',
    title: 'Sync reliability',
    body: 'Replaced JSON REST exports for 1M+ ERP records with PostgreSQL COPY GZIP CSV snapshots on Amazon S3, reducing initial sync from 12+ minutes to 15 seconds.',
  },
  {
    icon: 'shield',
    title: 'Integrity under retries',
    body: 'Transactional outbox with per-device acknowledgements, request-level idempotency, and PostgreSQL advisory and row-level locking.',
  },
  {
    icon: 'database',
    title: 'SQL performance',
    body: 'N+1 queries and application loops moved into joins and LATERAL JOIN: party listing 40s → under 1s, expense billing 30s → 800ms.',
  },
]

export function HiringBrief() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="brief-heading">
      <p className={styles.kicker}>For hiring managers</p>
      <h2 id="brief-heading" className="section-title">
        What I can contribute immediately
      </h2>
      <p className="section-lead">
        {profile.summaryLong}
      </p>

      <ul className={styles.grid}>
        {BRIEF.map((item) => (
          <li key={item.title} className={styles.card}>
            <span className={styles.icon}>
              <Icon name={item.icon} size={20} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
