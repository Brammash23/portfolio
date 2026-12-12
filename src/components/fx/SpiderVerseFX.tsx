import { useEffect, useRef } from 'react'
import styles from './SpiderVerseFX.module.css'

/**
 * Gwen / Spider-Verse atmosphere: watercolor washes, webs that track the
 * cursor, floating inverted skyline, and comic print noise. Decorative only.
 */
export function SpiderVerseFX() {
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
      current.current.x += (target.current.x - current.current.x) * 0.07
      current.current.y += (target.current.y - current.current.y) * 0.07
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
      <div className={styles.watercolor} />
      <div className={styles.halftone} />
      <div className={styles.webCorner} data-corner="tl" />
      <div className={styles.webCorner} data-corner="br" />
      <svg className={styles.webCursor} viewBox="0 0 200 200">
        <g className={styles.webSpokes}>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2
            const x = 100 + Math.cos(a) * 95
            const y = 100 + Math.sin(a) * 95
            return (
              <line key={i} x1="100" y1="100" x2={x} y2={y} />
            )
          })}
        </g>
        {[28, 48, 68, 88].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} className={styles.webRing} />
        ))}
      </svg>
      <div className={styles.spotlight} />
      <div className={styles.invertedCity} />
      <div className={styles.streaks} />
      <div className={styles.vignette} />
    </div>
  )
}
