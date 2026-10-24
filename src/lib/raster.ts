import { clamp, easeOutCubic, lerp } from './motion'

/**
 * Draws "ink" into a black canvas, in CSS pixels.
 * Red channel = ink lines, green channel = accent lines.
 */
export type ArtFn = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

export interface RasterOptions {
  /** distance between vertical lines, CSS px */
  gap: number
  /** vertical sample size, CSS px */
  step: number
  /** thickest line as a fraction of the gap */
  weight: number
  /** pointer lens radius, CSS px */
  lens: number
  interactive: boolean
  animate: boolean
}

const defaults: RasterOptions = { gap: 6, step: 3, weight: 0.92, lens: 120, interactive: true, animate: true }
const SAMPLE_SCALE = 0.5

/**
 * A line-scan renderer: an image or generated artwork becomes a field of
 * vertical lines whose thickness follows the source brightness. The pointer
 * bends the lines like a lens. Rendering is on demand — the loop sleeps as
 * soon as nothing is moving.
 */
export class Raster {
  private ctx: CanvasRenderingContext2D
  private opts: RasterOptions
  private w = 0
  private h = 0
  private cols = 0
  private rows = 0
  private ink = new Float32Array(0)
  private acc = new Float32Array(0)
  private inkColor = '#000'
  private accColor = '#000'
  private intro = 0
  private introStart = 0
  private started = false
  private pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 }
  private raf = 0
  private destroyed = false
  private canvas: HTMLCanvasElement
  private source: ArtFn | HTMLImageElement

  constructor(canvas: HTMLCanvasElement, source: ArtFn | HTMLImageElement, options: Partial<RasterOptions> = {}) {
    this.canvas = canvas
    this.source = source
    this.ctx = canvas.getContext('2d')!
    this.opts = { ...defaults, ...options }
    if (!this.opts.animate) this.intro = 1
  }

  setSource(source: ArtFn | HTMLImageElement) {
    this.source = source
    this.build()
    this.draw()
  }

  /** Re-measure, re-sample and redraw. Call on resize and theme change. */
  refresh() {
    const style = getComputedStyle(this.canvas)
    this.inkColor = style.getPropertyValue('--raster').trim() || '#222'
    this.accColor = style.getPropertyValue('--raster-accent').trim() || this.inkColor
    this.build()
    this.draw()
  }

  /** Begin the entrance sweep (idempotent). */
  start() {
    if (this.started) return
    this.started = true
    this.introStart = performance.now()
    this.loop()
  }

  pointerMove(x: number, y: number) {
    if (!this.opts.interactive) return
    const p = this.pointer
    if (p.target === 0) {
      p.x = x
      p.y = y
    }
    p.tx = x
    p.ty = y
    p.target = 1
    this.loop()
  }

  pointerLeave() {
    this.pointer.target = 0
    this.loop()
  }

  destroy() {
    this.destroyed = true
    cancelAnimationFrame(this.raf)
  }

  private build() {
    const rect = this.canvas.getBoundingClientRect()
    this.w = Math.max(1, Math.round(rect.width))
    this.h = Math.max(1, Math.round(rect.height))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.canvas.width = Math.round(this.w * dpr)
    this.canvas.height = Math.round(this.h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const { gap, step } = this.opts
    this.cols = Math.floor(this.w / gap)
    this.rows = Math.ceil(this.h / step)

    // sample the source at half resolution
    const sw = Math.max(1, Math.round(this.w * SAMPLE_SCALE))
    const sh = Math.max(1, Math.round(this.h * SAMPLE_SCALE))
    const off = document.createElement('canvas')
    off.width = sw
    off.height = sh
    const o = off.getContext('2d', { willReadFrequently: true })!
    o.fillStyle = '#000'
    o.fillRect(0, 0, sw, sh)

    const isImage = this.source instanceof HTMLImageElement
    if (isImage) {
      drawCover(o, this.source as HTMLImageElement, sw, sh)
    } else {
      o.save()
      o.scale(SAMPLE_SCALE, SAMPLE_SCALE)
      o.globalCompositeOperation = 'lighter'
      ;(this.source as ArtFn)(o, this.w, this.h)
      o.restore()
    }

    const data = o.getImageData(0, 0, sw, sh).data
    const n = this.cols * this.rows
    this.ink = new Float32Array(n)
    this.acc = new Float32Array(n)
    // photos: dark pixels carry ink on light paper; on charcoal, light pixels do
    const darkTheme = document.documentElement.dataset.theme === 'dark'
    const offsetX = (this.w - this.cols * gap) / 2 + gap / 2

    for (let c = 0; c < this.cols; c++) {
      const sx = Math.min(sw - 1, Math.floor((offsetX + c * gap) * SAMPLE_SCALE))
      for (let r = 0; r < this.rows; r++) {
        const sy = Math.min(sh - 1, Math.floor((r * step + step / 2) * SAMPLE_SCALE))
        const i = (sy * sw + sx) * 4
        const k = r * this.cols + c
        if (isImage) {
          const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
          this.ink[k] = darkTheme ? lum : 1 - lum
        } else {
          this.ink[k] = data[i] / 255
          this.acc[k] = data[i + 1] / 255
        }
      }
    }
  }

  private loop = () => {
    if (this.raf || this.destroyed) return
    this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (now: number) => {
    this.raf = 0
    const p = this.pointer
    let moving = false

    if (this.started && this.intro < 1) {
      this.intro = clamp((now - this.introStart) / 1600)
      moving = true
    }

    p.power = lerp(p.power, p.target, 0.08)
    p.x = lerp(p.x, p.tx, 0.14)
    p.y = lerp(p.y, p.ty, 0.14)
    if (Math.abs(p.power - p.target) > 0.002 || Math.abs(p.x - p.tx) > 0.3 || Math.abs(p.y - p.ty) > 0.3) {
      moving = true
    } else {
      p.power = p.target
    }

    this.draw()
    if (moving) this.loop()
  }

  private draw() {
    const { ctx, cols, rows, w, h } = this
    const { gap, step, weight, lens } = this.opts
    ctx.clearRect(0, 0, w, h)
    if (!this.started && this.opts.animate) return

    const offsetX = (w - cols * gap) / 2 + gap / 2
    const maxW = gap * weight
    const p = this.pointer
    const power = p.power
    const lens2 = lens * lens
    const center = cols / 2

    for (let pass = 0; pass < 2; pass++) {
      const field = pass === 0 ? this.ink : this.acc
      ctx.fillStyle = pass === 0 ? this.inkColor : this.accColor
      ctx.beginPath()
      for (let c = 0; c < cols; c++) {
        // columns sweep in from the centre outward
        const delay = Math.abs(c - center) / cols
        const e = easeOutCubic(clamp((this.intro - delay * 0.55) / 0.45))
        if (e <= 0) continue
        const baseX = offsetX + c * gap
        const lift = (1 - e) * 24
        for (let r = 0; r < rows; r++) {
          const v = field[r * cols + c]
          if (v < 0.04) continue
          const y = r * step
          let x = baseX
          let lw = v * maxW * e
          if (power > 0.001) {
            const dx = x - p.x
            const dy = y - p.y
            const f = Math.exp(-(dx * dx + dy * dy) / lens2) * power
            // lines part around the pointer and thin out under it
            x += Math.sign(dx) * f * gap * 2.2
            lw *= 1 - f * 0.55
          }
          if (lw < 0.25) continue
          ctx.rect(x - lw / 2, y + lift, lw, step - 0.6)
        }
      }
      ctx.fill()
    }
  }
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
  const ir = img.naturalWidth / img.naturalHeight
  const r = w / h
  let sw = img.naturalWidth
  let sh = img.naturalHeight
  let sx = 0
  let sy = 0
  if (ir > r) {
    sw = sh * r
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = sw / r
    sy = (img.naturalHeight - sh) * 0.3
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
}
