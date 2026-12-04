import { motion } from 'framer-motion'
import {
  HiArrowUpRight,
  HiOutlineCodeBracket,
  HiOutlineShoppingBag,
  HiOutlineCreditCard,
  HiOutlineTag,
  HiOutlineShieldCheck,
  HiOutlineFolder,
} from 'react-icons/hi2'
import { FaGithub } from 'react-icons/fa6'
import { mainProject, miniProjects } from '../data/portfolioData'

const categoryIcons = {
  'User Features': HiOutlineShoppingBag,
  'Payment & Wallet': HiOutlineCreditCard,
  'Sales & Discounts': HiOutlineTag,
  'Admin Features': HiOutlineShieldCheck,
}

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Main Project</h2>
          <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-2xl">
            My primary full-stack development project built with Django, PostgreSQL, and modern frontend technologies.
          </p>
        </motion.div>

        {/* CYCLEKART MAIN FEATURED PROJECT CARD */}
        <motion.div
          id="cyclekart"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mt-8 sm:mt-10 group relative rounded-2xl sm:rounded-3xl glass p-5 sm:p-8 lg:p-10 border-accent-blue/30 shadow-glow-blue hover:border-accent-purple/50 transition-all duration-500 overflow-hidden"
        >
          {/* Subtle top glow banner */}
          <div className="absolute top-0 left-0 right-0 h-1 sm:h-1.5 bg-accent-gradient" />
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-accent-blue/15 rounded-full blur-3xl pointer-events-none" />

          {/* Badge & Title */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-accent-blue/15 text-accent-cyan border border-accent-cyan/30">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse shrink-0" />
              Main / Primary Project
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-ink-500">
              <HiOutlineCodeBracket className="text-accent-purple text-sm sm:text-base shrink-0" />
              <span>Full-Stack E-Commerce</span>
            </div>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-100 tracking-tight leading-snug">
            {mainProject.title}
          </h3>

          <p className="mt-3 sm:mt-4 text-ink-300 leading-relaxed text-sm sm:text-base lg:text-lg max-w-4xl">
            {mainProject.description}
          </p>

          {/* Tech stack tags */}
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
            {mainProject.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] sm:text-xs px-2.5 py-1 rounded-md bg-white/[0.06] text-ink-200 border border-white/[0.1]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Categorized Features Grid */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {mainProject.categories.map((cat) => {
              const Icon = categoryIcons[cat.name] || HiOutlineFolder
              return (
                <div key={cat.name} className="glass rounded-xl p-4 sm:p-5 border-white/[0.06] hover:border-white/[0.12] transition-colors">
                  <div className="flex items-center gap-2 mb-2.5 sm:mb-3 text-accent-cyan font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                    <Icon className="text-sm sm:text-base text-accent-purple shrink-0" />
                    <span>{cat.name}</span>
                  </div>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-ink-300 leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Project Action Buttons */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 items-stretch xs:items-center">
            <a
              href={mainProject.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full xs:w-auto justify-center !py-2.5 sm:!py-3 !px-5 sm:!px-6 !text-xs sm:!text-sm"
            >
              <FaGithub className="text-sm sm:text-base shrink-0" /> GitHub Repository
              <HiArrowUpRight className="shrink-0" />
            </a>
            {mainProject.liveDemo ? (
              <a
                href={mainProject.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary w-full xs:w-auto justify-center !py-2.5 sm:!py-3 !px-5 sm:!px-6 !text-xs sm:!text-sm"
              >
                Live Demo <HiArrowUpRight className="shrink-0" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="btn-secondary w-full xs:w-auto justify-center !py-2.5 sm:!py-3 !px-5 sm:!px-6 !text-xs sm:!text-sm opacity-50 cursor-not-allowed pointer-events-none"
              >
                Live Demo Unavailable
              </span>
            )}
          </div>
        </motion.div>

        {/* MINI PROJECTS SECTION */}
        <div id="mini-projects" className="mt-14 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Practice builds</span>
            <h2 className="section-title">Mini Projects</h2>
            <p className="mt-2 text-ink-400 text-xs sm:text-sm max-w-xl">
              Smaller full-stack and frontend projects built to practice specific concepts, authentication flows, and UI techniques.
            </p>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {miniProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card flex flex-col justify-between hover:shadow-glow-purple transition-all duration-300 border-white/[0.08] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-accent-cyan truncate">
                      {project.subtitle}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono text-ink-500 shrink-0">Mini Project</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-100">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-ink-400 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-3.5">
                    <p className="font-mono text-[10px] sm:text-[11px] text-ink-500 uppercase tracking-wider mb-1.5">
                      Key Highlights:
                    </p>
                    <ul className="space-y-1 sm:space-y-1.5">
                      {project.features.slice(0, 5).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-ink-300">
                          <span className="w-1 h-1 rounded-full bg-accent-purple shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-ink-400 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2.5 sm:gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary !py-2 !px-3 sm:!px-3.5 !text-xs flex-1 justify-center"
                  >
                    <FaGithub className="shrink-0" /> GitHub
                  </a>
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary !py-2 !px-3 sm:!px-3.5 !text-xs flex-1 justify-center"
                    >
                      Live Demo <HiArrowUpRight className="shrink-0" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="btn-secondary !py-2 !px-3 sm:!px-3.5 !text-xs flex-1 justify-center opacity-50 cursor-not-allowed pointer-events-none"
                    >
                      Demo Unavailable
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
