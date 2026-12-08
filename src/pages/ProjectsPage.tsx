import { Link } from 'react-router-dom'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { projects } from '@/lib/data'
import styles from './ProjectsPage.module.css'

export function ProjectsPage() {
  const personal = projects.filter((p) => p.status !== 'professional-work')
  const professional = projects.filter((p) => p.status === 'professional-work')

  return (
    <div className={`container page ${styles.page}`}>
      <header>
        <h1 className="page-title">Featured Projects</h1>
        <p className="page-lead">
          Personal tooling and professional systems work. Completed and planned items stay
          strictly separate—nothing planned is described as shipped.
        </p>
      </header>

      <section aria-labelledby="personal-projects-heading" className={styles.section}>
        <h2 id="personal-projects-heading" className={styles.sectionTitle}>
          Projects
        </h2>
        <div className={styles.grid}>
          {personal.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {professional.length > 0 ? (
        <section aria-labelledby="professional-projects-heading" className={styles.section}>
          <h2 id="professional-projects-heading" className={styles.sectionTitle}>
            Professional work
          </h2>
          <p className={styles.note}>
            Not standalone personal repos—linked here for discovery, with full detail under{' '}
            <Link to="/experience">Experience</Link> and case studies.
          </p>
          <div className={styles.grid}>
            {professional.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
