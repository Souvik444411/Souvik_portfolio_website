import { motion, useReducedMotion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-blue-600 to-blue-500 text-white border border-blue-400/40 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)] hover:from-blue-500 hover:to-blue-400 hover:shadow-[0_0_28px_-4px_rgba(59,130,246,0.7)]',
  secondary:
    'glass-panel text-slate-100 hover:border-blue-400/35 hover:text-white',
  outline:
    'bg-transparent text-slate-200 border border-white/15 hover:border-white/30 hover:bg-white/[0.04] hover:text-white',
  ghost:
    'bg-transparent text-slate-300 border border-transparent hover:bg-white/[0.05] hover:text-white',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ')

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.985 },
        transition: { duration: 0.16 },
      }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  )
}
