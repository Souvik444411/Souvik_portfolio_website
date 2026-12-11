import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Calendar, GraduationCap, School } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EDUCATION_DATA } from '@/data/education'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 80%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <SectionWrapper id="education">
      <SectionHeading
        eyebrow={EDUCATION_DATA.eyebrow}
        title={EDUCATION_DATA.title}
        description={EDUCATION_DATA.description}
      />

      <div ref={timelineRef} className="relative mt-12 pl-6 sm:pl-10">
        {/* Static Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-2.5 top-2 w-px bg-white/[0.08] sm:left-4"
        />
        {/* Animated Vertical Gradient Spine */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-2.5 top-2 w-px bg-gradient-to-b from-blue-400 via-violet-400 to-transparent shadow-[0_0_10px_rgba(59,130,246,0.55)] sm:left-4"
          />
        )}

        <div className="space-y-8">
          {EDUCATION_DATA.items.map((item, index) => {
            const Icon = item.isCurrent ? GraduationCap : School

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: MOTION_EASE,
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.375rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[2rem] ${
                    item.isCurrent
                      ? 'border-blue-400 bg-blue-500/30 shadow-[0_0_16px_rgba(59,130,246,0.85)]'
                      : 'border-white/25 bg-[#0b0c12]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.isCurrent ? 'bg-blue-300' : 'bg-zinc-400'
                    }`}
                  />
                </span>

                <Card interactive className="relative overflow-hidden">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          item.isCurrent
                            ? 'border-blue-400/30 bg-blue-500/15 text-blue-300'
                            : 'border-white/10 bg-white/[0.04] text-zinc-300'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                          {item.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-blue-200/90 sm:text-base">
                          {item.degree}
                        </p>
                        {item.specialization && (
                          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                            {item.specialization}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Date / Period Indicator */}
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <Badge tone={item.isCurrent ? 'electric' : 'neutral'}>
                        <Calendar className="h-3 w-3" />
                        <span>{item.period}</span>
                      </Badge>
                      {item.isCurrent && (
                        <Badge tone="violet">{item.status}</Badge>
                      )}
                    </div>
                  </div>

                  {/* Metrics Row */}
                  {item.metrics.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/[0.06] pt-4">
                      {item.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs"
                        >
                          <span className="text-zinc-400">{metric.label}:</span>
                          <span className="font-mono font-semibold text-white">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
