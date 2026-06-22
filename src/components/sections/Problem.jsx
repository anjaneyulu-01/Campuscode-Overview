import { motion } from 'framer-motion'
import { Plus, ChevronDown, AlertTriangle, Wallet, Route, BatteryLow } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { PROBLEM_FLOW, PROBLEM_FUNNEL, PROBLEM_CARDS } from '../../data/content'

const cardIcons = [AlertTriangle, Wallet, Route, BatteryLow]

export default function Problem() {
  return (
    <SectionWrapper
      id="problem"
      label="The Problem"
      title="Students Are Forced To Learn Across Multiple Platforms"
      subtitle="Today's learners stitch together half a dozen disconnected tools — and still arrive at placements unprepared."
    >
      {/* Fragmented tools flow */}
      <motion.div variants={fadeUp} className="mb-6 flex flex-wrap items-center justify-center gap-3">
        {PROBLEM_FLOW.map((tool, i) => (
          <div key={tool} className="flex items-center gap-3">
            <span className="chip border-white/10 bg-white/5 text-slate-300">{tool}</span>
            {i < PROBLEM_FLOW.length - 1 && <Plus className="h-4 w-4 text-slate-600" />}
          </div>
        ))}
      </motion.div>

      {/* Funnel of negative outcomes */}
      <motion.div variants={fadeUp} className="mx-auto mb-14 flex max-w-md flex-col items-center">
        {PROBLEM_FUNNEL.map((step, i) => (
          <div key={step} className="flex w-full flex-col items-center">
            <ChevronDown className="my-1 h-6 w-6 text-rose-400/70" />
            <div
              className="w-full rounded-xl border border-rose-500/20 bg-rose-500/5 px-5 py-3 text-center font-semibold text-rose-200"
              style={{ width: `${100 - i * 12}%` }}
            >
              {step}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Problem cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEM_CARDS.map((card, i) => {
          const Icon = cardIcons[i]
          return (
            <motion.div key={card.title} variants={scaleIn}>
              <GlassCard className="h-full p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 text-rose-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-white">{card.title}</h4>
                <p className="mt-2 text-sm text-slate-400">{card.desc}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>

      {/* Bottom statement */}
      <motion.div variants={fadeUp} className="mt-12 text-center">
        <p className="inline-block rounded-full border border-cyan-400/30 bg-gradient-to-r from-cyan-400/10 to-violet-500/10 px-8 py-4 text-xl font-bold text-white sm:text-2xl">
          CampusCode solves all four. <span className="text-gradient-bright">✦</span>
        </p>
      </motion.div>
    </SectionWrapper>
  )
}
