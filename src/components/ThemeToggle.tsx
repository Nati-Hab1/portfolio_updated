import type { MouseEvent } from 'react'
import type { Theme } from '../hooks/useTheme'
import './ThemeToggle.css'

interface ThemeToggleProps {
  theme: Theme
  onToggle: (origin: { x: number; y: number }) => void
}

/** Sun ↔ moon. The disc is masked into a crescent and the rays retract. */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === 'dark' ? 'light' : 'dark'

  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }

  return (
    <button type="button" className="theme-toggle" data-theme-state={theme} onClick={handle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <mask id="theme-toggle-mask">
          <rect width="24" height="24" fill="#fff" />
          <circle className="theme-toggle__bite" cx="19" cy="5" r="6" fill="#000" />
        </mask>
        <circle className="theme-toggle__disc" cx="12" cy="12" r="5" mask="url(#theme-toggle-mask)" fill="currentColor" />
        <g className="theme-toggle__rays" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 1.75v2M12 20.25v2M1.75 12h2M20.25 12h2M4.75 4.75l1.4 1.4M17.85 17.85l1.4 1.4M4.75 19.25l1.4-1.4M17.85 6.15l1.4-1.4" />
        </g>
      </svg>
    </button>
  )
}
