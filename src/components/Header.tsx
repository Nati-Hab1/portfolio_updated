import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { profile } from '../content/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import type { Theme } from '../hooks/useTheme'
import { onScrollFrame } from '../lib/motion'
import { Icon } from './Icon'
import { ThemeToggle } from './ThemeToggle'
import './Header.css'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' },
]

interface HeaderProps {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navItems.map((n) => n.id))
  const lastY = useRef(0)
  const barRef = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  // hide on scroll down, reveal on scroll up; drive the reading-progress hairline
  useEffect(
    () =>
      onScrollFrame(() => {
        const y = window.scrollY
        const delta = y - lastY.current
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 240)
          lastY.current = y
        }
        setScrolled(y > 24)
        const max = document.documentElement.scrollHeight - window.innerHeight
        barRef.current?.style.setProperty('--read', String(max > 0 ? y / max : 0))
      }),
    [],
  )

  // mobile menu: lock scroll, close on Escape, return focus to the trigger
  useEffect(() => {
    if (!menuOpen) return
    const button = menuButton.current
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      button?.focus()
    }
  }, [menuOpen])

  const headerState = [hidden && !menuOpen ? 'is-hidden' : '', scrolled ? 'is-scrolled' : '', menuOpen ? 'is-menu' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={`site-header ${headerState}`}>
      <div className="site-header__inner container">
        <a href="#top" className="site-header__mark" aria-label={`${profile.fullName} — back to top`}>
          <span className="site-header__mono" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="site-header__name">
            {profile.firstName} <span className="site-header__name-last">{profile.lastName}</span>
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          <ul>
            {navItems.map((item, i) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={active === item.id ? 'is-active' : ''} aria-current={active === item.id ? 'true' : undefined}>
                  <span className="site-header__num">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href="#contact" className="btn site-header__cta">
            Let’s talk
          </a>
          <button
            ref={menuButton}
            type="button"
            className="site-header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <div className="site-header__progress" ref={barRef} aria-hidden="true" />

      <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <ol>
            {navItems.map((item, i) => (
              <li key={item.id} style={{ '--i': i } as CSSProperties}>
                <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                  <span className="label">0{i + 1}</span>
                  <span className="mobile-menu__word">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="mobile-menu__foot label">
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
        </p>
      </div>
    </header>
  )
}
