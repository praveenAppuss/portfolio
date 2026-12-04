import { motion, useReducedMotion } from 'framer-motion'
import { timeline } from '../data/portfolioData'

export default function Timeline() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="education" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">Education & Learning</span>
          <h2 className="section-title">Education &amp; Development Journey</h2>
          <p className="section-subtitle">
            Academic foundation and step-by-step progression in building full-stack applications.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 max-w-4xl">
          <ol className="relative border-l border-white/[0.1] ml-2.5 sm:ml-3 space-y-5 sm:space-y-6">
            {timeline.map((step, idx) => (
              <motion.li
                key={step.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.2) }}
                className="relative pl-6 sm:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[6.5px] top-6 w-3 h-3 rounded-full bg-base-900 border-2 border-accent-cyan"
                />
                <div className="card !p-4 sm:!p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-ink-100">
                      {step.title}
                    </h3>
                    <span className="font-mono text-[11px] text-accent-cyan/80">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-400 mt-1.5 leading-relaxed">{step.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
