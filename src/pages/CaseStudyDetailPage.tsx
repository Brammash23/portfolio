import { Link, useParams } from 'react-router-dom'
import { CaseStudyBody } from '@/components/caseStudies/CaseStudyBody'
import { CaseStudySummary } from '@/components/caseStudies/CaseStudySummary'
import { CaseStudyToc } from '@/components/caseStudies/CaseStudyToc'
import { getAdjacentCaseStudies, getCaseStudyBySlug } from '@/lib/data'
import styles from './CaseStudyDetailPage.module.css'

export function CaseStudyDetailPage() {
  const { slug = '' } = useParams()
  const study = getCaseStudyBySlug(slug)

  if (!study) {
    return (
      <div className="container page">
        <h1 className="page-title">Case study not found</h1>
        <p className="page-lead">No case study matches “{slug}”.</p>
        <Link to="/case-studies">← All case studies</Link>
      </div>
    )
  }

  const { previous, next } = getAdjacentCaseStudies(study.slug)

  return (
    <div className={`container page ${styles.page}`}>
      <p className={styles.crumb}>
        <Link to="/case-studies">Case studies</Link>
        <span aria-hidden="true"> / </span>
        <span>{study.title}</span>
      </p>

      <div className={styles.layout}>
        <div className={styles.main}>
          <CaseStudySummary study={study} />
          <CaseStudyBody study={study} />

          <nav className={styles.pager} aria-label="Adjacent case studies">
            {previous ? (
              <Link to={`/case-studies/${previous.slug}`} className={styles.prev}>
                <span className={styles.pagerLabel}>Previous</span>
                <span>{previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/case-studies/${next.slug}`} className={styles.next}>
                <span className={styles.pagerLabel}>Next</span>
                <span>{next.title}</span>
              </Link>
            ) : null}
          </nav>
        </div>

        <aside className={styles.aside}>
          <CaseStudyToc />
        </aside>
      </div>
    </div>
  )
}
