import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  Award,
  BookOpen,
  Calendar,
  Code2,
  Compass,
  Layers,
  Mic,
  Palette,
  Rocket,
  Trophy,
} from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { JOURNEY_DATA } from '@/data/journey'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const MILESTONE_ICONS = {
  BookOpen,
  Compass,
  Code2,
  Trophy,
  Mic,
  Palette,
  Award,
  Layers,
  Rocket,
}

export function JourneySection() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeId, setActiveId] = useState('cofounding-ascelstack')
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 80%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  const filteredMilestones =
    selectedCategory === 'All'
      ? JOURNEY_DATA.milestones
      : JOURNEY_DATA.milestones.filter((m) => m.category === selectedCategory)

  return (
    <SectionWrapper id="journey">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow={JOURNEY_DATA.eyebrow}
          title={JOURNEY_DATA.title}
          description={JOURNEY_DATA.description}
        />

        {/* Interactive Category Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1 self-start lg:self-auto"
          role="tablist"
          aria-label="Filter journey milestones"
        >
          {JOURNEY_DATA.categories.map((category) => {
            const isSelected = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-500/20 text-white border border-blue-400/35 shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]'
                    : 'text-zinc-400 hover:text-zinc-100 border border-transparent'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Timeline */}
      <div ref={timelineRef} className="relative mt-12 pl-7 sm:pl-11">
        {/* Static Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-3 top-2 w-px bg-white/[0.08] sm:left-4.5"
        />

        {/* Animated Connecting Line */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-3 top-2 w-px bg-gradient-to-b from-blue-400 via-violet-400 to-cyan-400 shadow-[0_0_10px_rgba(59,130,246,0.6)] sm:left-4.5"
          />
        )}

        <div className="space-y-5">
          {filteredMilestones.map((item, index) => {
            const Icon = MILESTONE_ICONS[item.icon] || Compass
            const isActive = activeId === item.id || item.highlight

            return (
              <motion.div
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: MOTION_EASE,
                }}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className="relative cursor-pointer"
              >
                {/* Connecting Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.5rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[2.125rem] ${
                    isActive
                      ? 'border-blue-400 bg-blue-500/30 shadow-[0_0_16px_rgba(59,130,246,0.9)] scale-110'
                      : 'border-white/25 bg-[#0b0c12]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-white' : 'bg-zinc-500'
                    }`}
                  />
                </span>

                <Card
                  interactive
                  padding="sm"
                  className={`transition-all duration-200 ${
                    activeId === item.id
                      ? 'border-blue-400/35 shadow-[0_0_28px_-10px_rgba(59,130,246,0.35)]'
                      : ''
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-blue-400/35 bg-blue-500/15 text-blue-300'
                            : 'border-white/10 bg-white/[0.04] text-zinc-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                      {item.date && (
                        <Badge tone="electric">
                          <Calendar className="h-3 w-3" />
                          <span>{item.date}</span>
                        </Badge>
                      )}
                      <Badge tone="violet">{item.category}</Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
