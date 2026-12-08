import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { projectStatusLabel, projectStatusTone } from '@/lib/projectStatus'
import type { Project } from '@/types/schemas'
import styles from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Badge tone={projectStatusTone(project.status)}>
          {project.professionalLabel ?? projectStatusLabel(project.status)}
        </Badge>
      </div>

      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.purpose}>{project.purpose}</p>

      <ul className={styles.stack}>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {project.completedItems.length > 0 ? (
        <div className={styles.block}>
          <h3 className={styles.blockTitle}>Completed</h3>
          <ul className={styles.bullets}>
            {project.completedItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.plannedItems.length > 0 ? (
        <div className={styles.block}>
          <h3 className={styles.blockTitle}>Planned</h3>
          <ul className={[styles.bullets, styles.planned].join(' ')}>
            {project.plannedItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.designDecisions.length > 0 ? (
        <div className={styles.block}>
          <h3 className={styles.blockTitle}>Key design decisions</h3>
          <ul className={styles.bullets}>
            {project.designDecisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles.links}>
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            Repository →
          </a>
        ) : null}
        {project.caseStudySlug ? (
          <Link to={`/case-studies/${project.caseStudySlug}`}>Case study →</Link>
        ) : null}
      </div>
    </article>
  )
}
