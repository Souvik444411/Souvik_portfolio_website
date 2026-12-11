const TONES = {
  neutral: 'bg-white/[0.04] text-slate-300 border-white/10',
  electric: 'bg-blue-500/10 text-blue-300 border-blue-400/25 shadow-[0_0_16px_-6px_rgba(59,130,246,0.45)]',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-400/25',
  white: 'bg-white/10 text-white border-white/20',
  success: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/25',
  warning: 'bg-amber-500/10 text-amber-300 border-amber-400/25',
}

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  )
}
