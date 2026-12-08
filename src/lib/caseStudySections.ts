export const CASE_STUDY_SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'problem', label: 'Problem' },
  { id: 'business-context', label: 'Business context' },
  { id: 'previous-implementation', label: 'Previous implementation' },
  { id: 'investigation', label: 'Investigation' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'decisions', label: 'Decisions & alternatives' },
  { id: 'database', label: 'Database considerations' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'tradeoffs', label: 'Trade-offs & failure modes' },
  { id: 'lessons', label: 'Lessons learned' },
] as const

export type CaseStudySectionId = (typeof CASE_STUDY_SECTIONS)[number]['id']

export const CASE_STUDY_SECTION_IDS: readonly CaseStudySectionId[] = CASE_STUDY_SECTIONS.map(
  (section) => section.id,
)
