import type { ReactNode } from 'react'
import { CaseStudyDiagram } from '@/components/diagrams/CaseStudyDiagram'
import { ProseBlocks } from '@/components/content/ProseBlocks'
import { profile } from '@/lib/data'
import type { CaseStudy } from '@/types/schemas'
import styles from './CaseStudyBody.module.css'

type CaseStudyBodyProps = {
  study: CaseStudy
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.heading}>
        {title}
      </h2>
      {children}
    </section>
  )
}

export function CaseStudyBody({ study }: CaseStudyBodyProps) {
  const { sections } = study

  return (
    <div className={styles.body}>
      <Section id="problem" title="Problem statement">
        <ProseBlocks text={sections.problem} />
      </Section>

      <Section id="business-context" title="Business context">
        <ProseBlocks text={sections.businessContext} />
      </Section>

      <Section id="previous-implementation" title="Previous implementation / bottleneck">
        <ProseBlocks text={sections.previousImplementation} />
      </Section>

      <Section id="investigation" title="Investigation">
        <ProseBlocks text={sections.investigation} />
      </Section>

      <Section id="architecture" title="Architecture">
        <ProseBlocks text={sections.architectureNotes} />
        <div className={styles.diagramSlot}>
          <CaseStudyDiagram diagram={study.diagram} />
        </div>
      </Section>

      <Section id="decisions" title="Implementation decisions & alternatives">
        {sections.decisions.length === 0 ? (
          <p className={styles.empty}>TODO: decisions</p>
        ) : (
          <ul className={styles.decisions}>
            {sections.decisions.map((item) => (
              <li key={item.decision}>
                <p className={styles.decision}>{item.decision}</p>
                {item.alternativesRejected.length > 0 ? (
                  <div className={styles.rejected}>
                    <p className={styles.rejectedLabel}>Alternatives considered / rejected</p>
                    <ul>
                      {item.alternativesRejected.map((alt) => (
                        <li key={alt}>{alt}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="database" title="Database considerations">
        <ProseBlocks text={sections.databaseConsiderations} />
        <p className={styles.disclaimer}>{study.disclaimer}</p>
      </Section>

      <Section id="outcome" title="Outcome">
        <ProseBlocks text={sections.outcome.text} />
        {sections.outcome.selfReported ? (
          <p className={styles.footnote}>{profile.selfReportedFootnote}</p>
        ) : null}
        {sections.outcome.exportVsTransferNote ? (
          <p className={styles.note}>{sections.outcome.exportVsTransferNote}</p>
        ) : null}
      </Section>

      <Section id="tradeoffs" title="Trade-offs, failure modes & what I’d do differently">
        <ProseBlocks text={sections.tradeoffsFailureModes} />
      </Section>

      <Section id="lessons" title="Lessons learned">
        <ProseBlocks text={sections.lessonsLearned} />
      </Section>
    </div>
  )
}
