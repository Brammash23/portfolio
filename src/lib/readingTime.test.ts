import { describe, expect, it } from 'vitest'
import { computeReadingTimeMinutes, formatReadingTime } from './readingTime'

describe('computeReadingTimeMinutes', () => {
  it('returns at least 1 minute', () => {
    expect(computeReadingTimeMinutes('Short')).toBe(1)
  })

  it('ignores fenced code when counting roughly', () => {
    const md = `Intro\n\n\`\`\`sql\n${'SELECT 1;\n'.repeat(400)}\`\`\`\n\nOutro`
    expect(computeReadingTimeMinutes(md)).toBe(1)
  })
})

describe('formatReadingTime', () => {
  it('formats label', () => {
    expect(formatReadingTime(3)).toBe('3 min read')
  })
})
