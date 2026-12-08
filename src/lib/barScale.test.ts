import { describe, expect, it } from 'vitest'
import { computePairBarWidths, representativeBeforeMs } from './barScale'

describe('representativeBeforeMs', () => {
  it('uses midpoint for ranges', () => {
    expect(
      representativeBeforeMs({
        value: 5,
        unit: 's',
        range: { min: 5, max: 10 },
      }),
    ).toBe(7500)
  })
})

describe('computePairBarWidths', () => {
  it('normalized keeps before at 100 and scales after', () => {
    const widths = computePairBarWidths(
      { value: 40, unit: 's' },
      { value: 1, unit: 's', under: true },
      'normalized',
    )
    expect(widths.beforePct).toBe(100)
    expect(widths.afterPct).toBe(2.5)
  })

  it('log scale compresses large gaps while keeping before larger', () => {
    const widths = computePairBarWidths(
      { value: 10, unit: 'min', range: { min: 6, max: 10 } },
      { value: 7, unit: 's' },
      'log',
    )
    expect(widths.beforePct).toBe(100)
    expect(widths.afterPct).toBeGreaterThan(2)
    expect(widths.afterPct).toBeLessThan(100)
  })
})
