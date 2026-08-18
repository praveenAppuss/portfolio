import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
}

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">My Technical Stack</h2>
          <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-xl">
            Technologies and tools I have actively learned and used in building my projects.
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-accent-cyan/90 mb-3 sm:mb-4">
                {category}
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="flex flex-wrap gap-2 sm:gap-3"
              >
                {items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={item}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="card !p-0 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-ink-100 font-medium cursor-default
                      hover:shadow-glow-blue hover:border-accent-blue/30 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
