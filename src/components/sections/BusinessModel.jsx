import { motion } from 'framer-motion'
import { Check, Sparkles, Users, Building2 } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { PRICING, REVENUE } from '../../data/content'

const revenueIcons = [Users, Building2]

export default function BusinessModel() {
  return (
    <SectionWrapper
      id="business"
      label="Business Model"
      title="Affordable for Students. Scalable for Institutions."
    >
      {/* Pricing */}
      <div className="grid gap-5 md:grid-cols-3">
        {PRICING.map((plan) => (
          <motion.div key={plan.name} variants={scaleIn} className="h-full">
            <GlassCard
              className={`relative flex h-full flex-col p-7 ${
                plan.highlight
                  ? 'border-cyan-400/40 bg-gradient-to-b from-cyan-400/10 to-violet-500/10 shadow-glow'
                  : ''
              }`}
              hover={!plan.highlight}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-1 text-xs font-bold text-ink-950">
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  Most Popular
                </span>
              )}
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                {plan.name}
              </h4>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                <span className="mb-1 text-sm text-slate-400">{plan.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-200">
                    <Check className="h-4 w-4 shrink-0 text-cyan-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-7 block rounded-full px-5 py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlight
                    ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-ink-950 hover:opacity-90'
                    : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Get Started
              </a>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Revenue models */}
      <motion.h3
        variants={fadeUp}
        className="mt-16 mb-6 text-center text-xl font-bold text-white"
      >
        Dual Revenue Engine
      </motion.h3>
      <div className="grid gap-5 md:grid-cols-2">
        {REVENUE.map((r, i) => {
          const Icon = revenueIcons[i]
          return (
            <motion.div key={r.type} variants={scaleIn}>
              <GlassCard className="flex h-full items-start gap-4 p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gradient-bright">{r.type}</p>
                  <p className="font-semibold text-white">{r.who}</p>
                  <p className="mt-1 text-sm text-slate-400">{r.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
