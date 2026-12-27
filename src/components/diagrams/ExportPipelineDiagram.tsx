import styles from './diagram.module.css'

const STEPS = [
  'Query stream',
  'CSV generate',
  'gzip',
  'AWS S3',
  'Desktop pull',
] as const

export function ExportPipelineDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>Initial sync pipeline (1M+ ERP records)</p>
      <ol className={styles.flow} aria-label="Export pipeline steps">
        {STEPS.map((step, index) => (
          <li key={step} className={styles.flowItem}>
            <span className={styles.step}>{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <svg viewBox="0 0 720 84" role="img" aria-label="Query to CSV to gzip to S3 to desktop">
        {[
          ['20', 'Query'],
          ['160', 'CSV'],
          ['300', 'gzip'],
          ['440', 'S3'],
          ['580', 'Desktop'],
        ].map(([x, label], index, arr) => (
          <g key={label}>
            <rect
              x={x}
              y="22"
              width="100"
              height="40"
              rx="8"
              fill="#151d2e"
              stroke={index === arr.length - 1 ? '#22d3ee' : '#334155'}
            />
            <text
              x={Number(x) + 50}
              y="47"
              textAnchor="middle"
              fill="#e8eef7"
              fontSize="12"
              fontFamily="monospace"
            >
              {label}
            </text>
            {index < arr.length - 1 ? (
              <text x={Number(x) + 112} y="48" fill="#64748b" fontSize="16">
                →
              </text>
            ) : null}
          </g>
        ))}
      </svg>
      <ol className={styles.fallback}>
        <li>Scheduled background jobs export 1M+ ERP records with PostgreSQL COPY.</li>
        <li>Write batched GZIP CSV snapshots to Amazon S3 for direct desktop import.</li>
        <li>
          Initial synchronization reduced from 12+ minutes to 15 seconds (self-reported).
        </li>
      </ol>
      <p className={styles.caption}>
        Illustrative pipeline. Employer-specific schemas and paths are not published.
      </p>
    </div>
  )
}
