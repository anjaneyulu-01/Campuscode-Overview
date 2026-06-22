import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionWrapper, { scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { FEATURE_GROUPS } from '../../data/content'

export default function Features() {
  return (
    <SectionWrapper
      id="features"
      label="Features"
      title="Everything a Student Needs, In One Place"
      subtitle="Nine integrated feature groups spanning practice, theory, projects, placements and AI."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURE_GROUPS.map((group) => {
          const Icon = group.icon
          return (
            <motion.div key={group.letter} variants={scaleIn} className="h-full">
              <GlassCard className="flex h-full flex-col p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Group {group.letter}
                    </p>
                    <h4 className="text-base font-bold text-white">{group.title}</h4>
                  </div>
                </div>

                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>

                {group.extra && (
                  <div className="mt-4 rounded-xl border border-violet-400/20 bg-violet-500/5 p-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-violet-300">
                      {group.extra.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.extra.items.map((e) => (
                        <span
                          key={e}
                          className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
