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
      <p className={styles.title}>Large export pipeline (~12 lakh records)</p>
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
        <li>Stream/query source rows for ~1.2 million records.</li>
        <li>Generate CSV, compress with gzip (~800 KB payload reported).</li>
        <li>Transfer via Amazon S3; desktop client pulls the artifact.</li>
        <li>
          Published timing is <strong>end-to-end</strong> (processing through transfer), ~6–10 min →
          ~7 s, self-reported—not a split processing-vs-transfer benchmark.
        </li>
      </ol>
      <p className={styles.caption}>
        Illustrative pipeline. Employer-specific schemas and paths are not published.
      </p>
    </div>
  )
}
