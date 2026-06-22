import { motion } from 'framer-motion'
import { ChevronDown, ShieldCheck } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import { TECH_STACK } from '../../data/content'

export default function Technology() {
  return (
    <SectionWrapper
      id="technology"
      label="Technology"
      title="A Real, Production-Grade Architecture"
      subtitle="A modern, scalable MERN + AI stack — Dockerized, CI/CD-deployed, and already serving real users on AWS."
    >
      <div className="mx-auto max-w-2xl">
        {TECH_STACK.map((tech, i) => (
          <div key={tech.name} className="flex flex-col items-center">
            <motion.div variants={scaleIn} className="w-full">
              <div className="glass glass-hover flex items-center justify-between px-6 py-4">
                <span className="text-base font-bold text-white sm:text-lg">{tech.name}</span>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-medium text-cyan-300">
                  {tech.detail}
                </span>
              </div>
            </motion.div>
            {i < TECH_STACK.length - 1 && (
              <ChevronDown className="my-1.5 h-5 w-5 text-slate-600" />
            )}
          </div>
        ))}
      </div>

      <motion.div variants={fadeUp} className="mt-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-6 py-3 text-base font-bold text-emerald-300">
          <ShieldCheck className="h-5 w-5" />
          Already built and live. Not an idea. Not a prototype.
        </span>
      </motion.div>
    </SectionWrapper>
  )
}
