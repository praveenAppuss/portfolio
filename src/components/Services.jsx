import { motion } from 'framer-motion'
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
  return (
    <section id="services" className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Services</span>
          <h2 className="section-title">What I Can Build & Provide</h2>
          <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-xl">
            Practical development services tailored for web application development and full-stack project building.
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((service, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="card hover:shadow-glow-blue transition-shadow duration-300 border-white/[0.08] p-4 sm:p-6"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-accent-gradient flex items-center justify-center mb-3 sm:mb-4 shrink-0">
                  <Icon className="text-lg sm:text-xl text-white shrink-0" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink-100">{service.title}</h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-ink-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
