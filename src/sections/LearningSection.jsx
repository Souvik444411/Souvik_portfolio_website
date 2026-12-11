import { motion, useReducedMotion } from 'framer-motion'
import { Award, BookOpenCheck, Code2, Trophy } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { LEARNING_DATA } from '@/data/learning'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const ACHIEVEMENT_ICONS = {
  Code2,
  Trophy,
  Award,
}

export function LearningSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="learning">
      <SectionHeading
        eyebrow={LEARNING_DATA.eyebrow}
        title={LEARNING_DATA.title}
        description={LEARNING_DATA.description}
      />

      {/* Large Animated Number Counters */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {LEARNING_DATA.counters.map((counter, index) => {
          const isViolet = counter.accent === 'violet'
          return (
            <motion.div
              key={counter.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: MOTION_EASE,
              }}
            >
              <Card interactive className="relative overflow-hidden text-center">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${
                    isViolet ? 'from-violet-500/15' : 'from-blue-500/15'
                  } to-transparent`}
                />
                <p
                  className={`relative z-10 font-display text-4xl font-bold tracking-tight sm:text-5xl ${
                    isViolet ? 'text-violet-300' : 'text-gradient-electric'
                  }`}
                >
                  <AnimatedCounter
                    target={counter.target}
                    suffix={counter.suffix}
                  />
                </p>
                <p className="relative z-10 mt-2 text-xs font-medium tracking-wide text-zinc-400 uppercase">
                  {counter.label}
                </p>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Achievement Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {LEARNING_DATA.achievements.map((item, index) => {
          const Icon = ACHIEVEMENT_ICONS[item.icon] || Trophy
          return (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: MOTION_EASE,
              }}
            >
              <Card interactive className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge tone="neutral">{item.tag}</Badge>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Continuous Learning Showcase */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.45, delay: 0.1, ease: MOTION_EASE }}
        className="mt-8"
      >
        <Card interactive padding="lg" className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl"
          />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {LEARNING_DATA.learning.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {LEARNING_DATA.learning.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {LEARNING_DATA.learning.platforms.map((platform) => (
                  <Badge key={platform} tone="electric">
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-3 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                Focus Areas Explored
              </p>
              <div className="flex flex-wrap gap-2">
                {LEARNING_DATA.learning.areas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/35 hover:bg-violet-500/10 hover:text-white"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </SectionWrapper>
  )
}
