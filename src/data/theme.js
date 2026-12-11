/**
 * Centralized Design System & Motion Presets
 * Inspired by AscelStack's structured executive tech identity:
 * Deep black/charcoal surfaces, electric blue, subtle violet, and crisp white accents.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1]

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
}

export const FADE_UP = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: MOTION_VIEWPORT,
  transition: { duration: 0.48, ease: MOTION_EASE },
}

export const STAGGER_CONTAINER = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.06,
    },
  },
  viewport: MOTION_VIEWPORT,
}

export const STAGGER_ITEM = {
  initial: { opacity: 0, y: 14 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: MOTION_EASE },
  },
}

export const SECTION_SPACING = {
  sm: 'py-14 sm:py-16',
  md: 'py-16 sm:py-22 lg:py-26',
  lg: 'py-20 sm:py-28 lg:py-32',
}
