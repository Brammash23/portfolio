import type { MetricValue } from '@/types/schemas'
import { metricToMs, toMilliseconds } from './metrics'

export type BarScaleMode = 'normalized' | 'log'

export type BarWidths = {
  beforePct: number
  afterPct: number
}

function clampPct(n: number): number {
  if (!Number.isFinite(n)) return 0
  return Math.min(100, Math.max(2, n))
}

/** Representative before ms: range midpoint when present, else single value. */
export function representativeBeforeMs(before: MetricValue): number {
  if (before.range) {
    const min = toMilliseconds(before.range.min, before.unit)
    const max = toMilliseconds(before.range.max, before.unit)
    return (min + max) / 2
  }
  return metricToMs(before)
}

/**
 * Normalized: each pair is readable on its own (before = 100%, after scaled).
 * Log: both bars use log10(ms) relative to the larger of the pair (still pair-local
 * so wildly different metrics remain readable when toggling).
 */
export function computePairBarWidths(
  before: MetricValue,
  after: MetricValue,
  mode: BarScaleMode,
): BarWidths {
  const beforeMs = representativeBeforeMs(before)
  const afterMs = metricToMs(after)

  if (mode === 'normalized') {
    const ratio = beforeMs > 0 ? (afterMs / beforeMs) * 100 : 0
    return {
      beforePct: 100,
      afterPct: clampPct(ratio),
    }
  }

  const safeBefore = Math.max(beforeMs, 1)
  const safeAfter = Math.max(afterMs, 1)
  const logBefore = Math.log10(safeBefore)
  const logAfter = Math.log10(safeAfter)
  const maxLog = Math.max(logBefore, logAfter, 0.001)

  return {
    beforePct: clampPct((logBefore / maxLog) * 100),
    afterPct: clampPct((logAfter / maxLog) * 100),
  }
}
