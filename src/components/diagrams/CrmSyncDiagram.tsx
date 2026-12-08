import styles from './diagram.module.css'

export function CrmSyncDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>CRM sync lookup pattern</p>
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            Before <span className={styles.badgeBad}>chatty lookups</span>
          </p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>mobile sync</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>id=1</span>
            <span className={styles.node}>id=2</span>
            <span className={styles.node}>id=…</span>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            After <span className={styles.badgeGood}>batch + cache</span>
          </p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>mobile sync</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>WHERE id IN (…)</span>
            <span className={styles.arrow}>+</span>
            <span className={styles.node}>request cache</span>
          </div>
        </div>
      </div>
      <svg viewBox="0 0 640 100" role="img" aria-label="Per id lookups replaced by batch fetch and cache">
        <rect x="24" y="30" width="100" height="40" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="74" y="55" textAnchor="middle" fill="#e8eef7" fontSize="12" fontFamily="monospace">
          client
        </text>
        <path d="M130 50 H190" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowBad)" />
        <circle cx="220" cy="30" r="10" fill="#0a0e14" stroke="#f59e0b" />
        <circle cx="250" cy="50" r="10" fill="#0a0e14" stroke="#f59e0b" />
        <circle cx="220" cy="70" r="10" fill="#0a0e14" stroke="#f59e0b" />
        <text x="320" y="55" fill="#64748b" fontSize="18">
          →
        </text>
        <rect x="360" y="30" width="120" height="40" rx="8" fill="#151d2e" stroke="#34d399" />
        <text x="420" y="55" textAnchor="middle" fill="#34d399" fontSize="12" fontFamily="monospace">
          batch query
        </text>
        <path d="M490 50 H540" stroke="#22d3ee" strokeWidth="2" />
        <rect x="545" y="30" width="70" height="40" rx="8" fill="#151d2e" stroke="#22d3ee" />
        <text x="580" y="55" textAnchor="middle" fill="#22d3ee" fontSize="12" fontFamily="monospace">
          cache
        </text>
        <defs>
          <marker id="arrowBad" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#f59e0b" />
          </marker>
        </defs>
      </svg>
      <ol className={styles.fallback}>
        <li>Before: sync/init paths issued per-row related lookups (N+1 style).</li>
        <li>After: batch IN/JOIN fetches, query restructuring, and request-level caching where safe.</li>
        <li>Scope: ~10 client companies / ~150 users (self-reported timings).</li>
      </ol>
      <p className={styles.caption}>
        Caching must respect tenant/user boundaries. Measured results are self-reported.
      </p>
    </div>
  )
}
