import { motion } from 'framer-motion'
import { timeline } from '../data/portfolioData'

export default function Timeline() {
  return (
    <section id="timeline" className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Learning Timeline</span>
          <h2 className="section-title">My Development Journey</h2>
          <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-xl">
            A step-by-step progression of how I acquired skills and built projects as a full-stack developer.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 relative">
          <div className="absolute left-[7px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue via-accent-purple to-accent-cyan sm:-translate-x-1/2" />

          <ol className="space-y-6 sm:space-y-10">
            {timeline.map((step, idx) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`relative pl-6 sm:pl-0 sm:w-1/2 ${
                  idx % 2 === 0 ? 'sm:pr-10 lg:pr-12 sm:text-right sm:ml-0' : 'sm:pl-10 lg:pl-12 sm:ml-auto'
                }`}
              >
                <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-base-900 border-2 border-accent-cyan sm:hidden" />
                <span
                  className={`hidden sm:block absolute top-1.5 w-3.5 h-3.5 rounded-full bg-base-900 border-2 border-accent-cyan ${
                    idx % 2 === 0 ? 'right-[-7px]' : 'left-[-7px]'
                  }`}
                />
                <div className="card p-4 sm:p-6 hover:border-accent-purple/30 transition-colors">
                  <p className="font-mono text-[10px] sm:text-xs text-accent-cyan/80">
                    Step {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-ink-100 mt-1">{step.title}</h3>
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
