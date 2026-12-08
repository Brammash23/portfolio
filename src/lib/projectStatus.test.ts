import { describe, expect, it } from 'vitest'
import { projectStatusLabel, projectStatusTone } from './projectStatus'

describe('projectStatus', () => {
  it('labels statuses without calling planned work completed', () => {
    expect(projectStatusLabel('completed')).toBe('Completed')
    expect(projectStatusLabel('planned')).toBe('Planned')
    expect(projectStatusLabel('professional-work')).toBe('Professional work')
  })

  it('maps tones for badges', () => {
    expect(projectStatusTone('completed')).toBe('success')
    expect(projectStatusTone('in-progress')).toBe('accent')
  })
})
