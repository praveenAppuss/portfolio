import { motion } from 'framer-motion'
import { about } from '../data/portfolioData'

const highlights = [
  { label: 'Focus Areas', value: 'Python & Django Backend' },
  { label: 'Frontend Stack', value: 'React · Redux Toolkit · Tailwind' },
  { label: 'Database & Auth', value: 'PostgreSQL · JWT · REST APIs' },
]

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Backend-focused, frontend-capable developer.</h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-5"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-ink-400 leading-relaxed text-[15px] sm:text-base">
                {p}
              </p>
            ))}

            <div className="pt-4">
              <p className="font-mono text-xs text-ink-500 uppercase tracking-wider mb-3">
                Key Technologies I Work With:
              </p>
              <div className="flex flex-wrap gap-2">
                {about.techList.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] text-accent-cyan border border-accent-cyan/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 grid gap-4"
          >
            {highlights.map((h) => (
              <div key={h.label} className="card hover:shadow-glow-purple transition-shadow">
                <p className="font-mono text-xs text-accent-cyan uppercase tracking-wider">{h.label}</p>
                <p className="mt-2 font-display text-lg text-ink-100">{h.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
