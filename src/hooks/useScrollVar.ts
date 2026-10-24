import { useEffect, type RefObject } from 'react'
import { onScrollFrame, prefersReducedMotion, viewProgress } from '../lib/motion'

const identity = (p: number) => p

/**
 * Writes the element's viewport progress (0 → 1) to a CSS custom property,
 * so scroll-linked effects live in CSS and never re-render React.
 * `map` must be a stable (module-level) function.
 * With reduced motion the property is pinned to `restValue` instead of tracking scroll.
 */
export function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  name = '--p',
  map: (p: number) => number = identity,
  restValue = 1,
) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.style.setProperty(name, String(restValue))
      return
    }
    return onScrollFrame(() => {
      el.style.setProperty(name, map(viewProgress(el)).toFixed(4))
    })
  }, [ref, name, map, restValue])
}
