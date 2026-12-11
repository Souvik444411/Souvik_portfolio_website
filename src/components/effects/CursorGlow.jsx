import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.5 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (prefersReducedMotion) return
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) return

    const frameId = window.requestAnimationFrame(() => setEnabled(true))

    const handlePointerMove = (event) => {
      mouseX.set(event.clientX - 200)
      mouseY.set(event.clientY - 200)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [mouseX, mouseY, prefersReducedMotion])

  if (!enabled || prefersReducedMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[400px] w-[400px] rounded-full bg-radial from-blue-500/[0.07] via-violet-500/[0.03] to-transparent blur-2xl"
    />
  )
}
