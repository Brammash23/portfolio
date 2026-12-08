import type { MetricValue } from '@/types/schemas'
import { computePairBarWidths, type BarScaleMode } from '@/lib/barScale'
import { formatMetricDisplay } from '@/lib/metrics'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import styles from './BeforeAfterBar.module.css'

type BeforeAfterBarProps = {
  before: MetricValue
  after: MetricValue
  mode: BarScaleMode
}

export function BeforeAfterBar({ before, after, mode }: BeforeAfterBarProps) {
  const reducedMotion = usePrefersReducedMotion()
  const widths = computePairBarWidths(before, after, mode)

  return (
    <div
      className={styles.wrap}
      role="img"
      aria-label={`Before ${formatMetricDisplay(before)}, after ${formatMetricDisplay(after)}, ${mode} scale`}
    >
      <div className={styles.row}>
        <span className={styles.label}>Before</span>
        <div className={styles.track}>
          <div
            className={[styles.bar, styles.before, reducedMotion ? styles.instant : ''].join(' ')}
            style={{ width: `${widths.beforePct}%` }}
          />
        </div>
        <span className={[styles.value, styles.beforeValue].join(' ')}>
          {formatMetricDisplay(before)}
        </span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>After</span>
        <div className={styles.track}>
          <div
            className={[styles.bar, styles.after, reducedMotion ? styles.instant : ''].join(' ')}
            style={{ width: `${widths.afterPct}%` }}
          />
        </div>
        <span className={[styles.value, styles.afterValue].join(' ')}>
          {formatMetricDisplay(after)}
        </span>
      </div>
    </div>
  )
}
