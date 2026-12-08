import styles from './diagram.module.css'

export function InventoryLockDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>Inventory lock sequence</p>
      <ol className={styles.flow} aria-label="Lock sequence">
        {[
          'BEGIN',
          'SELECT … FOR UPDATE',
          'Compute quantity',
          'UPDATE stock',
          'COMMIT',
        ].map((step, index) => (
          <li key={step} className={styles.flowItem}>
            <span className={styles.step}>{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <svg
        viewBox="0 0 720 130"
        role="img"
        aria-label="Two concurrent transactions serialized by row lock"
      >
        <text x="20" y="24" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          Tx A
        </text>
        <text x="20" y="84" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          Tx B
        </text>
        <rect x="70" y="8" width="160" height="28" rx="6" fill="#151d2e" stroke="#22d3ee" />
        <text x="150" y="26" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="monospace">
          lock row
        </text>
        <rect x="250" y="8" width="160" height="28" rx="6" fill="#151d2e" stroke="#34d399" />
        <text x="330" y="26" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
          update + commit
        </text>
        <rect x="70" y="68" width="160" height="28" rx="6" fill="#151d2e" stroke="#f59e0b" />
        <text x="150" y="86" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="monospace">
          waits for lock
        </text>
        <rect x="250" y="68" width="160" height="28" rx="6" fill="#151d2e" stroke="#22d3ee" />
        <text x="330" y="86" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="monospace">
          lock → update
        </text>
        <text x="430" y="50" fill="#64748b" fontSize="12" fontFamily="monospace">
          lost updates prevented on the locked row
        </text>
        <text x="430" y="110" fill="#64748b" fontSize="11" fontFamily="monospace">
          does not replace idempotency or sync cursors
        </text>
      </svg>

      <ol className={styles.fallback}>
        <li>Critical inventory/accounting paths run inside a database transaction.</li>
        <li>Product-level / row-level locks serialize contested quantity updates.</li>
        <li>
          Protects against lost updates on the locked rows—not against duplicate HTTP retries or
          sync redelivery.
        </li>
        <li>Laravel/PostgreSQL-era technique; not attributed to the .NET LAN system by default.</li>
      </ol>
      <p className={styles.caption}>Illustrative sequence. No proprietary table names.</p>
    </div>
  )
}
