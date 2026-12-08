import { Link } from 'react-router-dom'
import type { Achievement } from '@/types/schemas'
import { computeImprovement, formatMetricDisplay } from '@/lib/metrics'
import styles from './ImpactTable.module.css'

type ImpactTableProps = {
  items: Achievement[]
}

export function ImpactTable({ items }: ImpactTableProps) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <caption className="sr-only">Engineering impact before and after measurements</caption>
        <thead>
          <tr>
            <th scope="col">Achievement</th>
            <th scope="col">Before</th>
            <th scope="col">After</th>
            <th scope="col">Improvement</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const improvement = computeImprovement(item.before, item.after)
            return (
              <tr key={item.id}>
                <th scope="row">
                  <Link to={`/case-studies/${item.caseStudySlug}`}>{item.title}</Link>
                </th>
                <td className={styles.before}>
                  {item.before ? formatMetricDisplay(item.before) : '—'}
                </td>
                <td className={styles.after}>{formatMetricDisplay(item.after)}</td>
                <td className={styles.improvement}>{improvement.label}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
