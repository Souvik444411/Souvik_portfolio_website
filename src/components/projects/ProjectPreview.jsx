import { Cpu, Globe, Volume2 } from 'lucide-react'

export function AiProjectPreview({ gestures = [] }) {
  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-blue-400/20 bg-[#070910] p-5">
      {/* Subtle Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="grid-architectural pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl"
      />

      {/* Top HUD Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-200">
          <Cpu className="h-3.5 w-3.5 text-blue-400" />
          <span>MobileNetV2 · MediaPipe</span>
        </div>
        <span className="font-mono text-[11px] text-emerald-300">
          Real-Time Inference
        </span>
      </div>

      {/* Central Abstract Hand-Landmark & Neural Pipeline Visual */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <div className="relative flex items-center gap-2.5 sm:gap-6">
          {/* Landmark Constellation */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 sm:h-24 sm:w-24 sm:p-3">
            <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
              <path
                d="M32 52V32M32 32L18 20M32 32L26 12M32 32L38 12M32 32L48 22"
                stroke="rgba(96,165,250,0.55)"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              {[
                [32, 52],
                [32, 32],
                [18, 20],
                [26, 12],
                [38, 12],
                [48, 22],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={idx === 1 ? 3.5 : 2.5}
                  fill={idx === 1 ? '#a78bfa' : '#60a5fa'}
                />
              ))}
            </svg>
          </div>

          <div className="h-px w-4 shrink-0 bg-gradient-to-r from-blue-400/60 to-violet-400/60 sm:w-8" />

          {/* Text / Audio Output Node */}
          <div className="flex flex-col gap-1.5 rounded-2xl border border-violet-400/25 bg-violet-500/10 px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-xs font-medium text-white">
              <Volume2 className="h-3.5 w-3.5 text-violet-300" />
              <span>Text &amp; Audio</span>
            </div>
            <span className="font-mono text-[10px] text-zinc-400">
              Smoothed Output
            </span>
          </div>
        </div>
      </div>

      {/* Recognized Gesture Tokens */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {gestures.map((gesture) => (
          <span
            key={gesture}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
          >
            &ldquo;{gesture}&rdquo;
          </span>
        ))}
      </div>
    </div>
  )
}

export function WebProjectPreview({ domain, accent = 'blue' }) {
  const accentGlow =
    accent === 'violet'
      ? 'from-violet-500/20 via-blue-500/5 to-transparent'
      : accent === 'cyan'
        ? 'from-sky-500/20 via-blue-500/5 to-transparent'
        : 'from-blue-500/20 via-violet-500/5 to-transparent'

  return (
    <div className="relative h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-[#070910] p-4">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentGlow}`}
      />

      {/* Minimal Browser Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
          <Globe className="h-2.5 w-2.5 text-blue-400" />
          <span>{domain}</span>
        </div>
      </div>

      {/* Abstract Architectural Wireframe */}
      <div className="relative z-10 mt-4 space-y-2.5">
        <div className="h-3 w-2/5 rounded-full bg-white/15" />
        <div className="h-2 w-4/5 rounded-full bg-white/[0.07]" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-12 rounded-lg border border-white/[0.07] bg-white/[0.03]" />
          <div className="h-12 rounded-lg border border-white/[0.07] bg-white/[0.03]" />
          <div className="h-12 rounded-lg border border-blue-400/20 bg-blue-500/[0.07]" />
        </div>
      </div>
    </div>
  )
}
