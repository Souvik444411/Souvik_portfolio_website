import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export function AnimatedCounter({ target, suffix = '', duration = 1.2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReducedMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [duration, isInView, prefersReducedMotion, target])

  const shownValue = prefersReducedMotion ? target : displayValue

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  )
}
