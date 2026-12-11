import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Building2, Droplets, Gamepad2, ShoppingBag } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'
import { VENTURES_DATA } from '@/data/ventures'

const VENTURE_ICONS = {
  Building2,
  ShoppingBag,
  Droplets,
  Gamepad2,
}

const ACCENT_STYLES = {
  blue: {
    glow: 'from-blue-500/15 via-transparent to-transparent',
    iconBox: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
    roleText: 'text-blue-300',
  },
  emerald: {
    glow: 'from-emerald-500/12 via-transparent to-transparent',
    iconBox: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    roleText: 'text-emerald-300',
  },
  cyan: {
    glow: 'from-sky-500/15 via-transparent to-transparent',
    iconBox: 'border-sky-400/30 bg-sky-500/15 text-sky-300',
    roleText: 'text-sky-300',
  },
  violet: {
    glow: 'from-violet-500/15 via-transparent to-transparent',
    iconBox: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    roleText: 'text-violet-300',
  },
}

export function VenturesSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="ventures">
      <SectionHeading
        eyebrow={VENTURES_DATA.eyebrow}
        title={VENTURES_DATA.title}
        description={VENTURES_DATA.description}
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {VENTURES_DATA.ventures.map((venture, index) => {
          const Icon = VENTURE_ICONS[venture.icon] || Building2
          const accent = ACCENT_STYLES[venture.accent] || ACCENT_STYLES.blue

          return (
            <motion.div
              key={venture.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: MOTION_EASE,
              }}
            >
              <Card
                interactive
                padding="lg"
                className="group relative flex h-full flex-col justify-between overflow-hidden"
              >
                {/* Venture-specific Subtle Ambient Top Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${accent.glow} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                          {venture.name}
                        </h3>
                        <p className={`mt-0.5 text-xs font-medium sm:text-sm ${accent.roleText}`}>
                          {venture.role}
                        </p>
                      </div>
                    </div>

                    <Badge tone={venture.statusTone}>{venture.status}</Badge>
                  </div>

                  <p className="mt-5 text-sm font-medium text-zinc-200">
                    {venture.focus}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {venture.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] font-medium text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {venture.website && (
                    <a
                      href={venture.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
