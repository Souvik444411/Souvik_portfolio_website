export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const isCentered = align === 'center'

  return (
    <div className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-blue-400 uppercase ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-gradient-tech mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
