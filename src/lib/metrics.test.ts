import { describe, expect, it } from 'vitest'
import { computeImprovement, toMilliseconds } from './metrics'

describe('toMilliseconds', () => {
  it('converts units', () => {
    expect(toMilliseconds(1, 'ms')).toBe(1)
    expect(toMilliseconds(1, 's')).toBe(1000)
    expect(toMilliseconds(1, 'min')).toBe(60_000)
  })
})

describe('computeImprovement', () => {
  it('computes single before/after', () => {
    const result = computeImprovement(
      { value: 3, unit: 's' },
      { value: 700, unit: 'ms' },
    )
    expect(result.kind).toBe('single')
    if (result.kind === 'single') {
      expect(result.percent).toBe(76.7)
      expect(result.label).toContain('faster')
    }
  })

  it('handles under-after as more-than', () => {
    const result = computeImprovement(
      { value: 40, unit: 's', display: '~40 s' },
      { value: 1, unit: 's', display: '< 1 s', under: true },
    )
    expect(result.kind).toBe('more-than')
    if (result.kind === 'more-than') {
      expect(result.percent).toBe(97.5)
      expect(result.label.startsWith('>')).toBe(true)
    }
  })

  it('handles before ranges', () => {
    const result = computeImprovement(
      { value: 5, unit: 's', range: { min: 5, max: 10 } },
      { value: 800, unit: 'ms' },
    )
    expect(result.kind).toBe('range')
    if (result.kind === 'range') {
      expect(result.minPercent).toBeLessThan(result.maxPercent)
      expect(result.label).toContain('–')
    }
  })

  it('returns none when before is missing', () => {
    const result = computeImprovement(null, { value: 600, unit: 'ms' })
    expect(result).toEqual({ kind: 'none', label: '—' })
  })
})
