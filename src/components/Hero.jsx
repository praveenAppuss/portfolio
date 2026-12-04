import { motion, useReducedMotion } from 'framer-motion'
import {
  HiArrowDown,
  HiArrowUpRight,
  HiOutlineEnvelope,
  HiOutlineDocumentArrowDown,
  HiOutlineMapPin,
} from 'react-icons/hi2'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/portfolioData'
import { useResumeAvailable } from '../hooks/useResumeAvailable'

const codeLines = [
  { indent: 0, tokens: [{ t: 'kw', v: 'class' }, { t: 'cls', v: ' Developer' }, { t: 'pl', v: '(models.Model):' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'name' }, { t: 'pl', v: ' = ' }, { t: 'fn', v: 'CharField' }, { t: 'pl', v: '(' }, { t: 'str', v: `"${profile.name}"` }, { t: 'pl', v: ')' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'role' }, { t: 'pl', v: ' = ' }, { t: 'str', v: `"${profile.title}"` }] },
  { indent: 1, tokens: [{ t: 'var', v: 'stack' }, { t: 'pl', v: ' = [' }, { t: 'str', v: '"Django"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"DRF"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"React"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"PostgreSQL"' }, { t: 'pl', v: ']' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'projects' }, { t: 'pl', v: ' = [' }, { t: 'str', v: '"CycleKart"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"REFLEX"' }, { t: 'pl', v: ']' }] },
  { indent: 0, tokens: [{ t: 'pl', v: '' }] },
  { indent: 0, tokens: [{ t: 'kw', v: 'def' }, { t: 'fn', v: ' build_app' }, { t: 'pl', v: '(self):' }] },
  { indent: 1, tokens: [{ t: 'kw', v: 'return' }, { t: 'fn', v: ' DjangoAPI' }, { t: 'pl', v: '().' }, { t: 'fn', v: 'connect' }, { t: 'pl', v: '(' }, { t: 'fn', v: 'ReactUI' }, { t: 'pl', v: '())' }] },
]

const tokenColor = {
  kw: 'text-accent-blue',
  cls: 'text-accent-cyan',
  fn: 'text-sky-300',
  var: 'text-ink-200',
  str: 'text-emerald-400',
  pl: 'text-ink-400',
}

export default function Hero() {
  const hasResume = useResumeAvailable()
  const prefersReducedMotion = useReducedMotion()

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="hero"
      className="relative scroll-mt-20 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 overflow-hidden bg-grid-lines bg-[size:36px_36px]"
    >
      <div className="container-shell grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeOut' }}
          className="lg:col-span-7 min-w-0"
        >
          {profile.availability && (
            <span className="inline-flex items-center gap-2 rounded-full bg-base-800 border border-white/[0.08] px-3 py-1 font-mono text-[11px] sm:text-xs text-ink-300 max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">{profile.availability}</span>
            </span>
          )}

          <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.14] mt-5 text-ink-100 tracking-tight">
            Hello, I&apos;m {profile.name}.
          </h1>

          <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-accent-cyan mt-2.5 tracking-tight">
            {profile.title}
          </p>

          <p className="mt-5 text-ink-200 text-base sm:text-lg leading-relaxed max-w-2xl">
            {profile.intro}
          </p>
          <p className="mt-2.5 text-ink-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="btn-primary"
            >
              View My Projects
              <HiArrowDown className="shrink-0" />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn-secondary"
            >
              <HiOutlineEnvelope className="shrink-0" />
              Contact Me
            </a>
            {hasResume && (
              <a
                href="/resume.pdf"
                download="Praveen_MP_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary border-accent-cyan/30 hover:border-accent-cyan/60"
              >
                <HiOutlineDocumentArrowDown className="text-accent-cyan text-base shrink-0" />
                Download Resume
              </a>
            )}
          </div>

          <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-ink-400">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-ink-300 hover:text-accent-cyan transition-colors rounded-md px-1 py-0.5 focus-ring"
            >
              <FaGithub className="text-base shrink-0" />
              <span>GitHub</span>
              <HiArrowUpRight className="text-xs opacity-70 shrink-0" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-ink-300 hover:text-accent-cyan transition-colors rounded-md px-1 py-0.5 focus-ring"
            >
              <FaLinkedin className="text-base shrink-0" />
              <span>LinkedIn</span>
              <HiArrowUpRight className="text-xs opacity-70 shrink-0" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-ink-400">
              <HiOutlineMapPin className="text-accent-cyan text-sm shrink-0" />
              <span>{profile.location}</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.08, ease: 'easeOut' }}
          className="lg:col-span-5 min-w-0 w-full max-w-lg lg:max-w-none mx-auto"
        >
          <div className="rounded-2xl bg-base-800/95 border border-white/[0.08] shadow-card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-base-900/60">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-xs text-ink-400">developer.py</span>
            </div>
            <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-6 overflow-x-auto">
              {codeLines.map((line, i) => (
                <div
                  key={i}
                  className="whitespace-pre"
                  style={{ paddingLeft: `${line.indent * 0.75}rem` }}
                >
                  <span className="text-ink-700 select-none mr-3">{String(i + 1).padStart(2, '0')}</span>
                  {line.tokens.map((tok, j) => (
                    <span key={j} className={tokenColor[tok.t]}>
                      {tok.v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-white/[0.06] bg-base-900/50 flex items-center gap-2 font-mono text-[11px] text-ink-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span>stack: Django · DRF · React · PostgreSQL</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
