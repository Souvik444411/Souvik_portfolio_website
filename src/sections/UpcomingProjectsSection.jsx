import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ChevronDown,
  FileSpreadsheet,
  Gamepad2,
  Globe,
  ShieldAlert,
} from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'
import { UPCOMING_PROJECTS_DATA } from '@/data/upcomingProjects'

const ITEM_ICONS = {
  ShieldAlert,
  Gamepad2,
  FileSpreadsheet,
  Globe,
}

function ExpandableProjectCard({ item, isExpanded, onToggle, prefersReducedMotion }) {
  const Icon = ITEM_ICONS[item.icon] || Globe
  const isDev = item.stage === 'In Development'

  return (
    <Card
      interactive
      padding="md"
      className={`transition-colors duration-200 ${
        isDev ? 'border-blue-400/25' : ''
      } ${isExpanded ? 'border-blue-400/40' : ''}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="flex w-full cursor-pointer items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              isDev
                ? 'border-blue-400/30 bg-blue-500/15 text-blue-300'
                : 'border-violet-400/25 bg-violet-500/10 text-violet-300'
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h4 className="font-display text-lg font-semibold tracking-tight text-white">
                {item.title}
              </h4>
              <Badge tone={item.stageTone}>{item.stage}</Badge>
            </div>
            <p className="mt-1 text-xs font-medium text-zinc-400">
              {item.subtitle}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {item.summary}
            </p>
          </div>
        </div>

        <span
          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-transform duration-200 ${
            isExpanded ? 'rotate-180 border-blue-400/35 text-white' : ''
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-white/[0.07] pt-4">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                    Planned Scope &amp; Features
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {item.plannedFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-zinc-300"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
                  <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Target Form
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-200">
                    {item.targetPlatform}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

export function UpcomingProjectsSection() {
  const [expandedId, setExpandedId] = useState('suraksha')
  const prefersReducedMotion = useReducedMotion()

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <SectionWrapper id="projects-roadmap">
      <SectionHeading
        eyebrow={UPCOMING_PROJECTS_DATA.eyebrow}
        title={UPCOMING_PROJECTS_DATA.title}
        description={UPCOMING_PROJECTS_DATA.description}
      />

      <div className="mt-12 space-y-10">
        {/* Group 1: Active Development */}
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]" />
            <h3 className="font-mono text-xs font-medium tracking-widest text-blue-300 uppercase">
              In Development
            </h3>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="space-y-4"
          >
            {UPCOMING_PROJECTS_DATA.inDevelopment.map((item) => (
              <ExpandableProjectCard
                key={item.id}
                item={item}
                isExpanded={expandedId === item.id}
                onToggle={() => toggleItem(item.id)}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </motion.div>
        </div>

        {/* Group 2: Planned Concepts & Initiatives */}
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-violet-400/80" />
            <h3 className="font-mono text-xs font-medium tracking-widest text-violet-300 uppercase">
              Planned Concepts &amp; Initiatives
            </h3>
          </div>

          <div className="space-y-4">
            {UPCOMING_PROJECTS_DATA.concepts.map((item, index) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.42,
                  delay: index * 0.05,
                  ease: MOTION_EASE,
                }}
              >
                <ExpandableProjectCard
                  item={item}
                  isExpanded={expandedId === item.id}
                  onToggle={() => toggleItem(item.id)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
