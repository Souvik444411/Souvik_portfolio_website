import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import {
  AiProjectPreview,
  WebProjectPreview,
} from '@/components/projects/ProjectPreview'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PROJECTS_DATA } from '@/data/projects'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const prefersReducedMotion = useReducedMotion()

  const showFeatured =
    selectedFilter === 'All' || selectedFilter === 'AI & ML'
  const showWebProjects =
    selectedFilter === 'All' || selectedFilter === 'Live Websites'

  const { featured, items } = PROJECTS_DATA

  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow={PROJECTS_DATA.eyebrow}
          title={PROJECTS_DATA.title}
          description={PROJECTS_DATA.description}
        />

        {/* Category Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-white/[0.08] bg-white/[0.02] p-1 lg:self-auto"
          role="tablist"
          aria-label="Filter projects"
        >
          {PROJECTS_DATA.filters.map((filter) => {
            const isSelected = selectedFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilter(filter)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isSelected
                    ? 'border-blue-400/35 bg-blue-500/20 text-white shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]'
                    : 'border-transparent text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>
      </div>

      {/* Visually Prominent Featured AI Project */}
      {showFeatured && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="mt-12"
        >
          <Card
            interactive
            padding="lg"
            className="relative overflow-hidden border-blue-400/25 shadow-[0_0_48px_-18px_rgba(59,130,246,0.35)]"
          >
            <div className="grid items-stretch gap-8 lg:grid-cols-12">
              {/* Large Visual Preview */}
              <div className="lg:col-span-6">
                <AiProjectPreview gestures={featured.gestures} />
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="electric">
                      <Sparkles className="h-3 w-3" />
                      <span>Featured AI Project</span>
                    </Badge>
                    <Badge tone={featured.statusTone}>{featured.status}</Badge>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {featured.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <p className="mb-2.5 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featured.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Live Website Projects Grid */}
      {showWebProjects && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => (
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.05, 0.25),
                ease: MOTION_EASE,
              }}
            >
              <Card interactive className="group flex h-full flex-col justify-between">
                <div>
                  <WebProjectPreview
                    domain={project.domain}
                    accent={project.accent}
                  />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <Badge tone={project.statusTone}>{project.status}</Badge>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[11px] font-medium text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </SectionWrapper>
  )
}
