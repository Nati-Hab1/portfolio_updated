import { useEffect, useRef, useState } from 'react'
import type { Project } from '../content/types'
import { clamp, onScrollFrame, prefersReducedMotion } from '../lib/motion'
import { cardPose, dwell } from '../lib/stack'
import { vars } from '../lib/style'
import { Icon } from './Icon'
import { ProjectCover } from './ProjectCover'
import './ProjectStack.css'

interface ProjectStackProps {
  projects: Project[]
  onOpen: (slug: string) => void
}

const pad = (n: number) => String(n).padStart(2, '0')

/*
 * Scroll geometry, as fractions of the viewport height, measured from the
 * moment the stack's top edge reaches each point:
 *   converge: stack top at 55% of the viewport → 30% above it (already pinned)
 *   cycle:    from there until the pinned area is about to release
 */
const CONVERGE_FROM = 0.55
const CONVERGE_TO = -0.3
const TAIL = 0.15

/*
 * Touch screens get their own tuning (desktop is untouched): a shorter
 * scroll distance per card (see ProjectStack.css), snap points so one flick
 * lands on exactly one card, a shorter hold, and a quicker glide so the
 * cards keep up with the finger.
 */
const TOUCH_QUERY = '(hover: none) and (pointer: coarse)'
const HOLD = { pointer: 0.34, touch: 0.12 }
const GLIDE_MS = { pointer: 90, touch: 45 }

const isTouch = () => window.matchMedia(TOUCH_QUERY).matches

/**
 * Viewport height used for the scroll geometry. On touch screens it is the
 * small viewport (100svh, measured from the pinned area) so it matches the
 * CSS snap points even while the browser's address bar slides in and out.
 */
const viewportHeight = (root: HTMLElement, touch: boolean) =>
  touch ? root.querySelector<HTMLElement>('.stack__sticky')?.offsetHeight || window.innerHeight : window.innerHeight

