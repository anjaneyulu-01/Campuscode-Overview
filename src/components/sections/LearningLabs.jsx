import { motion } from 'framer-motion'
import { ChevronRight, Target } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { LABS, LAB_FLOW } from '../../data/content'

export default function LearningLabs() {
  return (
    <SectionWrapper
      id="labs"
      label="Learning Labs Ecosystem"
      title="Learn Real Industry Skills Through Hands-On Labs"
      subtitle="CampusCode is more than a coding platform. It is a practical learning ecosystem where students learn industry skills through guided, project-based learning labs."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LABS.map((lab) => {
          const Icon = lab.icon
          return (
            <motion.div key={lab.title} variants={scaleIn} className="h-full">
              <GlassCard className="flex h-full flex-col p-6">
                <div
                  className={`mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${lab.accent} text-ink-950`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.4} />
                </div>
                <h4 className="text-lg font-bold text-white">{lab.title}</h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {lab.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-start gap-2 rounded-xl border border-white/5 bg-white/5 px-4 py-3">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <p className="text-sm text-slate-200">
                      <span className="font-semibold text-white">Outcome: </span>
                      {lab.outcome}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>

      {/* Learning flow */}
      <motion.div variants={fadeUp} className="mt-12">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Learning Flow
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {LAB_FLOW.map((step, i) => (
            <div key={step} className="flex items-center gap-2 sm:gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-violet-500/10 px-4 py-2 text-sm font-semibold text-white">
                {step}
              </span>
              {i < LAB_FLOW.length - 1 && <ChevronRight className="h-4 w-4 text-slate-600" />}
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
