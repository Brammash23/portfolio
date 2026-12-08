import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

type UseCountUpOptions = {
  from?: number
  to: number
  durationMs?: number
  decimals?: number
  enabled?: boolean
}

export function useCountUp({
  from = 0,
  to,
  durationMs = 900,
  decimals = 0,
  enabled = true,
}: UseCountUpOptions): number {
  const reducedMotion = usePrefersReducedMotion()
  const [value, setValue] = useState(reducedMotion || !enabled ? to : from)

  useEffect(() => {
    if (!enabled || reducedMotion) {
      setValue(to)
      return
    }

    let frame = 0
    const start = performance.now()
    setValue(from)

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = from + (to - from) * eased
      setValue(Number(next.toFixed(decimals)))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [decimals, durationMs, enabled, from, reducedMotion, to])

  return value
}
