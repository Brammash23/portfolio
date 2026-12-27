import { useEffect, useRef } from 'react'
import styles from './WarmAtmosphere.module.css'

/**
 * Warm paper texture, drifting color washes, geometric linework, and a
 * cursor-following amber spotlight. Decorative only.
 */
export function WarmAtmosphere() {
  const rafRef = useRef(0)
  const target = useRef({ x: 0.5, y: 0.24 })
  const current = useRef({ x: 0.5, y: 0.24 })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement

    const setVars = (x: number, y: number) => {
      root.style.setProperty('--fx-mx', String(x))
      root.style.setProperty('--fx-my', String(y))
      root.style.setProperty('--fx-x', `${(x * 100).toFixed(2)}%`)
      root.style.setProperty('--fx-y', `${(y * 100).toFixed(2)}%`)
    }

    setVars(0.5, 0.24)
    if (reduce) return

    const onMove = (event: PointerEvent) => {
      target.current = {
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      }
    }

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.06
      current.current.y += (target.current.y - current.current.y) * 0.06
      setVars(current.current.x, current.current.y)
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.wash} />
      <div className={styles.grain} />
      <div className={styles.grid} />
      <svg className={styles.rings} viewBox="0 0 800 800">
        <circle cx="180" cy="140" r="90" />
        <circle cx="180" cy="140" r="140" />
        <circle cx="640" cy="620" r="80" />
        <circle cx="640" cy="620" r="128" />
      </svg>
      <div className={styles.orb} data-orb="a" />
      <div className={styles.orb} data-orb="b" />
      <div className={styles.orb} data-orb="c" />
      <div className={styles.spotlight} />
      <div className={styles.vignette} />
    </div>
  )
}
