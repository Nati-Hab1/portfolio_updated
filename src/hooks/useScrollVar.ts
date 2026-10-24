import { useEffect, type RefObject } from 'react'
import { onScrollFrame, prefersReducedMotion, viewProgress } from '../lib/motion'

const identity = (p: number) => p

/**
 * Writes the element's scroll progress (0 → 1) to a CSS custom property,
 * so scroll-linked effects live in CSS and never re-render React.
 * `map` and `measure` must be stable (module-level) functions.
 * With reduced motion the property is pinned to `restValue` instead of tracking scroll.
 */
export function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  name = '--p',
  map: (p: number) => number = identity,
  restValue = 1,
  measure: (el: Element) => number = viewProgress,
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.style.setProperty(name, String(restValue))
      return
    }
    let last = ''
    return onScrollFrame(() => {
      const value = map(measure(el)).toFixed(3)
      // unchanged values skip the style write — and the style recalculation it would cause
      if (value === last) return
      last = value
      el.style.setProperty(name, value)
    })
  }, [ref, name, map, restValue, measure])
}
