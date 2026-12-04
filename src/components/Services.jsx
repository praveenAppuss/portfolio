import { motion, useReducedMotion } from 'framer-motion'
import {
  HiOutlineCube,
  HiOutlineServerStack,
  HiOutlineCircleStack,
  HiOutlineDeviceTablet,
  HiOutlineLockClosed,
  HiOutlineWrenchScrewdriver,
  HiOutlineArrowPath,
} from 'react-icons/hi2'
import { services } from '../data/portfolioData'

const icons = [
  HiOutlineCube,
  HiOutlineServerStack,
  HiOutlineCircleStack,
  HiOutlineDeviceTablet,
  HiOutlineLockClosed,
  HiOutlineWrenchScrewdriver,
  HiOutlineArrowPath,
]

export default function Services() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="services" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">Services</span>
          <h2 className="section-title">What I Can Build &amp; Provide</h2>
          <p className="section-subtitle">
            Practical development services tailored for web application development and full-stack project building.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.div
                key={service.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
                className="card"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center mb-4 shrink-0">
                  <Icon className="text-lg text-accent-cyan shrink-0" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-100">{service.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-ink-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
