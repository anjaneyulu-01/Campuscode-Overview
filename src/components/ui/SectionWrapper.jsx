import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

// Standard section shell: id anchor, padding, centered max width, and a
// scroll-triggered reveal for its children (via the `show` variant).
export default function SectionWrapper({ id, children, className = '', label, title, subtitle }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {(label || title || subtitle) && (
          <div className="mb-12 text-center">
            {label && (
              <motion.div variants={fadeUp} className="mb-5 flex justify-center">
                <span className="section-label">{label}</span>
              </motion.div>
            )}
            {title && (
              <motion.h2
                variants={fadeUp}
                className="mx-auto max-w-4xl text-balance text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                variants={fadeUp}
                className="mx-auto mt-5 max-w-3xl text-balance text-base text-slate-400 sm:text-lg"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  )
}

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}
