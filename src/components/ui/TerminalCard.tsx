import styles from './TerminalCard.module.css'

type TerminalCardProps = {
  title?: string
  children: React.ReactNode
  className?: string
  as?: 'article' | 'div' | 'section'
}

export function TerminalCard({
  title,
  children,
  className,
  as: Tag = 'div',
}: TerminalCardProps) {
  return (
    <Tag className={[styles.card, className].filter(Boolean).join(' ')}>
      {title ? (
        <div className={styles.titlebar}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.title}>{title}</span>
        </div>
      ) : null}
      <div className={styles.body}>{children}</div>
    </Tag>
  )
}
