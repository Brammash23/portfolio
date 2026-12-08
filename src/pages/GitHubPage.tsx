import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { TerminalCard } from '@/components/ui/TerminalCard'
import { profile, projects } from '@/lib/data'
import { projectStatusLabel, projectStatusTone } from '@/lib/projectStatus'
import styles from './GitHubPage.module.css'

export function GitHubPage() {
  const publicRepos = projects.filter((p) => Boolean(p.repoUrl))

  return (
    <div className={`container page ${styles.page}`}>
      <header>
        <h1 className="page-title">GitHub</h1>
        <p className="page-lead">
          Public repositories and profile links. No fabricated stars, forks, or contribution
          graphs—only what is published.
        </p>
      </header>

      <TerminalCard title="github · profile">
        <div className={styles.profile}>
          <div>
            <p className={styles.handle}>@{profile.links.github.replace(/https?:\/\/github\.com\//, '')}</p>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.bio}>{profile.title}</p>
          </div>
          <Button href={profile.links.github} variant="primary" target="_blank" rel="noreferrer">
            Open GitHub profile
          </Button>
        </div>
      </TerminalCard>

      <section aria-labelledby="repos-heading" className={styles.section}>
        <h2 id="repos-heading" className={styles.sectionTitle}>
          Public repositories on this site
        </h2>
        {publicRepos.length === 0 ? (
          <p className={styles.empty}>No public repository URLs are configured yet.</p>
        ) : (
          <ul className={styles.repos}>
            {publicRepos.map((project) => (
              <li key={project.slug}>
                <article className={styles.repoCard}>
                  <div className={styles.repoHead}>
                    <h3 className={styles.repoTitle}>{project.title}</h3>
                    <Badge tone={projectStatusTone(project.status)}>
                      {projectStatusLabel(project.status)}
                    </Badge>
                  </div>
                  <p className={styles.repoPurpose}>{project.purpose}</p>
                  <ul className={styles.stack}>
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className={styles.repoLinks}>
                    {project.repoUrl ? (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        View repository →
                      </a>
                    ) : null}
                    <Link to="/projects">Projects page →</Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section} aria-labelledby="also-heading">
        <h2 id="also-heading" className={styles.sectionTitle}>
          Related
        </h2>
        <ul className={styles.related}>
          <li>
            <Link to="/projects">All featured projects</Link>
          </li>
          <li>
            <Link to="/case-studies">Case studies</Link>
          </li>
          <li>
            <Link to="/journal">Engineering journal</Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
