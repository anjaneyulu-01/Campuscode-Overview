import { Heart } from 'lucide-react'
import Logo from '../ui/Logo'
import { NAV_LINKS } from '../../data/content'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-950/60">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              The Operating System for Student Career Readiness.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-sm text-slate-400">
            Built with <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> by Anjaneyulu
            Lokapally
          </p>
          <p className="text-sm text-slate-500">Founder of CampusCode</p>
        </div>
      </div>
    </footer>
  )
}
