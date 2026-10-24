export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/*
 * One shared, passive scroll/resize loop. Subscribers run at most once per
 * animation frame and only while the page is actually scrolling or resizing.
 */
type Tick = () => void
const subscribers = new Set<Tick>()
let frame = 0
let listening = false

function flush() {
  frame = 0
  subscribers.forEach((fn) => fn())
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush)
}

export function onScrollFrame(fn: Tick): () => void {
  if (!listening) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    listening = true
  }
  subscribers.add(fn)
  schedule()
  return () => {
    subscribers.delete(fn)
  }
}

/**
 * How much of an element has scrolled into view from the bottom:
 * 0 when its top meets the viewport bottom, 1 once its bottom is on screen.
 * Useful for things at the very end of the page that never scroll past.
 */
export function enterProgress(el: Element): number {
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  return clamp((vh - r.top) / Math.min(r.height, vh))
}

/**
 * Progress of an element through the viewport:
 * 0 when its top meets the viewport bottom, 1 when its bottom meets the viewport top.
 */
export function viewProgress(el: Element): number {
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  return clamp((vh - r.top) / (vh + r.height))
}
