import { motion } from 'framer-motion'
import { HelpCircle, Settings2, PackageCheck, ArrowRight } from 'lucide-react'
import SectionWrapper, { scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { WHW } from '../../data/content'

const icons = [HelpCircle, Settings2, PackageCheck]

export default function WhyHowWhat() {
  return (
    <SectionWrapper
      id="why"
      label="The Thesis"
      title="Why → How → What"
      subtitle="The simple logic behind CampusCode — our purpose, our method, and the product it produces."
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {WHW.map((item, i) => {
          const Icon = icons[i]
          return (
            <div key={item.tag} className="contents">
              <motion.div variants={scaleIn}>
                <GlassCard className="flex h-full flex-col p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-2xl font-extrabold uppercase tracking-wide text-gradient-bright">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-balance text-lg leading-relaxed text-slate-200">{item.text}</p>
                </GlassCard>
              </motion.div>

              {i < WHW.length - 1 && (
                <motion.div
                  variants={scaleIn}
                  className="hidden items-center justify-center lg:flex"
                >
                  <ArrowRight className="h-7 w-7 text-slate-600" />
                </motion.div>
              )}
            </div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
