import { useCallback, useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const META_COLORS: Record<Theme, string> = { light: '#EFE9DF', dark: '#12110F' }

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function hasSavedTheme(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme])
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> }
}

/**
 * Theme state. The initial value is resolved by the inline script in index.html
 * (saved choice → OS preference) so the first paint is already correct.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  // follow the OS until the visitor makes an explicit choice
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (hasSavedTheme()) return
      const next = e.matches ? 'dark' : 'light'
      apply(next)
      setTheme(next)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  /** Toggle, revealing the new theme as a circle that grows from (x, y). */
  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = readTheme() === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable — the choice just won't persist */
    }

    const commit = () => {
      apply(next)
      setTheme(next)
    }

    const doc = document as ViewTransitionDocument
    if (prefersReducedMotion()) {
      commit()
      return
    }

    if (!doc.startViewTransition) {
      const root = document.documentElement
      root.classList.add('theme-fade')
      commit()
      window.setTimeout(() => root.classList.remove('theme-fade'), 520)
      return
    }

    const x = origin?.x ?? window.innerWidth - 40
    const y = origin?.y ?? 40
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = doc.startViewTransition(commit)
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 720, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }, [])

  return { theme, toggle }
}
