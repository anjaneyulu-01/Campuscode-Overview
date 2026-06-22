import { motion } from 'framer-motion'
import { Rocket, PlayCircle, Sparkles, ArrowDown } from 'lucide-react'
import Logo from '../ui/Logo'
import Counter from '../ui/Counter'
import RotatingWord from '../ui/RotatingWord'
import { HERO_STATS, HERO_ROTATING } from '../../data/content'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8"
    >
      {/* Floating accent glows local to hero */}
      <div className="no-print pointer-events-none absolute left-1/2 top-24 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[100px] animate-pulse-glow" />

      <motion.div {...fade(0)} className="mb-8">
        <Logo />
      </motion.div>

      <motion.div {...fade(0.1)} className="mb-7">
        <span className="chip">
          <Sparkles className="h-4 w-4 text-cyan-300" />
          The Operating System for Student Career Readiness
        </span>
      </motion.div>

      <motion.h1
        {...fade(0.2)}
        className="mx-auto max-w-5xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
      >
        The Operating System for{' '}
        <span className="text-gradient-bright">Student Career Readiness</span>
      </motion.h1>

      <motion.p
        {...fade(0.3)}
        className="mx-auto mt-7 max-w-3xl text-balance text-base text-slate-300 sm:text-xl"
      >
        The all-in-one AI-powered career readiness platform that helps students master coding,
        development, projects, interview preparation, and placements from a single ecosystem.
      </motion.p>

      <motion.div
        {...fade(0.4)}
        className="mx-auto mt-7 max-w-2xl rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-violet-500/10 px-6 py-4 backdrop-blur-md"
      >
        <p className="text-base font-semibold text-white sm:text-lg">
          Most platforms teach coding.{' '}
          <span className="text-gradient-bright">
            CampusCode builds complete{' '}
            <RotatingWord words={HERO_ROTATING} className="text-gradient-bright" />.
          </span>
        </p>
      </motion.div>

      <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <a href="#platform" className="btn-primary">
          <Rocket className="h-5 w-5" />
          Explore Platform
        </a>
        <a href="#cta" className="btn-ghost">
          <PlayCircle className="h-5 w-5" />
          Watch Demo
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fade(0.65)}
        className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {HERO_STATS.map((stat) => (
          <div
            key={stat.label}
            className="glass glass-hover flex flex-col items-center px-4 py-6"
          >
            <div className="text-3xl font-extrabold sm:text-4xl">
              <span className="text-gradient-bright">
                {stat.value !== null ? (
                  <Counter to={stat.value} suffix={stat.suffix} />
                ) : (
                  stat.display
                )}
              </span>
            </div>
            <div className="mt-1.5 text-sm font-medium text-slate-400">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.a
        href="#founder"
        {...fade(0.8)}
        className="no-print mt-16 flex flex-col items-center gap-2 text-slate-500"
        aria-label="Scroll down"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  )
}
