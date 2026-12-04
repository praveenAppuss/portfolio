import { motion, useReducedMotion } from 'framer-motion'
import {
  HiOutlineCodeBracket,
  HiOutlineServerStack,
  HiOutlineCircleStack,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2'
import { skills } from '../data/portfolioData'

const categoryIcons = {
  Frontend: HiOutlineCodeBracket,
  Backend: HiOutlineServerStack,
  Database: HiOutlineCircleStack,
  Tools: HiOutlineWrenchScrewdriver,
}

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
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core languages, frameworks, databases, and developer tools I use to build full-stack web applications.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.entries(skills).map(([category, items], idx) => {
            const Icon = categoryIcons[category] || HiOutlineCodeBracket
            return (
              <motion.div
                key={category}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
                className="card"
              >
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center shrink-0">
                      <Icon className="text-base text-accent-cyan" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-ink-100">
                      {category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-ink-500">
                    {items.length} {items.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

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
            )
          })}
        </div>
      </div>
    </section>
  )
}
