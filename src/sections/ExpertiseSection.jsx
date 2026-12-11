import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Blocks,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layout,
  Palette,
  Server,
  Wrench,
} from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EXPERTISE_DATA } from '@/data/expertise'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Blocks,
  Database,
  Cloud,
  Wrench,
  Palette,
}

export function ExpertiseSection() {
  const [selectedGroup, setSelectedGroup] = useState('All')
  const prefersReducedMotion = useReducedMotion()

  const visibleCategories =
    selectedGroup === 'All'
      ? EXPERTISE_DATA.categories
      : EXPERTISE_DATA.categories.filter((cat) => cat.group === selectedGroup)

  return (
    <SectionWrapper id="expertise">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow={EXPERTISE_DATA.eyebrow}
          title={EXPERTISE_DATA.title}
          description={EXPERTISE_DATA.description}
        />

        {/* Group Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-white/[0.08] bg-white/[0.02] p-1 lg:self-auto"
          role="tablist"
          aria-label="Filter technical expertise categories"
        >
          {EXPERTISE_DATA.groups.map((group) => {
            const isSelected = selectedGroup === group
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedGroup(group)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isSelected
                    ? 'border-blue-400/35 bg-blue-500/20 text-white shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]'
                    : 'border-transparent text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {group}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, index) => {
          const Icon = CATEGORY_ICONS[category.icon] || Code2
          const isViolet = category.accent === 'violet'
          const spanClass =
            selectedGroup === 'All' && category.featured ? 'md:col-span-2' : ''

          return (
            <motion.div
              key={category.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.42,
                delay: Math.min(index * 0.04, 0.24),
                ease: MOTION_EASE,
              }}
              className={spanClass}
            >
              <Card interactive className="group flex h-full flex-col">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                        isViolet
                          ? 'border-violet-400/25 bg-violet-500/10 text-violet-300 group-hover:border-violet-400/45 group-hover:bg-violet-500/20'
                          : 'border-blue-400/25 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/45 group-hover:bg-blue-500/20'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                      {category.title}
                    </h3>
                  </div>

                  <span className="font-mono text-[11px] text-zinc-500">
                    {category.skills.length}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/35 hover:bg-blue-500/10 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
