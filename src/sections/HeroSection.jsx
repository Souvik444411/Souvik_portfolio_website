import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { TechOrbVisual } from '@/components/hero/TechOrbVisual'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Divider } from '@/components/ui/Divider'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { PROFILE } from '@/data/profile'
import { MOTION_EASE } from '@/data/theme'

export function HeroSection() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28])

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: MOTION_EASE },
        }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Architectural Grid & Soft Animated Ambient Lighting */}
      <div
        aria-hidden="true"
        className="grid-architectural pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: orbParallaxY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.65, 0.95, 0.65], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: orbParallaxY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.55, 0.85, 0.55], scale: [1.04, 0.98, 1.04] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-1/6 top-12 -z-10 h-96 w-96 rounded-full bg-violet-500/12 blur-[130px]"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Identity, Headline & CTAs */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-2.5">
              <Badge tone="electric">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
                </span>
                <MapPin className="h-3.5 w-3.5" />
                <span>{PROFILE.location}</span>
              </Badge>
              <Badge tone="violet">Open to Collaborations</Badge>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="text-gradient-tech mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-zinc-300 sm:text-base"
            >
              {PROFILE.positioning.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2.5">
                  <span className={index === 0 ? 'text-gradient-electric font-semibold' : ''}>
                    {role}
                  </span>
                  {index < PROFILE.positioning.length - 1 && (
                    <span className="text-zinc-600" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.p>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl"
            >
              {PROFILE.headlineTagline}
            </motion.p>

            <motion.p
              {...fadeUp(0.24)}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base"
            >
              {PROFILE.shortIntro}
            </motion.p>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button href="#projects" variant="primary" size="lg" className="group">
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                <Mail className="h-4 w-4" />
                <span>Let&apos;s Connect</span>
              </Button>
            </motion.div>

            <motion.div {...fadeUp(0.36)} className="mt-7">
              <SocialLinks />
            </motion.div>
          </div>

          {/* Right Column — Orbital Tech Visual with Subtle Scroll Parallax */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: visualParallaxY }}
            className="lg:col-span-5"
          >
            <TechOrbVisual />
          </motion.div>
        </div>
      </Container>

      <Divider className="mt-16 sm:mt-24 opacity-60" />
    </section>
  )
}
