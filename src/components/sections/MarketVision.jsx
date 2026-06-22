import { motion } from 'framer-motion'
import { Rocket, TrendingUp } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { ROADMAP, MARKET } from '../../data/content'

export default function MarketVision() {
  return (
    <SectionWrapper
      id="vision"
      label="Market & Vision"
      title="The Future Operating System For Student Careers"
    >
      {/* Market sizing */}
      <div className="mb-14 grid gap-5 sm:grid-cols-3">
        {MARKET.map((m) => (
          <motion.div key={m.label} variants={scaleIn}>
            <GlassCard className="p-7 text-center">
              <TrendingUp className="mx-auto mb-3 h-7 w-7 text-cyan-300" />
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                {m.label}
              </p>
              <p className="my-2 text-3xl font-extrabold text-gradient-bright">{m.value}</p>
              <p className="text-sm text-slate-400">{m.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Roadmap */}
      <motion.div variants={fadeUp} className="mb-6 flex items-center justify-center gap-2">
        <Rocket className="h-5 w-5 text-cyan-300" />
        <h3 className="text-xl font-bold text-white">Expansion Roadmap</h3>
      </motion.div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {ROADMAP.map((item, i) => (
          <motion.div key={item} variants={scaleIn}>
            <div className="glass glass-hover flex h-full flex-col gap-2 p-4">
              <span className="text-xs font-bold text-slate-600">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-semibold text-slate-200">{item}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
