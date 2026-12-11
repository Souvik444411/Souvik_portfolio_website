import { motion, useReducedMotion } from 'framer-motion'
import { Cpu, Layers, Sparkles, User } from 'lucide-react'
import { PROFILE } from '@/data/profile'
import { MOTION_EASE } from '@/data/theme'

const ORBIT_NODES = [
  {
    label: 'AI & Systems',
    icon: Cpu,
    position: 'top-3 left-1 sm:top-6 sm:left-4',
    delay: 0.25,
    floatY: [-4, 4, -4],
  },
  {
    label: 'Ventures & Strategy',
    icon: Layers,
    position: 'bottom-4 left-1 sm:bottom-8 sm:left-2',
    delay: 0.35,
    floatY: [4, -4, 4],
  },
  {
    label: 'Web3 & Products',
    icon: Sparkles,
    position: 'top-1/2 right-1 -translate-y-1/2 sm:right-0',
    delay: 0.45,
    floatY: [-3, 5, -3],
  },
]

export function TechOrbVisual() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: MOTION_EASE }}
      className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[420px] lg:max-w-[450px]"
    >
      {/* Ambient Electric Blue & Violet Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/20 via-sky-500/10 to-violet-600/20 blur-3xl"
      />

      {/* Outer Dashed Orbital Ring */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-3 rounded-full border border-dashed border-blue-400/20"
      />

      {/* Middle Precision Ring */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-10 rounded-full border border-white/[0.08]"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
      </motion.div>

      {/* Inner Subtle Gradient Ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[4.25rem] rounded-full border border-violet-400/15 bg-gradient-to-b from-white/[0.03] to-transparent"
      />

      {/* Center Profile Portrait Placeholder Medallion */}
      <div className="glass-panel relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-white/15 p-5 text-center shadow-[0_0_50px_-12px_rgba(59,130,246,0.35)] sm:h-52 sm:w-52">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200 sm:h-20 sm:w-20">
          <User className="h-7 w-7 opacity-85 sm:h-8 sm:w-8" />
        </div>
        <span className="mt-3 font-display text-sm font-semibold tracking-tight text-white">
          {PROFILE.initials} · Portrait
        </span>
        <span className="mt-0.5 font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
          Photo Placeholder
        </span>
      </div>

      {/* Floating Tech Pillar Nodes */}
      {ORBIT_NODES.map((node) => {
        const Icon = node.icon
        return (
          <motion.div
            key={node.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: node.floatY }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.3 }
                : {
                    opacity: { duration: 0.45, delay: node.delay, ease: MOTION_EASE },
                    y: {
                      duration: 5.5,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: node.delay,
                    },
                  }
            }
            className={`glass-panel absolute z-20 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-slate-200 shadow-lg ${node.position}`}
          >
            <Icon className="h-3.5 w-3.5 text-blue-400" />
            <span className="whitespace-nowrap">{node.label}</span>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
