import { Link } from 'react-router-dom'
import { AchievementCard } from '@/components/experience/AchievementCard'
import { AskMeAbout } from '@/components/experience/AskMeAbout'
import { Badge } from '@/components/ui/Badge'
import { TerminalCard } from '@/components/ui/TerminalCard'
import { experience, profile } from '@/lib/data'
import { formatDateRange } from '@/lib/formatDate'
import styles from './ExperiencePage.module.css'

export function ExperiencePage() {
  return (
    <div className={`container page ${styles.page}`}>
      <header className={styles.header}>
        <h1 className="page-title">Professional Experience</h1>
        <p className="page-lead">
          One cohesive backend role spanning Abacux ERP (PHP/Laravel) and Abacux POS / LAN sync
          (C#/.NET Core)—fundamentals carried across stacks, not a rewrite of history.
        </p>
      </header>

      <div className={styles.entries}>
        {experience.map((entry) => (
          <article key={entry.id} className={styles.entry}>
            <div className={styles.entryHeader}>
              <div>
                <div className={styles.badges}>
                  {entry.isCurrent ? <Badge tone="success">Current</Badge> : null}
                  <Badge tone="neutral">{formatDateRange(entry.startDate, entry.endDate)}</Badge>
                </div>
                <h2 className={styles.role}>{entry.title}</h2>
                <p className={styles.company}>{entry.company}</p>
                <p className={styles.location}>{entry.location}</p>
              </div>
            </div>

            <p className={styles.summary}>{entry.summary}</p>

            {entry.products.length > 0 ? (
              <div className={styles.block}>
                <h3 className={styles.blockTitle}>Products</h3>
                <ul className={styles.products}>
                  {entry.products.map((product) => (
                    <li key={product}>{product}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <TerminalCard title="currently · csharp · net-core">
              <div className={styles.buildingHead}>
                <Badge tone="accent">Currently building</Badge>
              </div>
              <h3 className={styles.buildingTitle}>{profile.currentlyBuilding.title}</h3>
              <p className={styles.buildingBody}>{profile.currentlyBuilding.description}</p>
              <ul className={styles.stack}>
                {profile.currentlyBuilding.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <p className={styles.qualNote}>
                Described qualitatively—no invented .NET performance metrics.
              </p>
              <Link to="/case-studies/aspnet-lan-inventory-sync" className={styles.inlineLink}>
                LAN inventory sync case study →
              </Link>
            </TerminalCard>

            <div className={styles.block}>
              <h3 className={styles.blockTitle}>Stack</h3>
              <ul className={styles.stack}>
                {entry.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h3 className={styles.blockTitle}>Selected achievements</h3>
              <p className={styles.blockLead}>
                Compact Problem → Action → Result. Full architecture and trade-offs live in the
                case studies.
              </p>
              <div className={styles.achievements}>
                {entry.achievements.map((achievement, index) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                    index={index}
                  />
                ))}
              </div>
            </div>

            {entry.notes ? <p className={styles.notes}>{entry.notes}</p> : null}
          </article>
        ))}
      </div>

      <AskMeAbout />
    </div>
  )
}
