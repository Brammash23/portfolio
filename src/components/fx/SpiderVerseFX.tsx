import { useEffect, useRef } from 'react'
import styles from './SpiderVerseFX.module.css'

/**
 * Site-wide Spider-Verse atmosphere: cursor-reactive halftone spotlight,
 * chromatic streaks, and a soft comic burst. Decorative only.
 */
export function SpiderVerseFX() {
  const rootRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)
  const target = useRef({ x: 0.5, y: 0.3 })
  const current = useRef({ x: 0.5, y: 0.3 })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement

    const setVars = (x: number, y: number) => {
      root.style.setProperty('--sv-mx', String(x))
      root.style.setProperty('--sv-my', String(y))
      root.style.setProperty('--sv-x', `${(x * 100).toFixed(2)}%`)
      root.style.setProperty('--sv-y', `${(y * 100).toFixed(2)}%`)
    }

    setVars(0.5, 0.3)

    if (reduce) return

    const onMove = (e: PointerEvent) => {
      target.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      }
    }

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08
      current.current.y += (target.current.y - current.current.y) * 0.08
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
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <div className={styles.halftone} />
      <div className={styles.spotlight} />
      <div className={styles.streaks} />
      <div className={styles.burst} />
      <div className={styles.vignette} />
    </div>
  )
}
