import { motion } from 'framer-motion'
import { CalendarCheck, Handshake, TrendingUp, Mail, Phone, Linkedin, Github, Globe } from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import { CONTACT } from '../../data/content'

const contactIcons = {
  Email: Mail,
  Phone: Phone,
  LinkedIn: Linkedin,
  GitHub: Github,
  Portfolio: Globe,
}

export default function CTA() {
  return (
    <SectionWrapper id="cta">
      <motion.div
        variants={scaleIn}
        className="glass relative overflow-hidden border-cyan-400/20 px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        {/* glow */}
        <div className="no-print pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/25 blur-[100px]" />
        <div className="no-print pointer-events-none absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-violet-500/20 blur-[100px]" />

        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Let&apos;s Make Every Student <span className="text-gradient-bright">Job Ready</span>
          </h2>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href="#" className="btn-primary">
              <CalendarCheck className="h-5 w-5" />
              Request Demo
            </a>
            <a href="#" className="btn-ghost">
              <Handshake className="h-5 w-5" />
              Partner With Us
            </a>
            <a href="#" className="btn-ghost">
              <TrendingUp className="h-5 w-5" />
              Invest In CampusCode
            </a>
          </div>

          {/* Contact placeholders */}
          <motion.div
            variants={fadeUp}
            className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5"
          >
            {CONTACT.map((c) => {
              const Icon = contactIcons[c.label] || Mail
              return (
                <a
                  key={c.label}
                  href={c.href || '#'}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-4 transition-all hover:border-cyan-400/50 hover:bg-white/10"
                >
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <span className="text-xs font-semibold text-white">{c.label}</span>
                  <span className="break-all text-xs text-slate-500">{c.value}</span>
                </a>
              )
            })}
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
