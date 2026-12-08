import type { MetricValue } from '@/types/schemas'

const TO_MS: Record<MetricValue['unit'], number> = {
  ms: 1,
  s: 1_000,
  min: 60_000,
}

export function toMilliseconds(value: number, unit: MetricValue['unit']): number {
  return value * TO_MS[unit]
}

export function metricToMs(metric: MetricValue): number {
  return toMilliseconds(metric.value, metric.unit)
}

export type ImprovementResult =
  | { kind: 'single'; percent: number; label: string }
  | { kind: 'range'; minPercent: number; maxPercent: number; label: string }
  | { kind: 'more-than'; percent: number; label: string }
  | { kind: 'none'; label: string }

function roundPercent(n: number): number {
  return Math.round(n * 10) / 10
}

function formatPercent(n: number): string {
  const rounded = roundPercent(n)
  return Number.isInteger(rounded) ? `${rounded}%` : `${rounded}%`
}

function improvementFromPair(beforeMs: number, afterMs: number): number {
  if (beforeMs <= 0) return 0
  return ((beforeMs - afterMs) / beforeMs) * 100
}

/**
 * Compute improvement from before/after metric objects.
 * Percentages are derived in code — never hand-typed in JSON.
 */
export function computeImprovement(
  before: MetricValue | null,
  after: MetricValue,
): ImprovementResult {
  if (!before) {
    return { kind: 'none', label: '—' }
  }

  const afterMs = metricToMs(after)

  if (before.range) {
    const minBeforeMs = toMilliseconds(before.range.min, before.unit)
    const maxBeforeMs = toMilliseconds(before.range.max, before.unit)
    const fromMax = improvementFromPair(maxBeforeMs, afterMs)
    const fromMin = improvementFromPair(minBeforeMs, afterMs)
    const minPercent = roundPercent(Math.min(fromMin, fromMax))
    const maxPercent = roundPercent(Math.max(fromMin, fromMax))
    return {
      kind: 'range',
      minPercent,
      maxPercent,
      label: `~${formatPercent(minPercent).replace('%', '')}–${formatPercent(maxPercent)} faster`,
    }
  }

  const beforeMs = metricToMs(before)
  const percent = roundPercent(improvementFromPair(beforeMs, afterMs))

  if (after.under) {
    return {
      kind: 'more-than',
      percent,
      label: `>${formatPercent(percent)} faster`,
    }
  }

  return {
    kind: 'single',
    percent,
    label: `~${formatPercent(percent)} faster`,
  }
}

export function formatMetricDisplay(metric: MetricValue): string {
  return metric.display ?? `${metric.value} ${metric.unit}`
}
