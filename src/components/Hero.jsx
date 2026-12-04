import { motion, useReducedMotion } from 'framer-motion'
import { HiArrowDown, HiOutlineEnvelope, HiOutlineDocumentArrowDown } from 'react-icons/hi2'
import { profile } from '../data/portfolioData'

const codeLines = [
  { indent: 0, tokens: [{ t: 'kw', v: 'class' }, { t: 'cls', v: ' Developer' }, { t: 'pl', v: '(models.Model):' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'name' }, { t: 'pl', v: ' = ' }, { t: 'fn', v: 'CharField' }, { t: 'pl', v: '(' }, { t: 'str', v: `"${profile.name}"` }, { t: 'pl', v: ')' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'role' }, { t: 'pl', v: ' = ' }, { t: 'str', v: `"${profile.title}"` }] },
  { indent: 1, tokens: [{ t: 'var', v: 'stack' }, { t: 'pl', v: ' = [' }, { t: 'str', v: '"Django"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"DRF"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"React"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"PostgreSQL"' }, { t: 'pl', v: ']' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'main_project' }, { t: 'pl', v: ' = ' }, { t: 'str', v: '"CycleKart"' }] },
  { indent: 0, tokens: [{ t: 'pl', v: '' }] },
  { indent: 0, tokens: [{ t: 'kw', v: 'def' }, { t: 'fn', v: ' build_app' }, { t: 'pl', v: '(self):' }] },
  { indent: 1, tokens: [{ t: 'kw', v: 'return' }, { t: 'fn', v: ' DjangoBackend' }, { t: 'pl', v: '().' }, { t: 'fn', v: 'connect' }, { t: 'pl', v: '(' }, { t: 'fn', v: 'ReactFrontend' }, { t: 'pl', v: '())' }] },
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
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative scroll-mt-20 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 overflow-hidden bg-grid-lines bg-[size:36px_36px]"
    >
      <div className="container-shell grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-base-800 border border-white/[0.08] px-3 py-1 font-mono text-[11px] sm:text-xs text-ink-300">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0" />
            Available for Full Stack & Developer Roles
          </span>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] mt-5 text-ink-100 tracking-tight">
            Hi, I&apos;m {profile.name} —{' '}
            <span className="block sm:inline text-accent-cyan mt-1 sm:mt-0">{profile.title}</span>
          </h1>

          <p className="mt-5 text-ink-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <a href="#cyclekart" className="btn-primary">
              View My Project
              <HiArrowDown className="shrink-0" />
            </a>
            <a href="#contact" className="btn-secondary">
              <HiOutlineEnvelope className="shrink-0" />
              Contact Me
            </a>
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
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 w-full max-w-lg lg:max-w-none mx-auto"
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
