import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function SectionPlaceholder({ id, eyebrow, title, summary, isLast = false }) {
  return (
    <SectionWrapper id={id} withDivider={!isLast}>
      <SectionHeading eyebrow={eyebrow} title={title} description={summary} />
      <Card interactive className="mt-8 border-dashed border-white/10">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-zinc-400">
            Module slot: <span className="text-blue-300">src/sections/</span> ({id})
          </p>
          <span className="h-2 w-2 rounded-full bg-violet-400/60 shadow-[0_0_8px_rgba(167,139,250,0.7)]" />
        </div>
      </Card>
    </SectionWrapper>
  )
}
