import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import './Marquee.css'

interface MarqueeProps {
  words: string[]
  /** px per frame at rest */
  speed?: number
}

/**
 * Endless type band. Drifts on its own, follows the scroll direction and
 * speeds up with scroll velocity. Pauses off-screen; static for reduced motion.
 */
export function Marquee({ words, speed = 0.6 }: MarqueeProps) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el || prefersReducedMotion()) return
    let x = 0
    let dir = -1
    let boost = 0
    let lastY = window.scrollY
    let raf = 0
    let visible = false

    const onScroll = () => {
      const y = window.scrollY
      const dy = y - lastY
      lastY = y
      if (dy !== 0) dir = dy > 0 ? -1 : 1
      boost = Math.min(18, boost + Math.abs(dy) * 0.12)
    }

    const tick = () => {
      raf = 0
      const half = el.scrollWidth / 2
      boost *= 0.92
      x += dir * (speed + boost)
      if (x <= -half) x += half
      if (x > 0) x -= half
      el.style.transform = `translate3d(${x}px,0,0)`
      if (visible) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [speed])

  // two identical halves so the loop is seamless
  const run = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={track}>
        {[0, 1].map((half) => (
          <div className="marquee__half" key={half}>
            {run.map((w, i) => (
              <span key={i} className={`marquee__word ${i % 2 ? 'is-outline' : ''}`}>
                {w}
                <span className="marquee__rule" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
