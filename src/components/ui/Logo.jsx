import { Code2 } from 'lucide-react'

export default function Logo({ className = '', size = 'md' }) {
  const dims = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  const text = size === 'sm' ? 'text-lg' : 'text-xl'
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div
        className={`grid ${dims} place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-glow`}
      >
        <Code2 className="h-1/2 w-1/2 text-ink-950" strokeWidth={2.5} />
      </div>
      <span className={`font-extrabold tracking-tight text-white ${text}`}>
        Campus<span className="text-gradient-bright">Code</span>
      </span>
    </div>
  )
}
