import { useMemo, useState } from 'react'
import { ImpactTable } from '@/components/impact/ImpactTable'
import { MetricCard } from '@/components/impact/MetricCard'
import { Badge } from '@/components/ui/Badge'
import { achievements, achievementsFile, profile } from '@/lib/data'
import type { BarScaleMode } from '@/lib/barScale'
import { computeImprovement } from '@/lib/metrics'
import { useCountUp } from '@/hooks/useCountUp'
import styles from './ImpactPage.module.css'

function SummaryStat({
  label,
  value,
  suffix,
}: {
  label: string
  value: number
  suffix: string
}) {
  const counted = useCountUp({ to: value, decimals: value % 1 === 0 ? 0 : 1 })
  return (
    <div className={styles.stat}>
      <p className={styles.statValue}>
        {counted}
        {suffix}
      </p>
      <p className={styles.statLabel}>{label}</p>
    </div>
  )
}

export function ImpactPage() {
  const [mode, setMode] = useState<BarScaleMode>('normalized')

  const paired = useMemo(() => achievements.filter((a) => a.before !== null), [])
  const afterOnly = useMemo(() => achievements.filter((a) => a.before === null), [])

  const avgImprovement = useMemo(() => {
    const percents: number[] = []
    for (const item of paired) {
      if (!item.before) continue
      const result = computeImprovement(item.before, item.after)
      if (result.kind === 'single' || result.kind === 'more-than') {
        percents.push(result.percent)
      } else if (result.kind === 'range') {
        percents.push((result.minPercent + result.maxPercent) / 2)
      }
    }
    if (percents.length === 0) return 0
    return Math.round(percents.reduce((a, b) => a + b, 0) / percents.length)
  }, [paired])

  return (
    <div className={`container page ${styles.page}`}>
      <header className={styles.header}>
        <Badge tone="accent">Self-reported · project-specific</Badge>
        <h1 className="page-title">Engineering Impact</h1>
        <p className="page-lead">
          Before/after results from Abacux ERP and desktop sync work. Improvements are computed
          from JSON timings—not hand-typed percentages.
        </p>
      </header>

      <div className={styles.summary}>
        <SummaryStat label="Paired metrics" value={paired.length} suffix="" />
        <SummaryStat label="Avg. improvement" value={avgImprovement} suffix="%" />
        <SummaryStat label="Scale chips" value={achievementsFile.scaleChips.length} suffix="" />
      </div>

      <section className={styles.section} aria-labelledby="impact-table-heading">
        <h2 id="impact-table-heading" className={styles.sectionTitle}>
          Headline results
        </h2>
        <ImpactTable items={achievements} />
      </section>

      <section className={styles.section} aria-labelledby="impact-cards-heading">
        <div className={styles.sectionHeader}>
          <h2 id="impact-cards-heading" className={styles.sectionTitle}>
            Before / after detail
          </h2>
          <div className={styles.toggle} role="group" aria-label="Bar scale mode">
            <button
              type="button"
              className={mode === 'normalized' ? styles.toggleActive : undefined}
              aria-pressed={mode === 'normalized'}
              onClick={() => setMode('normalized')}
            >
              Normalized
            </button>
            <button
              type="button"
              className={mode === 'log' ? styles.toggleActive : undefined}
              aria-pressed={mode === 'log'}
              onClick={() => setMode('log')}
            >
              Log scale
            </button>
          </div>
        </div>
        <p className={styles.hint}>
          Default is per-metric normalized bars so each pair stays readable. Switch to log scale
          when comparing magnitudes that differ by orders (minutes vs milliseconds).
        </p>

        <div className={styles.grid}>
          {paired.map((item) => (
            <MetricCard key={item.id} achievement={item} mode={mode} />
          ))}
        </div>

        {afterOnly.length > 0 ? (
          <div className={styles.afterOnly}>
            <h3 className={styles.subheading}>After-only measurements</h3>
            <div className={styles.grid}>
              {afterOnly.map((item) => (
                <MetricCard key={item.id} achievement={item} mode={mode} />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className={styles.section} aria-labelledby="scale-heading">
        <h2 id="scale-heading" className={styles.sectionTitle}>
          Scale
        </h2>
        <ul className={styles.chips}>
          {achievementsFile.scaleChips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      </section>

      <p className={styles.footnote}>{profile.selfReportedFootnote}</p>
    </div>
  )
}
