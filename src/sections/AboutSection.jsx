import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, Cpu, GraduationCap, Rocket } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ABOUT_DATA } from '@/data/about'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const HIGHLIGHT_ICONS = {
  GraduationCap,
  Rocket,
  Briefcase,
  Cpu,
}

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="about">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column — Editorial Heading & Highlights */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={ABOUT_DATA.eyebrow}
            title={ABOUT_DATA.title}
          />

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {ABOUT_DATA.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Cpu
              return (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: MOTION_EASE,
                  }}
                >
                  <Card interactive padding="sm" className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        {item.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-400">{item.detail}</p>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Right Column — Editorial Biography */}
        <div className="lg:col-span-7 lg:pt-2">
          <Card padding="lg" className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/8 blur-3xl"
            />

            <p className="border-l-2 border-blue-400/60 pl-4 font-display text-lg font-medium leading-relaxed text-white sm:text-xl">
              {ABOUT_DATA.lead}
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  )
}
