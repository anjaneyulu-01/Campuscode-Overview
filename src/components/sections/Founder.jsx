import { motion } from 'framer-motion'
import {
  Github,
  Linkedin,
  Globe,
  Mail,
  GraduationCap,
  Award,
  Target,
  User,
  MapPin,
} from 'lucide-react'
import SectionWrapper, { fadeUp, scaleIn } from '../ui/SectionWrapper'
import GlassCard from '../ui/GlassCard'
import { FOUNDER } from '../../data/content'

const socials = [
  { icon: Github, key: 'github', label: 'GitHub' },
  { icon: Linkedin, key: 'linkedin', label: 'LinkedIn' },
  { icon: Globe, key: 'portfolio', label: 'Portfolio' },
  { icon: Mail, key: 'email', label: 'Email' },
]

export default function Founder() {
  return (
    <SectionWrapper id="founder" label="The Visionary" title="Meet the Founder">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Profile card */}
        <motion.div variants={scaleIn} className="lg:col-span-4">
          <GlassCard className="p-6 text-center" hover={false}>
            {/* Founder photo (animated gradient ring) */}
            <div className="relative mx-auto mb-5 h-40 w-40">
              <div className="absolute inset-0 animate-spin-slow rounded-full bg-gradient-to-tr from-cyan-400 via-transparent to-violet-500 opacity-80 blur-[2px]" />
              <div className="absolute inset-[3px] overflow-hidden rounded-full bg-ink-900">
                <img
                  src={FOUNDER.photo}
                  alt={FOUNDER.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextElementSibling.style.display = 'grid'
                  }}
                />
                <div className="hidden h-full w-full place-items-center">
                  <User className="h-16 w-16 text-slate-500" strokeWidth={1.2} />
                </div>
              </div>
              {/* Motto badge */}
              <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
                {FOUNDER.motto.map((m, i) => (
                  <motion.span
                    key={m}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12 }}
                    className="rounded-full border border-white/10 bg-ink-900/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gradient-bright shadow-card backdrop-blur"
                  >
                    {m}
                  </motion.span>
                ))}
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white">{FOUNDER.name}</h3>
            <p className="mt-1 font-semibold text-gradient-bright">{FOUNDER.role}</p>
            <p className="mt-1 text-sm text-slate-400">{FOUNDER.tagline}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-300" />
              {FOUNDER.location}
            </p>

            <div className="mt-5 space-y-2 text-left text-sm">
              <div className="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <div>
                  <p className="font-medium text-white">{FOUNDER.degree}</p>
                  <p className="text-slate-400">{FOUNDER.university}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-slate-400">Semester</p>
                  <p className="font-semibold text-white">{FOUNDER.semester}</p>
                </div>
                <div className="rounded-xl bg-white/5 px-4 py-3">
                  <p className="text-xs text-slate-400">CGPA</p>
                  <p className="font-semibold text-gradient-bright">{FOUNDER.cgpa}</p>
                </div>
              </div>
            </div>

            {/* Social placeholders */}
            <div className="mt-5 flex justify-center gap-3">
              {socials.map(({ icon: Icon, key, label }) => (
                <a
                  key={key}
                  href={FOUNDER.links[key]}
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Right column: achievements + mission + timeline */}
        <div className="space-y-6 lg:col-span-8">
          <motion.div variants={fadeUp}>
            <GlassCard className="p-6" hover={false}>
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-cyan-300" />
                <h4 className="text-lg font-bold text-white">Achievements</h4>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {FOUNDER.achievements.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    <span className="text-sm font-medium text-slate-200">{a}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div variants={fadeUp}>
            <GlassCard
              className="border-cyan-400/20 bg-gradient-to-r from-cyan-400/[0.07] to-violet-500/[0.07] p-6"
              hover={false}
            >
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5 text-cyan-300" />
                <h4 className="text-lg font-bold text-white">Mission</h4>
              </div>
              <p className="text-balance text-slate-200">{FOUNDER.mission}</p>
            </GlassCard>
          </motion.div>

          {/* Education timeline */}
          <motion.div variants={fadeUp}>
            <GlassCard className="p-6" hover={false}>
              <h4 className="mb-5 text-lg font-bold text-white">Journey Timeline</h4>
              <div className="relative ml-2 space-y-6 border-l border-white/10 pl-6">
                {FOUNDER.timeline.map((t) => (
                  <div key={t.title} className="relative">
                    <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full bg-ink-900 ring-2 ring-cyan-400/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                      {t.year}
                    </p>
                    <p className="font-semibold text-white">{t.title}</p>
                    <p className="text-sm text-slate-400">{t.detail}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
