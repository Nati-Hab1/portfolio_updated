import { prefersReducedMotion } from './motion'

/*
 * Loading screen controller. The markup and styles live inline in index.html
 * so the screen paints before any bundle arrives; this module tracks what the
 * page actually needs and lifts the screen the moment it's ready.
 *
 *   app mounted  → 55%
 *   fonts loaded → +30%
 *   page loaded  → +15%  (window `load`: stylesheets, eager images)
 */

/** never hold the page longer than this, whatever is still loading */
const MAX_MS = 3000
/** …and never flash the screen for less than this */
const MIN_MS = 650
/** time for the exit before the screen is removed (matches the CSS) */
const EXIT_MS = 1000

let resolveReady: () => void = () => {}

/** Resolves when the loader begins to lift — the cue for the hero entrance. */
export const appReady = new Promise<void>((resolve) => {
  resolveReady = resolve
})

declare global {
  interface Window {
    __loaderFailsafe?: number
  }
}

export function runLoader() {
  const el = document.getElementById('loader')
  const root = document.documentElement
  if (!el) {
    root.classList.remove('is-loading')
    resolveReady()
    return
  }
  window.clearTimeout(window.__loaderFailsafe)

  const count = el.querySelector<HTMLElement>('.loader__count')
  const line = el.querySelector<HTMLElement>('.loader__line i')
  const started = performance.now()
  const reduced = prefersReducedMotion()
  let target = 0.55
  let shown = 0
  let done = false

  const fonts = (document.fonts?.ready ?? Promise.resolve()).then(() => {
    target += 0.3
  })
  const page =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }))
  const loaded = Promise.all([fonts, page.then(() => (target += 0.15))])
  const timeout = new Promise<void>((r) => setTimeout(r, MAX_MS))
  Promise.race([loaded, timeout]).then(() => {
    target = 1
  })

  const finish = () => {
    done = true
    el.classList.add('is-done')
    root.classList.remove('is-loading')
    resolveReady()
    window.setTimeout(() => el.remove(), reduced ? 300 : EXIT_MS)
  }

  const tick = () => {
    if (done) return
    // the counter eases toward real progress, so it never jumps or stalls at 99
    shown += (Math.min(1, target) - shown) * (reduced ? 1 : 0.14)
    if (target >= 1 && shown > 0.995) shown = 1
    if (count) count.textContent = String(Math.round(shown * 100)).padStart(3, '0')
    line?.style.setProperty('--progress', shown.toFixed(3))
    if (shown >= 1 && performance.now() - started >= (reduced ? 0 : MIN_MS)) {
      finish()
      return
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
