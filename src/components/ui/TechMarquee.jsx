import { TECH_STACK } from '../../data/content'

// Infinite, seamless horizontal marquee of the production stack.
export default function TechMarquee() {
  const items = TECH_STACK.map((t) => t.name)
  const loop = [...items, ...items]

  return (
    <div className="no-print relative w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-5">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--page-bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--page-bg)] to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {loop.map((name, i) => (
          <div key={i} className="flex shrink-0 items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-slate-400">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
