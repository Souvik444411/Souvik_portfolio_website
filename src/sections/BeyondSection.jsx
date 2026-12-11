import { motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  Languages,
  Mic,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BEYOND_DATA } from '@/data/beyond'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const INTEREST_ICONS = {
  Briefcase,
  Mic,
  Users,
  TrendingUp,
  Cpu,
  BookOpen,
  Compass,
  Sparkles,
}

export function BeyondSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper id="beyond">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Editorial Perspective & Languages */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <SectionHeading
              eyebrow={BEYOND_DATA.eyebrow}
              title={BEYOND_DATA.title}
              description={BEYOND_DATA.description}
            />

            <p className="mt-6 border-l-2 border-violet-400/50 pl-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {BEYOND_DATA.editorialNote}
            </p>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
          >
            <Card interactive padding="md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <Languages className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    Languages Spoken
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Multilingual communication across communities
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {BEYOND_DATA.languages.map((lang) => (
                  <Badge key={lang} tone="electric">
                    {lang}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right Column — 8 Interests Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {BEYOND_DATA.interests.map((interest, index) => {
            const Icon = INTEREST_ICONS[interest.icon] || Sparkles
            const isViolet = index % 2 === 1

            return (
              <motion.div
                key={interest.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: MOTION_EASE,
                }}
              >
                <Card
                  interactive
                  padding="sm"
                  className="group flex h-full items-center gap-3.5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isViolet
                        ? 'border-violet-400/25 bg-violet-500/10 text-violet-300 group-hover:border-violet-400/45 group-hover:bg-violet-500/20'
                        : 'border-blue-400/25 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/45 group-hover:bg-blue-500/20'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-medium leading-snug text-zinc-100 group-hover:text-white">
                    {interest.title}
                  </h3>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
