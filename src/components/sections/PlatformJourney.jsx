import { motion } from 'framer-motion'
import { BookOpen, Dumbbell, Hammer, Mic, Send, Trophy } from 'lucide-react'
import SectionWrapper, { fadeUp } from '../ui/SectionWrapper'
import { JOURNEY } from '../../data/content'

const icons = [BookOpen, Dumbbell, Hammer, Mic, Send, Trophy]

export default function PlatformJourney() {
  return (
    <SectionWrapper
      id="journey"
      label="Platform Journey"
      title="From First Line of Code to First Job Offer"
      subtitle="Six guided stages — every step of becoming job-ready lives inside one platform."
    >
      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-violet-500/60 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-6">
          {JOURNEY.map((item, i) => {
            const Icon = icons[i]
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className={`relative flex items-center gap-5 md:gap-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node */}
                <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-ink-950 shadow-glow md:absolute md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-6 w-6" strokeWidth={2.4} />
                </div>

                {/* Card */}
                <div className={`flex-1 md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="glass glass-hover p-5">
                    <div className="flex items-center gap-2 md:justify-start">
                      <span className="text-xs font-bold text-slate-500">
                        0{i + 1}
                      </span>
                      <h4 className="text-lg font-bold text-white">{item.step}</h4>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>

                {/* Spacer for desktop */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
