import styles from './diagram.module.css'

export function N1QueryDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>Before / after query shape</p>
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            Before <span className={styles.badgeBad}>N+1 + PHP loops</span>
          </p>
          <ul className={styles.queryList} aria-label="Before query pattern">
            <li>SELECT * FROM parties</li>
            <li>SELECT … WHERE party_id = 1</li>
            <li>SELECT … WHERE party_id = 2</li>
            <li>… × ~1,000</li>
            <li>PHP concatenation loops</li>
          </ul>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            After <span className={styles.badgeGood}>JOIN + DB-side work</span>
          </p>
          <ul className={styles.queryList} aria-label="After query pattern">
            <li>SELECT parties ⋈ related</li>
            <li>string_agg / DB concatenation</li>
            <li>Single shaped result set</li>
            <li>App maps rows → response</li>
          </ul>
        </div>
      </div>
      <svg viewBox="0 0 640 90" role="img" aria-label="N plus 1 queries collapse into one join query">
        <rect x="20" y="28" width="110" height="34" rx="6" fill="#151d2e" stroke="#334155" />
        <text x="75" y="50" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          parties
        </text>
        <text x="160" y="50" fill="#f59e0b" fontSize="16">
          × N
        </text>
        <rect x="190" y="18" width="70" height="24" rx="4" fill="#0a0e14" stroke="#f59e0b" />
        <rect x="190" y="48" width="70" height="24" rx="4" fill="#0a0e14" stroke="#f59e0b" />
        <text x="300" y="50" fill="#64748b" fontSize="18">
          →
        </text>
        <rect x="330" y="28" width="160" height="34" rx="6" fill="#151d2e" stroke="#34d399" />
        <text x="410" y="50" textAnchor="middle" fill="#34d399" fontSize="12" fontFamily="monospace">
          JOIN + aggregate
        </text>
        <text x="520" y="50" fill="#64748b" fontSize="18">
          →
        </text>
        <rect x="545" y="28" width="75" height="34" rx="6" fill="#151d2e" stroke="#22d3ee" />
        <text x="582" y="50" textAnchor="middle" fill="#22d3ee" fontSize="12" fontFamily="monospace">
          API
        </text>
      </svg>
      <ol className={styles.fallback}>
        <li>Before: one query for the parent list, then per-row related queries and PHP-side concatenation.</li>
        <li>After: JOINs assemble related data; concatenation moves into SQL; one shaped round-trip.</li>
        <li>Illustrative only — no employer table names.</li>
      </ol>
      <p className={styles.caption}>
        Measured on Abacux production/staging data, as reported by the author.
      </p>
    </div>
  )
}
