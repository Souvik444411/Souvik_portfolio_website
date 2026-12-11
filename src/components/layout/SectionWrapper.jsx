import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Divider } from '@/components/ui/Divider'
import { MOTION_EASE, MOTION_VIEWPORT, SECTION_SPACING } from '@/data/theme'

export function SectionWrapper({
  id,
  children,
  spacing = 'md',
  className = '',
  containerClassName = '',
  withDivider = true,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id={id}
      className={`relative ${SECTION_SPACING[spacing] || SECTION_SPACING.md} ${className}`}
    >
      <Container className={containerClassName}>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
        >
          {children}
        </motion.div>
      </Container>
      {withDivider && <Divider className="mt-16 sm:mt-20 lg:mt-24 opacity-50" />}
    </section>
  )
}
