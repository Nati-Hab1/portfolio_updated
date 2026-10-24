import { useEffect } from 'react'

/**
 * Adds `.is-in` to every [data-reveal] and .line-mask element (and any element
 * with [data-reveal-group]) the first time it scrolls into view.
 */
export function useReveals() {
  useEffect(() => {
    // the `js` class itself is set by the inline script in index.html, before first paint
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group], .line-mask')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