export function ProjectStack({ projects, onOpen }: ProjectStackProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const deckRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const glowRefs = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [staticMode] = useState(prefersReducedMotion)
  const n = projects.length

  useEffect(() => {
    if (staticMode) return
    const root = rootRef.current
    const deck = deckRef.current
    if (!root || !deck) return
    const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null)
    const shades = cards.map((el) => el.querySelector<HTMLElement>('.stack-card__shade'))
    const written = cards.map(() => ({ z: '', hidden: false }))
    const glowHidden = projects.map(() => false)
    const touch = isTouch()
    const hold = touch ? HOLD.touch : HOLD.pointer
    const glide = touch ? GLIDE_MS.touch : GLIDE_MS.pointer
    const size = { w: 0, h: 0, vh: 0, narrow: false }
    // where the scroll says we should be, and where the cards currently are
    const target = { converge: 0, q: 0 }
    const current = { converge: 0, q: 0 }
    let primed = false
    let lastActive = -1
    let raf = 0
    let prev = 0

    // layout is read only on resize — never inside the animation frame
    const measure = () => {
      size.w = deck.offsetWidth
      size.h = deck.offsetHeight
      size.narrow = window.innerWidth < 760
      size.vh = viewportHeight(root, touch)
    }

    const render = () => {
      const t = dwell(current.q, hold)
      const converge = current.converge

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const p = cardPose(i, converge, t, size.narrow)
        el.style.transform = `translate3d(${(p.x * size.w).toFixed(2)}px, ${(p.y * size.h).toFixed(2)}px, 0) rotate(${p.rot.toFixed(3)}deg) scale(${p.scale.toFixed(4)})`
        el.style.opacity = p.opacity.toFixed(3)
        const shade = shades[i]
        if (shade) shade.style.opacity = p.dim.toFixed(3)

        // passed cards stay above, so the drop reads as moving toward the viewer
        const z = String(Math.round(100 - (i - t) * 10))
        if (z !== written[i].z) {
          el.style.zIndex = z
          written[i].z = z
        }
        // fully transparent cards are taken out of compositing altogether
        const hidden = p.opacity < 0.005
        if (hidden !== written[i].hidden) {
          el.style.visibility = hidden ? 'hidden' : ''
          written[i].hidden = hidden
        }
      }

      // only the one or two glows around the front card are ever drawn
      glowRefs.current.forEach((el, i) => {
        if (!el) return
        const o = clamp(1 - Math.abs(i - t)) * (0.35 + 0.65 * converge)
        el.style.opacity = o.toFixed(3)
        const hidden = o < 0.005
        if (hidden !== glowHidden[i]) {
          el.style.visibility = hidden ? 'hidden' : ''
          glowHidden[i] = hidden
        }
      })

      root.style.setProperty('--progress', (t / Math.max(1, n - 1)).toFixed(4))
      root.style.setProperty('--converge', converge.toFixed(4))

      const now = Math.round(clamp(t, 0, n - 1))
      if (now !== lastActive) {
        lastActive = now
        setActive(now)
      }
    }

    /*
     * Cards glide toward the scroll position instead of jumping with it, so
     * mouse-wheel notches and trackpad jitter turn into continuous motion.
     * Frame-rate independent: ~90 ms time constant (45 ms on touch) at any refresh rate.
     */
    const tick = (now: number) => {
      raf = 0
      const dt = prev ? Math.min(64, now - prev) : 16.7
      prev = now
      const k = 1 - Math.exp(-dt / glide)
      current.converge += (target.converge - current.converge) * k
      current.q += (target.q - current.q) * k
      const settled = Math.abs(target.converge - current.converge) < 0.0005 && Math.abs(target.q - current.q) < 0.0005
      if (settled) {
        current.converge = target.converge
        current.q = target.q
      }
      render()
      if (settled) prev = 0
      else raf = requestAnimationFrame(tick)
    }

    const read = () => {
      const rect = root.getBoundingClientRect()
      const vh = touch ? size.vh : window.innerHeight
      // nothing to do while the section is far off screen
      if (rect.bottom < -vh || rect.top > vh * 2) return
      target.converge = clamp((vh * CONVERGE_FROM - rect.top) / (vh * (CONVERGE_FROM - CONVERGE_TO)))
      const cycleStart = -CONVERGE_TO * vh
      const cycleEnd = rect.height - vh - TAIL * vh
      target.q = clamp((-rect.top - cycleStart) / (cycleEnd - cycleStart)) * (n - 1)
      // first frame, or a big jump (anchor link, resize): snap instead of gliding across everything
      if (!primed || Math.abs(target.q - current.q) > 1.5) {
        current.converge = target.converge
        current.q = target.q
        primed = true
        render()
        return
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    measure()
    const stop = onScrollFrame(read)
    const ro = new ResizeObserver(() => {
      measure()
      primed = false
      read()
    })
    ro.observe(root)
    ro.observe(deck)
    return () => {
      stop()
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [n, staticMode, projects])

  /** Scroll so that project `i` is the front card. */
  const jumpTo = (i: number) => {
    const root = rootRef.current
    if (!root) return
    const rect = root.getBoundingClientRect()
    const vh = viewportHeight(root, isTouch())
    const cycleStart = -CONVERGE_TO * vh
    const cycleEnd = rect.height - vh - TAIL * vh
    const top = rect.top + window.scrollY + cycleStart + (i / Math.max(1, n - 1)) * (cycleEnd - cycleStart)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div ref={rootRef} className={`stack ${staticMode ? 'stack--static' : ''}`} style={vars({ '--n': n })}>
      {/* touch screens only: one snap point per card, where it rests in front (see ProjectStack.css) */}
      {!staticMode &&
        projects.map((p, i) => <span key={p.slug} className="stack__snap" style={vars({ '--i': i })} aria-hidden="true" />)}
      <div className="stack__sticky">
        <div className="stack__glows" aria-hidden="true">
          {projects.map((p, i) => (
            <span key={p.slug} className="stack__glow" ref={(el) => void (glowRefs.current[i] = el)} style={vars({ '--tint': p.tint })} />
          ))}
        </div>

        <nav className="stack__rail" aria-label="Projects">
          <p className="stack__count">
            <span className="sr-only">
              Project {active + 1} of {n}: {projects[active].name}
            </span>
            <span className="stack__count-now" key={active} aria-hidden="true">
              {pad(active + 1)}
            </span>
            <span className="stack__count-total" aria-hidden="true">
              / {pad(n)}
            </span>
          </p>
          <ol className="stack__names">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <button type="button" className={i === active ? 'is-active' : ''} aria-current={i === active ? 'true' : undefined} onClick={() => (staticMode ? onOpen(p.slug) : jumpTo(i))}>
                  <span className="stack__name-index">{pad(i + 1)}</span>
                  {p.name}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="stack__meta" aria-hidden="true">
          <span className="label">Scroll</span>
          <span className="stack__track">
            <span className="stack__bar" />
          </span>
          <span className="label">{pad(n)}</span>
        </div>

        <div className="stack__deck" ref={deckRef}>
          {projects.map((p, i) => {
            const isFront = i === active
            return (
              <article
                key={p.slug}
                ref={(el) => void (cardRefs.current[i] = el)}
                className={`stack-card ${isFront ? 'is-front' : ''}`}
                inert={!staticMode && !isFront}
                aria-labelledby={`stack-card-${p.slug}`}
              >
                <div className="stack-card__inner">
                  <span className="stack-card__shade" aria-hidden="true" />
                  <header className="stack-card__top">
                    <span className="stack-card__index">{pad(i + 1)}</span>
                    <span className="stack-card__year">{p.year}</span>
                    <span className="stack-card__arrow" aria-hidden="true">
                      <Icon name="arrowUpRight" width={16} height={16} />
                    </span>
                  </header>
                  <h3 className="stack-card__title" id={`stack-card-${p.slug}`}>
                    {p.name}
                  </h3>
                  <div className="stack-card__media">
                    <ProjectCover project={p} eager />
                  </div>
                  <p className="stack-card__chip">{p.kicker}</p>
                  <p className="stack-card__summary">{p.summary}</p>
                  <button type="button" className="stack-card__hit" onClick={() => onOpen(p.slug)} aria-haspopup="dialog">
                    <span className="sr-only">Open the {p.name} case study</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
