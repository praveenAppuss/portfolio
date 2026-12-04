import { motion, useReducedMotion } from 'framer-motion'
import { HiOutlineAcademicCap, HiOutlineCalendar } from 'react-icons/hi2'
import { education, timeline } from '../data/portfolioData'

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
          <span className="section-eyebrow">Education &amp; Journey</span>
          <h2 className="section-title">Education &amp; Development Journey</h2>
          <p className="section-subtitle">
            Formal technical education and the step-by-step progression of skills and projects built along the way.
          </p>
        </motion.div>

        {/* Education Credentials */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
              className="card border-t-2 border-t-accent-cyan/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-cyan">
                    <HiOutlineAcademicCap className="text-base shrink-0" />
                    <span>{edu.status}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-300 bg-base-900/80 border border-white/[0.08] px-2.5 py-1 rounded-md">
                    <HiOutlineCalendar className="text-accent-cyan text-xs shrink-0" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-100">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-ink-300 mt-1">
                  {edu.institution}
                </p>
                <p className="text-xs sm:text-sm text-ink-400 mt-3 leading-relaxed">
                  {edu.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Development Journey Timeline */}
        <div className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-100">
              Development Journey
            </h3>
            <span className="font-mono text-xs text-ink-500">
              {String(timeline.length).padStart(2, '0')} Milestones
            </span>
          </div>

          <ol className="relative border-l border-white/[0.1] ml-2.5 sm:ml-3 space-y-4 sm:space-y-5 max-w-4xl">
            {timeline.map((step, idx) => (
              <motion.li
                key={step.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.2),
                }}
                className="relative pl-6 sm:pl-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[6.5px] top-6 w-3 h-3 rounded-full bg-base-900 border-2 border-accent-cyan"
                />
                <div className="card !p-4 sm:!p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm sm:text-base font-semibold text-ink-100">
                      {step.title}
                    </h4>
                    <span className="font-mono text-[11px] text-accent-cyan/80 shrink-0">
                      Step {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-400 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
