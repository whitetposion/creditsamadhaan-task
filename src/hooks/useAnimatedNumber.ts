import { useEffect, useRef, useState } from 'react'

const DURATION = 300

// Moves the returned number towards `target` whenever `target` changes.
export function useAnimatedNumber(target: number) {
  const [displayed, setDisplayed] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startTime = performance.now()

    function tick(now: number) {
      const elapsed = Math.max(now - startTime, 0)
      const progress = reduceMotion ? 1 : Math.min(elapsed / DURATION, 1)
      const eased = 1 - (1 - progress) ** 3 // fast start, soft stop

      current.current = from + (target - from) * eased
      setDisplayed(current.current)

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    let frame = requestAnimationFrame(tick)
    // If the target changes mid-way, stop this run. The next one starts from here.
    return () => cancelAnimationFrame(frame)
  }, [target])

  return displayed
}
