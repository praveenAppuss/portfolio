import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiBars3, HiXMark, HiOutlineDocumentArrowDown } from 'react-icons/hi2'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        scrolled ? 'py-2 sm:py-3' : 'py-3 sm:py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-5 transition-all duration-300 ${
            scrolled ? 'glass shadow-glass py-2 sm:py-2.5' : 'py-1'
          }`}
        >
          <a href="#hero" className="font-display font-bold text-base sm:text-lg tracking-tight text-ink-100">
            Praveen MP
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-400 hover:text-ink-100 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-gradient group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Praveen_MP_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary !py-2 !px-4 !text-xs gap-1.5 shadow-glow-purple"
            >
              <HiOutlineDocumentArrowDown className="text-sm shrink-0" />
              Download Resume
            </a>
          </div>

          <button
            className="md:hidden text-ink-200 text-2xl p-1 focus:outline-none"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <HiXMark /> : <HiBars3 />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden mt-2"
            >
              <ul className="glass rounded-2xl flex flex-col p-4 gap-1 border-white/[0.08]">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-2.5 px-3 text-sm text-ink-300 hover:text-ink-100 hover:bg-white/[0.04] rounded-lg transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2 border-t border-white/[0.08]">
                  <a
                    href="/resume.pdf"
                    download="Praveen_MP_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="btn-primary w-full justify-center !py-2.5 !text-xs mt-1"
                  >
                    <HiOutlineDocumentArrowDown className="text-sm shrink-0" />
                    Download Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
