import { motion } from 'framer-motion'
import { HiArrowDown, HiOutlineEnvelope, HiOutlineDocumentArrowDown } from 'react-icons/hi2'
import { profile } from '../data/portfolioData'

const codeLines = [
  { indent: 0, tokens: [{ t: 'kw', v: 'class' }, { t: 'cls', v: ' Developer' }, { t: 'pl', v: '(models.Model):' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'name' }, { t: 'pl', v: ' = ' }, { t: 'fn', v: 'CharField' }, { t: 'pl', v: '(' }, { t: 'str', v: '"Praveen MP"' }, { t: 'pl', v: ')' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'role' }, { t: 'pl', v: ' = ' }, { t: 'str', v: '"Python Django & React Full Stack Developer"' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'stack' }, { t: 'pl', v: ' = [' }, { t: 'str', v: '"Django"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"DRF"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"React"' }, { t: 'pl', v: ', ' }, { t: 'str', v: '"PostgreSQL"' }, { t: 'pl', v: ']' }] },
  { indent: 1, tokens: [{ t: 'var', v: 'main_project' }, { t: 'pl', v: ' = ' }, { t: 'str', v: '"CycleKart"' }] },
  { indent: 0, tokens: [{ t: 'pl', v: '' }] },
  { indent: 0, tokens: [{ t: 'kw', v: 'def' }, { t: 'fn', v: ' build_app' }, { t: 'pl', v: '(self):' }] },
  { indent: 1, tokens: [{ t: 'kw', v: 'return' }, { t: 'fn', v: ' DjangoBackend' }, { t: 'pl', v: '().' }, { t: 'fn', v: 'connect' }, { t: 'pl', v: '(' }, { t: 'fn', v: 'ReactFrontend' }, { t: 'pl', v: '())' }] },
]

const tokenColor = {
  kw: 'text-accent-purple',
  cls: 'text-accent-cyan',
  fn: 'text-accent-blue',
  var: 'text-ink-200',
  str: 'text-emerald-400',
  pl: 'text-ink-400',
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid-lines bg-[size:48px_48px]"
    >
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] animate-float" />
      <div
        className="absolute -bottom-32 -right-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] animate-float"
        style={{ animationDelay: '2s' }}
      />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-eyebrow inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            Available for Full Stack & Developer Roles
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-bold leading-[1.1] mt-5 text-ink-100">
            Hi, I'm {profile.name} —<br />
            <span className="text-gradient">{profile.title}</span>
          </h1>

          <p className="mt-6 text-ink-400 text-base sm:text-lg leading-relaxed max-w-xl">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4 items-center">
            <a href="#cyclekart" className="btn-primary">
              View My Project
              <HiArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="btn-secondary">
              <HiOutlineEnvelope />
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              download="Praveen_MP_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary !border-accent-cyan/40 hover:!border-accent-cyan"
            >
              <HiOutlineDocumentArrowDown className="text-accent-cyan text-base" />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="relative"
        >
          <div className="glass rounded-2xl shadow-glass overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <span className="w-3 h-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-ink-500">developer.py</span>
            </div>
            <div className="p-6 font-mono text-[13px] sm:text-sm leading-7 overflow-x-auto">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.12 }}
                  className="whitespace-pre"
                  style={{ paddingLeft: `${line.indent * 1.5}rem` }}
                >
                  <span className="text-ink-700 select-none mr-3">{String(i + 1).padStart(2, '0')}</span>
                  {line.tokens.map((tok, j) => (
                    <span key={j} className={tokenColor[tok.t]}>
                      {tok.v}
                    </span>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="absolute -bottom-5 -left-5 glass rounded-xl px-4 py-3 shadow-glow-blue hidden sm:flex items-center gap-2"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-ink-300">stack: Django + DRF + React + PostgreSQL</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
