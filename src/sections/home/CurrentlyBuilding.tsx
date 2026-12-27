import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { TerminalCard } from '@/components/ui/TerminalCard'
import { profile } from '@/lib/data'
import styles from './CurrentlyBuilding.module.css'

export function CurrentlyBuilding() {
  const item = profile.currentlyBuilding

  return (
    <section className="section" aria-labelledby="building-heading">
      <h2 id="building-heading" className="section-title">
        Currently building
      </h2>
      <p className="section-lead">
        Current AbacuX POS work in C#, ASP.NET Core, Entity Framework Core, SignalR, and SQLite.
      </p>

      <TerminalCard title="dotnet · pos · lan-hub · signalr">
        <div className={styles.row}>
          <Badge tone="success">In production</Badge>
          <Badge tone="accent">C# / .NET 10</Badge>
        </div>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.body}>{item.description}</p>
        <ul className={styles.stack}>
          {item.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <Link to="/experience" className={styles.link}>
          View professional experience →
        </Link>
      </TerminalCard>
    </section>
  )
}
