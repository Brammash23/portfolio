import styles from './Badge.module.css'

type Tone = 'accent' | 'neutral' | 'success' | 'warning'

type BadgeProps = {
  children: React.ReactNode
  tone?: Tone
  className?: string
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span className={[styles.badge, styles[tone], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}
