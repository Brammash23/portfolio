import { Link } from 'react-router-dom'
import { expertiseFile } from '@/lib/data'
import styles from './AskMeAbout.module.css'

export function AskMeAbout() {
  return (
    <section className={styles.section} aria-labelledby="ask-heading">
      <h2 id="ask-heading" className={styles.title}>
        Ask me about
      </h2>
      <p className={styles.lead}>
        Interview seeds tied to real systems work. Each question links to the related case study.
      </p>
      <ol className={styles.list}>
        {expertiseFile.askMeAbout.map((item, index) => (
          <li key={item.question}>
            <span className={styles.index}>{index + 1}</span>
            <div>
              <p className={styles.question}>{item.question}</p>
              <Link to={`/case-studies/${item.caseStudySlug}`} className={styles.link}>
                Related case study →
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
