import { describe, expect, it } from 'vitest'
import { caseStudies, getAdjacentCaseStudies, getCaseStudyBySlug } from './data'
import { CASE_STUDY_SECTIONS } from './caseStudySections'

describe('case study data', () => {
  it('includes the first three priority studies', () => {
    expect(caseStudies[0]?.slug).toBe('laravel-api-performance')
    expect(caseStudies[1]?.slug).toBe('crm-sync-optimization')
    expect(caseStudies[2]?.slug).toBe('large-scale-desktop-export')
  })

  it('exposes all eleven template section anchors', () => {
    expect(CASE_STUDY_SECTIONS).toHaveLength(11)
  })

  it('resolves adjacent studies in priority order', () => {
    const middle = getAdjacentCaseStudies('crm-sync-optimization')
    expect(middle.previous?.slug).toBe('laravel-api-performance')
    expect(middle.next?.slug).toBe('large-scale-desktop-export')
  })

  it('returns undefined for unknown slugs', () => {
    expect(getCaseStudyBySlug('missing')).toBeUndefined()
  })
})
