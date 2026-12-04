import { motion, useReducedMotion } from 'framer-motion'
import { about } from '../data/portfolioData'

export default function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="about" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">A practical approach to full-stack development.</h2>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.05 }}
            className="lg:col-span-7 min-w-0 space-y-5 max-w-prose"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-ink-300 leading-[1.75] text-sm sm:text-base">
                {p}
              </p>
            ))}

            <div className="pt-2">
              <p className="font-mono text-xs text-ink-400 uppercase tracking-wider mb-3">
                Key Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {about.techList.map((tech) => (
                  <span key={tech} className="pill-tag text-accent-cyan/95 border-accent-cyan/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="lg:col-span-5 min-w-0 grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5"
          >
            {about.highlights.map((h) => (
              <div key={h.label} className="card !p-4 sm:!p-5">
                <p className="font-mono text-[11px] text-accent-cyan uppercase tracking-wider">{h.label}</p>
                <p className="mt-1.5 font-display text-sm sm:text-base text-ink-100 font-semibold leading-snug">
                  {h.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
