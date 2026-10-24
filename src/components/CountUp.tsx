import { useEffect, useRef, useState } from 'react'
import { easeOutExpo, prefersReducedMotion } from '../lib/motion'

interface CountUpProps {
  /** e.g. "3.96" or "20+" — the leading number counts up, the suffix stays; ordinals like "4th" render as-is */
  value: string
  className?: string
  duration?: number
}

function parse(value: string) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
  // ordinals ("4th") don't count — "3th" on the way up reads as a typo
  if (!m || /^[a-z]/i.test(m[2])) return null
  return { target: parseFloat(m[1]), decimals: m[1].split('.')[1]?.length ?? 0, number: m[1], suffix: m[2] }
}

/** Counts the leading number up from zero the first time it scrolls into view. */
export function CountUp({ value, className, duration = 1400 }: CountUpProps) {
  const parsed = parse(value)
  const target = parsed?.target ?? 0
  const decimals = parsed?.decimals ?? 0
  const animate = parsed !== null && !prefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(() => (animate ? (0).toFixed(decimals) : (parsed?.number ?? value)))

  useEffect(() => {
    const el = ref.current
    if (!el || !animate) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const k = easeOutExpo(Math.min(1, (now - start) / duration))
          setShown((target * k).toFixed(decimals))
          if (k < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [animate, target, decimals, duration])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {shown}
        {parsed?.suffix}
      </span>
    </span>
  )
}
