import styles from './diagram.module.css'

export function IdempotencyDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>Request fingerprint / hash-key flow</p>
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            First attempt <span className={styles.badgeGood}>process once</span>
          </p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>client request</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>fingerprint / hash</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>execute + store</span>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            Retry <span className={styles.badgeBad}>duplicate detected</span>
          </p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>same logical request</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>same fingerprint</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.node}>short-circuit</span>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 720 110"
        role="img"
        aria-label="Fingerprint based idempotency for duplicate requests"
      >
        <rect x="20" y="35" width="110" height="40" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="75" y="60" textAnchor="middle" fill="#e8eef7" fontSize="12" fontFamily="monospace">
          request
        </text>
        <text x="145" y="60" fill="#64748b" fontSize="16">
          →
        </text>
        <rect x="170" y="35" width="140" height="40" rx="8" fill="#151d2e" stroke="#22d3ee" />
        <text x="240" y="60" textAnchor="middle" fill="#22d3ee" fontSize="12" fontFamily="monospace">
          fingerprint
        </text>
        <text x="325" y="60" fill="#64748b" fontSize="16">
          →
        </text>
        <rect x="350" y="18" width="150" height="34" rx="8" fill="#151d2e" stroke="#34d399" />
        <text x="425" y="40" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
          new → process
        </text>
        <rect x="350" y="58" width="150" height="34" rx="8" fill="#151d2e" stroke="#f59e0b" />
        <text x="425" y="80" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="monospace">
          seen → reject/reuse
        </text>
        <text x="520" y="60" fill="#64748b" fontSize="16">
          ≠
        </text>
        <rect x="550" y="35" width="150" height="40" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="625" y="60" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
          sync cursors
        </text>
      </svg>

      <ol className={styles.fallback}>
        <li>
          Client and server cooperate on request fingerprints / hash keys so identical logical
          retries are not processed twice.
        </li>
        <li>
          This solves <strong>duplicate requests</strong>. Sync cursors solve{' '}
          <strong>change-feed progress</strong>—different problems.
        </li>
        <li>Illustrative only; proprietary fingerprint schemas are not published.</li>
      </ol>
      <p className={styles.caption}>
        Laravel-era technique. Not automatically attributed to the ASP.NET Core LAN hub unless
        implemented there separately.
      </p>
    </div>
  )
}
