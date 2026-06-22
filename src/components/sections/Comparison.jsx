import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import SectionWrapper, { fadeUp } from '../ui/SectionWrapper'
import { COMPARISON } from '../../data/content'

export default function Comparison() {
  const { columns, rows } = COMPARISON
  return (
    <SectionWrapper
      id="comparison"
      label="Comparison"
      title="One Platform vs. Many Half-Solutions"
      subtitle="How CampusCode compares to the disconnected tools students juggle today."
    >
      <motion.div variants={fadeUp} className="glass overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-ink-900/90 px-5 py-4 text-left font-bold text-white backdrop-blur">
                  Capability
                </th>
                {columns.map((col, i) => (
                  <th
                    key={col}
                    className={`px-4 py-4 text-center font-bold ${
                      i === 0
                        ? 'relative text-white'
                        : 'text-slate-400'
                    }`}
                  >
                    {i === 0 ? (
                      <span className="inline-block rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-3 py-1.5 text-ink-950">
                        {col}
                      </span>
                    ) : (
                      col
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr
                  key={row.feature}
                  className={ri % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'}
                >
                  <td className="sticky left-0 z-10 bg-ink-900/90 px-5 py-3 text-left font-medium text-slate-200 backdrop-blur">
                    {row.feature}
                  </td>
                  {row.values.map((val, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-3 text-center ${
                        ci === 0 ? 'bg-gradient-to-b from-cyan-400/[0.08] to-violet-500/[0.08]' : ''
                      }`}
                    >
                      {val ? (
                        <Check
                          className={`mx-auto h-5 w-5 ${
                            ci === 0 ? 'text-cyan-300' : 'text-emerald-400/80'
                          }`}
                          strokeWidth={ci === 0 ? 3 : 2.2}
                        />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-slate-700" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-10 text-center">
        <p className="text-lg text-slate-400">Others solve one part of the journey.</p>
        <p className="mt-1 text-2xl font-bold text-white sm:text-3xl">
          CampusCode solves <span className="text-gradient-bright">the entire journey.</span>
        </p>
      </motion.div>
    </SectionWrapper>
  )
}
