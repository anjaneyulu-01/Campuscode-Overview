// Fixed, full-page animated gradient background with floating orbs and a grid.
// Sits behind all content (z-0). Hidden in print. Adapts to light/dark theme
// via classes overridden in index.css.
export default function AnimatedBackground() {
  return (
    <div className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="app-bg-base absolute inset-0 bg-ink-950" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-40 mask-fade-b" />

      {/* Floating gradient orbs */}
      <div className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-cyan-500/20 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/3 -right-24 h-[32rem] w-[32rem] rounded-full bg-violet-500/20 blur-[120px] animate-float" />
      <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/15 blur-[130px] animate-float-slow" />

      {/* Vignette */}
      <div className="app-vignette absolute inset-0" />
    </div>
  )
}
