import { motion } from 'framer-motion'
import { HiMiniChatBubbleBottomCenterText } from 'react-icons/hi2'
import { testimonials } from '../data/portfolioData'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What it's like to work together.</h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card flex flex-col"
            >
              <HiMiniChatBubbleBottomCenterText className="text-2xl text-accent-purple/70 mb-3" />
              <blockquote className="text-sm text-ink-300 leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-accent-gradient flex items-center justify-center font-display text-xs font-bold text-white">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-100">{t.name}</p>
                  <p className="text-xs text-ink-500">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
