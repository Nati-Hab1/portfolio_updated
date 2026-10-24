import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import { Raster, type ArtFn, type RasterOptions } from '../lib/raster'

interface RasterCanvasProps {
  /** generated artwork, or an image URL */
  source: ArtFn | string
  label: string
  className?: string
  options?: Partial<RasterOptions>
  /** start the entrance sweep immediately instead of on scroll-in */
  eager?: boolean
}

/**
 * Line-raster canvas. Starts its entrance when scrolled into view, reacts to
 * the pointer, redraws on resize and theme change, and renders statically
 * when reduced motion is requested.
 */
export function RasterCanvas({ source, label, className, options, eager = false }: RasterCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = prefersReducedMotion()
    const opts = { ...options, ...(reduced ? { animate: false, interactive: false } : {}) }
    let raster: Raster | null = null
    let cancelled = false
    const cleanups: Array<() => void> = []

    const init = (src: ArtFn | HTMLImageElement) => {
      if (cancelled) return
      raster = new Raster(canvas, src, opts)
      raster.refresh()
      const r = raster

      const ro = new ResizeObserver(() => r.refresh())
      ro.observe(canvas)
      cleanups.push(() => ro.disconnect())

      // redraw with the new palette when the theme flips
      const mo = new MutationObserver(() => r.refresh())
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
      cleanups.push(() => mo.disconnect())

      if (eager || reduced) {
        r.start()
      } else {
        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              r.start()
              io.disconnect()
            }
          },
          { threshold: 0.2 },
        )
        io.observe(canvas)
        cleanups.push(() => io.disconnect())
      }

      // pointer lens — listen on the parent so overlays don't block it
      const host = canvas.parentElement ?? canvas
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return
        const rect = canvas.getBoundingClientRect()
        r.pointerMove(e.clientX - rect.left, e.clientY - rect.top)
      }
      const leave = () => r.pointerLeave()
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        host.removeEventListener('pointermove', move)
        host.removeEventListener('pointerleave', leave)
      })
    }

    // wait for the display font so generated lettering samples correctly — but never for long
    const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))])
    if (typeof source === 'string') {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => init(img)
      img.src = source
    } else {
      fontsReady.then(() => init(source))
    }

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      raster?.destroy()
    }
  }, [source, eager, options])

  return <canvas ref={ref} className={className} role="img" aria-label={label} />
}
