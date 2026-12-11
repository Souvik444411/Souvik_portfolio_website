import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Award, Calendar, Mic, Palette } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { LEADERSHIP_DATA } from '@/data/leadership'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const ORG_ICONS = {
  Award,
  Mic,
  Palette,
}

export function LeadershipSection() {
  const [activeTermId, setActiveTermId] = useState('tm-pres')
  const prefersReducedMotion = useReducedMotion()

  const [toastmasters, ...otherOrgs] = LEADERSHIP_DATA.organizations

  return (
    <SectionWrapper id="leadership">
      <SectionHeading
        eyebrow={LEADERSHIP_DATA.eyebrow}
        title={LEADERSHIP_DATA.title}
        description={LEADERSHIP_DATA.description}
      />

      <div className="mt-12 space-y-6">
        {/* Toastmasters Featured Card with Interactive Term Timeline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
        >
          <Card interactive padding="lg" className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/12 blur-3xl"
            />

            <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {toastmasters.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {toastmasters.summary}
                  </p>
                </div>
              </div>

              <Badge tone={toastmasters.badgeTone}>{toastmasters.badge}</Badge>
            </div>

            {/* Interactive Executive Role Timeline */}
            <div className="relative z-10 mt-8">
              <p className="mb-4 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                Executive Leadership Timeline
              </p>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {toastmasters.terms.map((term) => {
                  const isActive = activeTermId === term.id
                  return (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => setActiveTermId(term.id)}
                      onMouseEnter={() => setActiveTermId(term.id)}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-blue-400/40 bg-blue-500/10 shadow-[0_0_24px_-10px_rgba(59,130,246,0.45)]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-300">
                          <Calendar className="h-3 w-3" />
                          <span>{term.period}</span>
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive
                              ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]'
                              : 'bg-zinc-600'
                          }`}
                        />
                      </div>
                      <h4 className="mt-2.5 font-display text-base font-semibold text-white">
                        {term.role}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {term.detail}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* The Speech Society & ACM Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherOrgs.map((org, index) => {
            const Icon = ORG_ICONS[org.icon] || Mic
            const isViolet = org.badgeTone === 'violet'

            return (
              <motion.div
                key={org.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: MOTION_EASE,
                }}
              >
                <Card interactive padding="lg" className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          isViolet
                            ? 'border-violet-400/30 bg-violet-500/15 text-violet-300'
                            : 'border-blue-400/30 bg-blue-500/15 text-blue-300'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge tone={org.badgeTone}>{org.badge}</Badge>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                      {org.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {org.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-2">
                      {org.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300"
                        >
                          {area}
                        </span>
                      ))}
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
