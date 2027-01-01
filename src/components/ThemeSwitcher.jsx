import { useEffect, useRef, useState } from 'react'
import { HiCheck, HiChevronDown, HiOutlineSwatch } from 'react-icons/hi2'
import { useTheme } from '../context/ThemeContext'

function ThemeSwatches({ swatches }) {
  return (
    <span className="inline-flex items-center -space-x-1 shrink-0" aria-hidden="true">
      {swatches.map((color, idx) => (
        <span
          key={`${color}-${idx}`}
          className="w-3 h-3 rounded-full ring-1 ring-white/25"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  )
}

export default function ThemeSwitcher({ variant = 'dropdown', onSelect }) {
  const { theme, setTheme, themes } = useTheme()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const triggerRef = useRef(null)

  const activeTheme = themes.find((t) => t.id === theme) || themes[0]

  useEffect(() => {
    if (!open || variant !== 'dropdown') return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    const onPointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open, variant])

  const handleSelect = (themeId) => {
    setTheme(themeId)
    setOpen(false)
    onSelect?.(themeId)
  }

  if (variant === 'list') {
    return (
      <div className="pt-2 mt-2 border-t border-white/[0.06]">
        <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-400 flex items-center gap-1.5">
          <HiOutlineSwatch className="text-accent-cyan text-sm shrink-0" />
          Theme
        </p>
        <div role="radiogroup" aria-label="Select portfolio theme" className="grid grid-cols-1 gap-1.5 mt-1">
          {themes.map((item) => {
            const isActive = item.id === theme
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] rounded-lg text-left transition-colors focus-ring ${
                  isActive
                    ? 'bg-accent-cyan/10 border border-accent-cyan/35 text-ink-100'
                    : 'bg-base-800/60 border border-white/[0.06] text-ink-300 hover:text-ink-100 hover:bg-white/[0.04]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <ThemeSwatches swatches={item.swatches} />
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-ink-100 truncate">{item.name}</span>
                    <span className="block text-[11px] text-ink-400 truncate">{item.description}</span>
                  </span>
                </span>
                {isActive && <HiCheck className="text-accent-cyan text-sm shrink-0" />}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Theme: ${activeTheme.name}`}
        className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-ink-200
          bg-base-800/90 hover:bg-base-700 border border-white/[0.1] hover:border-accent-cyan/40
          transition-colors focus-ring"
      >
        <ThemeSwatches swatches={activeTheme.swatches} />
        <span className="hidden lg:inline text-ink-200">{activeTheme.name}</span>
        <HiChevronDown
          className={`text-ink-400 text-xs transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="radiogroup"
          aria-label="Select portfolio theme"
          className="absolute right-0 mt-2 w-64 rounded-xl bg-base-800 border border-white/[0.12] shadow-card p-1.5 z-[75] backdrop-blur-md"
        >
          {themes.map((item) => {
            const isActive = item.id === theme
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors focus-ring ${
                  isActive
                    ? 'bg-accent-cyan/10 text-ink-100'
                    : 'text-ink-300 hover:text-ink-100 hover:bg-white/[0.05]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <ThemeSwatches swatches={item.swatches} />
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-ink-100">{item.name}</span>
                    <span className="block text-[11px] text-ink-400 truncate">{item.description}</span>
                  </span>
                </span>
                {isActive && <HiCheck className="text-accent-cyan text-sm shrink-0" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
