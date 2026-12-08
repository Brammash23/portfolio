import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'

type Common = {
  children: React.ReactNode
  variant?: Variant
  className?: string
}

type ButtonAsButton = Common &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    to?: undefined
    href?: undefined
  }

type ButtonAsLink = Common & {
  to: string
  href?: undefined
}

type ButtonAsAnchor = Common & {
  href: string
  to?: undefined
  download?: boolean | string
  target?: string
  rel?: string
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor

function cx(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(' ')
}

export function Button(props: ButtonProps) {
  const classes = cx(styles.button, styles[props.variant ?? 'primary'], props.className)

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {props.children}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        className={classes}
        download={props.download}
        target={props.target}
        rel={props.rel}
      >
        {props.children}
      </a>
    )
  }

  const buttonProps = props as ButtonAsButton
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      aria-label={buttonProps['aria-label']}
    >
      {buttonProps.children}
    </button>
  )
}
