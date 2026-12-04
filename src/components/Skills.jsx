import { motion, useReducedMotion } from 'framer-motion'
import { skills } from '../data/portfolioData'

export default function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technical Stack</h2>
          <p className="section-subtitle">
            Technologies and tools I have actively learned and used in building full-stack applications.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
              className="card"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-cyan mb-4">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="pill-tag text-ink-200 hover:border-accent-cyan/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
