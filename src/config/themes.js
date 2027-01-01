export const THEME_STORAGE_KEY = 'portfolio-theme'
export const DEFAULT_THEME = 'original'

export const THEMES = [
  {
    id: 'original',
    name: 'Original',
    description: 'Deep navy with crisp cyan & blue',
    themeColor: '#070B14',
    swatches: ['#070B14', '#0D1424', '#22D3EE'],
  },
  {
    id: 'obsidian',
    name: 'Obsidian Dark',
    description: 'Minimalist black & charcoal',
    themeColor: '#050506',
    swatches: ['#050506', '#141417', '#E4E4E7'],
  },
  {
    id: 'aurora',
    name: 'Midnight Aurora',
    description: 'Navy glass with violet & blue',
    themeColor: '#06091A',
    swatches: ['#06091A', '#11183A', '#8B5CF6'],
  },
]

const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]))

export function isValidTheme(themeId) {
  return Boolean(themeId && THEME_MAP[themeId])
}

export function getThemeConfig(themeId) {
  return THEME_MAP[themeId] || THEME_MAP[DEFAULT_THEME]
}

export function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.dataset.theme
    if (isValidTheme(domTheme)) return domTheme
  }
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (isValidTheme(stored)) return stored
    } catch {
      // Ignore storage read errors in restricted contexts.
    }
  }
  return DEFAULT_THEME
}

export function applyThemeToDocument(themeId) {
  if (typeof document === 'undefined') return
  const config = getThemeConfig(themeId)
  document.documentElement.dataset.theme = config.id
  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', config.themeColor)
  }
}
