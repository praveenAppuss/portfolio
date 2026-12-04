import { motion, useReducedMotion } from 'framer-motion'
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
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="projects" className="section-block">
      <div className="container-shell">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
        >
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Main Project</h2>
          <p className="section-subtitle">
            My primary full-stack development project built with Django, PostgreSQL, and modern frontend technologies.
          </p>
        </motion.div>

        <motion.div
          id="cyclekart"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="mt-8 sm:mt-10 scroll-mt-24 card !p-6 sm:!p-8 lg:!p-10 border-t-2 border-t-accent-cyan/70"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/25">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0" />
              Featured Full-Stack Project
            </span>
            <div className="flex items-center gap-1.5 font-mono text-xs text-ink-400">
              <HiOutlineCodeBracket className="text-accent-cyan text-base shrink-0" />
              <span>Django &amp; PostgreSQL E-Commerce</span>
            </div>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-100 tracking-tight leading-snug">
            {mainProject.title}
          </h3>

          <p className="mt-3 sm:mt-4 text-ink-300 leading-relaxed text-sm sm:text-base max-w-4xl">
            {mainProject.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {mainProject.tech.map((t) => (
              <span key={t} className="pill-tag">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mainProject.categories.map((cat) => {
              const Icon = categoryIcons[cat.name] || HiOutlineFolder
              return (
                <div key={cat.name} className="surface-subtle p-4 sm:p-5 min-w-0">
                  <div className="flex items-center gap-2 mb-3 text-accent-cyan font-mono text-xs font-semibold uppercase tracking-wider">
                    <Icon className="text-base shrink-0" />
                    <span>{cat.name}</span>
                  </div>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-ink-300 leading-snug">
                        <span className="w-1 h-1 rounded-full bg-accent-cyan/80 shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="mt-7 pt-6 border-t border-white/[0.06] flex flex-wrap gap-3 items-center">
            <a
              href={mainProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <FaGithub className="text-base shrink-0" /> GitHub Repository
              <HiArrowUpRight className="shrink-0" />
            </a>
            {mainProject.liveDemo ? (
              <a
                href={mainProject.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto"
              >
                Live Demo <HiArrowUpRight className="shrink-0" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="btn-secondary w-full sm:w-auto opacity-50 cursor-not-allowed pointer-events-none"
              >
                Live Demo Unavailable
              </span>
            )}
          </div>
        </motion.div>

        <div id="mini-projects" className="mt-16 sm:mt-20">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          >
            <span className="section-eyebrow">Projects &amp; Builds</span>
            <h2 className="section-title">Web &amp; Practice Projects</h2>
            <p className="section-subtitle">
              Full-stack and frontend applications built with React, Django REST Framework, Firebase, and modern browser APIs.
            </p>
          </motion.div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {miniProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                className={`card min-w-0 flex flex-col justify-between hover:border-accent-cyan/35 ${
                  project.liveDemo ? 'border-t-2 border-t-accent-cyan/60' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan truncate">
                      {project.subtitle}
                    </span>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                        project.liveDemo
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                          : 'bg-base-900/80 text-ink-400 border-white/[0.08]'
                      }`}
                    >
                      {project.badge || 'Project'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-100">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-ink-400 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-white/[0.06]">
                    <p className="font-mono text-[11px] text-ink-400 uppercase tracking-wider mb-2.5">
                      Key Features
                    </p>
                    <ul
                      className={`grid gap-x-4 gap-y-1.5 ${
                        project.features.length > 6 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {project.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-ink-300 leading-snug">
                          <span className="w-1 h-1 rounded-full bg-accent-cyan/80 shrink-0 mt-1.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span key={t} className="pill-tag !text-[11px] !px-2.5 !py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2.5 sm:!py-2 !px-3.5 !text-xs w-full sm:flex-1"
                    >
                      Live Demo <HiArrowUpRight className="shrink-0" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="btn-secondary !py-2.5 sm:!py-2 !px-3.5 !text-xs w-full sm:flex-1 opacity-50 cursor-not-allowed pointer-events-none"
                    >
                      Demo Unavailable
                    </span>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2.5 sm:!py-2 !px-3.5 !text-xs w-full sm:flex-1"
                  >
                    <FaGithub className="shrink-0" /> GitHub Repository
                    <HiArrowUpRight className="shrink-0" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
