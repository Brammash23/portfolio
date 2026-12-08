import { CASE_STUDY_SECTION_IDS, CASE_STUDY_SECTIONS } from '@/lib/caseStudySections'
import { useActiveSection } from '@/hooks/useActiveSection'
import styles from './CaseStudyToc.module.css'

export function CaseStudyToc() {
  const activeId = useActiveSection(CASE_STUDY_SECTION_IDS)

  return (
    <nav className={styles.toc} aria-label="Case study sections">
      <p className={styles.label}>On this page</p>
      <ol className={styles.list}>
        {CASE_STUDY_SECTIONS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={activeId === section.id ? styles.active : undefined}
              aria-current={activeId === section.id ? 'location' : undefined}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
