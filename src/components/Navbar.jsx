import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { HiBars3, HiXMark, HiOutlineDocumentArrowDown } from 'react-icons/hi2'

const navLinks = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const [hasResume, setHasResume] = useState(true)

  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let cancelled = false
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return
        const contentType = res.headers.get('content-type') || ''
        if (!res.ok || (contentType && !contentType.includes('pdf') && !contentType.includes('octet-stream'))) {
          setHasResume(false)
        }
      })
      .catch(() => {
        if (!cancelled) setHasResume(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)

      if (window.scrollY < 80) {
        setActiveId('hero')
        return
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActiveId('contact')
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id)
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setOpen(false)
    setActiveId(id)

    const scrollToTarget = () => {
      const target = document.getElementById(id)
      if (!target) return
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', `#${id}`)
      }
    }

    if (open) {
      requestAnimationFrame(scrollToTarget)
    } else {
      scrollToTarget()
    }
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-[60] transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-base-900/90 backdrop-blur-md border-white/[0.08] shadow-sm'
          : 'bg-base-900/70 backdrop-blur-sm border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] rounded-lg bg-base-800 px-3 py-2 text-xs font-medium text-accent-cyan border border-accent-cyan/40 focus-ring"
      >
        Skip to content
      </a>

      <div className="container-shell">
        <nav aria-label="Primary navigation" className="flex items-center justify-between h-16 sm:h-[70px] gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="font-display font-semibold text-base sm:text-lg tracking-tight text-ink-100 hover:text-accent-cyan transition-colors rounded-md px-1 py-0.5 focus-ring shrink-0"
          >
            Praveen MP<span className="text-accent-cyan">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-ring ${
                      isActive ? 'text-accent-cyan bg-accent-cyan/[0.08]' : 'text-ink-400 hover:text-ink-100 hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {hasResume && (
              <a
                href="/resume.pdf"
                download="Praveen_MP_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary !py-2 !px-3.5 !text-xs border-accent-cyan/30 hover:border-accent-cyan/60"
              >
                <HiOutlineDocumentArrowDown className="text-sm text-accent-cyan shrink-0" />
                Resume
              </a>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-ink-200 hover:text-ink-100 hover:bg-white/[0.05] border border-white/[0.08] focus-ring"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <HiXMark className="text-xl" /> : <HiBars3 className="text-xl" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="md:hidden overflow-hidden border-t border-white/[0.06]"
            >
              <ul className="py-3 space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors focus-ring ${
                          isActive
                            ? 'bg-accent-cyan/10 text-accent-cyan border-l-2 border-accent-cyan'
                            : 'text-ink-300 hover:text-ink-100 hover:bg-white/[0.04]'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
                {hasResume && (
                  <li className="pt-2 mt-2 border-t border-white/[0.06]">
                    <a
                      href="/resume.pdf"
                      download="Praveen_MP_Resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpen(false)}
                      className="btn-secondary w-full !py-2.5 !text-xs border-accent-cyan/30"
                    >
                      <HiOutlineDocumentArrowDown className="text-sm text-accent-cyan shrink-0" />
                      Download Resume
                    </a>
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
