import styles from './diagram.module.css'

export function LanHubDiagram() {
  return (
    <div className={styles.diagram}>
      <p className={styles.title}>LAN hub-and-client inventory topology</p>
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>
            Hub <span className={styles.badgeGood}>consistency authority</span>
          </p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>ASP.NET Core Minimal APIs</span>
            <span className={styles.node}>EF Core inventory</span>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Clients on LAN</p>
          <div className={styles.nodeRow}>
            <span className={styles.node}>POS client</span>
            <span className={styles.node}>POS client</span>
            <span className={styles.node}>…</span>
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 720 150"
        role="img"
        aria-label="Central hub with multiple LAN clients syncing inventory"
      >
        <rect x="270" y="16" width="180" height="48" rx="10" fill="#151d2e" stroke="#22d3ee" />
        <text x="360" y="38" textAnchor="middle" fill="#22d3ee" fontSize="13" fontFamily="monospace">
          Inventory hub
        </text>
        <text x="360" y="54" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
          Minimal APIs + EF Core
        </text>

        <line x1="360" y1="64" x2="140" y2="110" stroke="#334155" strokeWidth="2" />
        <line x1="360" y1="64" x2="360" y2="110" stroke="#334155" strokeWidth="2" />
        <line x1="360" y1="64" x2="580" y2="110" stroke="#334155" strokeWidth="2" />

        <rect x="70" y="110" width="140" height="30" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="140" y="130" textAnchor="middle" fill="#e8eef7" fontSize="12" fontFamily="monospace">
          Client A
        </text>
        <rect x="290" y="110" width="140" height="30" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="360" y="130" textAnchor="middle" fill="#e8eef7" fontSize="12" fontFamily="monospace">
          Client B
        </text>
        <rect x="510" y="110" width="140" height="30" rx="8" fill="#151d2e" stroke="#334155" />
        <text x="580" y="130" textAnchor="middle" fill="#e8eef7" fontSize="12" fontFamily="monospace">
          Client C
        </text>
      </svg>

      <ol className={styles.fallback}>
        <li>Hub exposes ASP.NET Core Minimal API endpoints on the local network.</li>
        <li>Clients sync inventory against the hub; the hub remains the consistency authority.</li>
        <li>
          Professional implementation work described qualitatively—no invented .NET metrics.
        </li>
        <li>
          Do not assume Laravel outbox/lock/fingerprint designs are present here unless separately
          implemented.
        </li>
      </ol>
      <p className={styles.caption}>
        Topology sketch only. Employer-specific endpoints and schemas are not published.
      </p>
    </div>
  )
}
