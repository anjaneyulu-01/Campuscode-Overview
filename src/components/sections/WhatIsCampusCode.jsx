import { motion } from 'framer-motion'
import { Cloud, CheckCircle2 } from 'lucide-react'
import SectionWrapper, { fadeUp } from '../ui/SectionWrapper'
import { ECOSYSTEM_MODULES } from '../../data/content'

export default function WhatIsCampusCode() {
  const n = ECOSYSTEM_MODULES.length
  const radius = 40 // percent — distance of module centers from the hub

  // Pre-compute each module's position on the circle (in % coordinates).
  const nodes = ECOSYSTEM_MODULES.map((mod, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2
    return {
      ...mod,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
    }
  })

  return (
    <SectionWrapper id="platform" label="What is CampusCode" title="One Platform. Complete Journey.">
      {/* Radial ecosystem graphic (large screens) */}
      <motion.div
        variants={fadeUp}
        className="relative mx-auto hidden aspect-square w-full max-w-[clamp(26rem,58vh,36rem)] md:block"
      >
        {/* Orbit rings — concentric with the hub. */}
        <div className="no-print absolute inset-[10%] rounded-full border border-cyan-400/20" />
        <div className="no-print absolute inset-[28%] rounded-full border border-violet-400/15" />
        <div className="no-print absolute inset-[28%] animate-spin-slow rounded-full border border-dashed border-cyan-400/25" />

        {/* Spokes connecting the hub to every module */}
        <svg
          className="no-print absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          {nodes.map((node) => (
            <line
              key={node.name}
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              stroke="url(#spoke)"
              strokeWidth="0.4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Center hub */}
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="relative grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-center shadow-glow-violet">
            <div className="absolute inset-0 animate-pulse-glow rounded-full bg-cyan-400/30 blur-xl" />
            <span
              className="relative px-2 text-lg font-extrabold leading-tight"
              style={{ color: '#ffffff' }}
            >
              Campus
              <br />
              Code
            </span>
          </div>
        </div>

        {/* Module nodes positioned around the circle.
            The centering translate lives on this plain wrapper so it can't be
            clobbered by Framer Motion's inline transform on the animated child. */}
        {nodes.map((node, i) => {
          const Icon = node.icon
          return (
            <div
              key={node.name}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="glass glass-hover flex h-[3.75rem] w-20 flex-col items-center justify-center gap-1 px-2"
              >
                <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
                <span className="text-center text-[11px] font-semibold leading-tight text-slate-200">
                  {node.name}
                </span>
              </motion.div>
            </div>
          )
        })}
      </motion.div>

      {/* Module grid (mobile / print fallback) */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
        {ECOSYSTEM_MODULES.map((mod) => {
          const Icon = mod.icon
          return (
            <div key={mod.name} className="glass flex items-center gap-2 px-3 py-3">
              <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
              <span className="text-sm font-semibold text-slate-200">{mod.name}</span>
            </div>
          )
        })}
      </div>

      {/* Description + badge */}
      <motion.div variants={fadeUp} className="mx-auto mt-8 max-w-3xl text-center">
        <p className="text-balance text-lg text-slate-300">
          CampusCode is an AI-powered student success platform that helps learners master coding, core
          CS subjects, development skills, projects, interview preparation, and career readiness from a
          single dashboard.
        </p>
        <div className="mt-7 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2.5 text-sm font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <Cloud className="h-4 w-4" />
            Built and running live on AWS.
          </span>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
