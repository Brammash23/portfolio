import { Link } from 'react-router-dom'
import { AchievementCard } from '@/components/experience/AchievementCard'
import { AskMeAbout } from '@/components/experience/AskMeAbout'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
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
          Backend Software Developer at Elroi Software Solutions, building AbacuX ERP and POS
          services in C#/.NET, PHP/Laravel, and SQL.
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
                <p className={styles.location}>
                  <Icon name="map" size={14} /> {entry.location}
                </p>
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

            {entry.isCurrent ? (
              <TerminalCard title="pos · lan-hub · signalr">
                <div className={styles.buildingHead}>
                  <Badge tone="accent">Current production work</Badge>
                </div>
                <h3 className={styles.buildingTitle}>{profile.currentlyBuilding.title}</h3>
                <p className={styles.buildingBody}>{profile.currentlyBuilding.description}</p>
                <ul className={styles.stack}>
                  {profile.currentlyBuilding.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <Link to="/case-studies/aspnet-lan-inventory-sync" className={styles.inlineLink}>
                  LAN POS hub case study →
                </Link>
              </TerminalCard>
            ) : null}

            <div className={styles.block}>
              <h3 className={styles.blockTitle}>Stack</h3>
              <ul className={styles.stack}>
                {entry.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            {entry.achievements.length > 0 ? (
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
            ) : null}

            {entry.notes ? <p className={styles.notes}>{entry.notes}</p> : null}
          </article>
        ))}
      </div>

      <section className={styles.entry} aria-labelledby="education-heading">
        <h2 id="education-heading" className={styles.role}>
          <Icon name="graduation" size={22} /> Education
        </h2>
        <p className={styles.company}>{profile.education.school}</p>
        <p className={styles.location}>
          {profile.education.location} · {formatDateRange(profile.education.startDate, profile.education.endDate)}
        </p>
        <p className={styles.summary}>
          {profile.education.program} · CGPA {profile.education.cgpa}
        </p>
      </section>

      <section className={styles.entry} aria-labelledby="cert-heading">
        <h2 id="cert-heading" className={styles.role}>
          <Icon name="award" size={22} /> Certifications
        </h2>
        <ul className={styles.products}>
          {profile.certifications.map((cert) => (
            <li key={cert.url}>
              <a href={cert.url} target="_blank" rel="noreferrer">
                {cert.name} — {cert.issuer}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <AskMeAbout />
    </div>
  )
}
