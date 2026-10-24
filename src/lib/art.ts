import type { IllustrationKind } from '../content/types'
import type { ArtFn } from './raster'

/*
 * Generated artwork for the line raster. Everything is drawn in light on black:
 * red = ink lines, green = accent lines, brightness = line thickness.
 * These are illustrations, not screenshots, and are labelled as such in the UI.
 */

const INK = (a: number) => `rgba(255,0,0,${a})`
const ACC = (a: number) => `rgba(0,255,0,${a})`

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: (a: number) => string, a0 = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color(a0))
  g.addColorStop(0.55, color(a0 * 0.55))
  g.addColorStop(1, color(0))
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
}

/** Portrait placeholder: initials set in the display serif over a soft halo. */
export const portrait =
  (initials: string): ArtFn =>
  (ctx, w, h) => {
    const s = Math.min(w, h)
    // atmospheric halo
    glow(ctx, w * 0.5, h * 0.42, s * 0.62, INK, 0.38)
    // horizon gradient at the base
    const g = ctx.createLinearGradient(0, h * 0.7, 0, h)
    g.addColorStop(0, INK(0))
    g.addColorStop(1, INK(0.5))
    ctx.fillStyle = g
    ctx.fillRect(0, h * 0.7, w, h * 0.3)
    // accent sun behind the letters
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    glow(ctx, w * 0.66, h * 0.3, s * 0.2, ACC, 0.95)
    ctx.restore()
    // initials
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = INK(1)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `italic 300 ${Math.round(s * 0.62)}px Cormorant, Georgia, serif`
    ctx.fillText(initials, w * 0.5, h * 0.5)
  }

/** MiniGit: a commit graph — main line, a feature branch, and a merge. */
const minigit: ArtFn = (ctx, w, h) => {
  glow(ctx, w * 0.5, h * 0.5, Math.max(w, h) * 0.6, INK, 0.16)
  const s = Math.min(w, h)
  const x0 = w / 2 - s * 0.2
  const x1 = w / 2 + s * 0.2
  const top = h * 0.12
  const bottom = h * 0.88
  const lw = Math.max(6, s * 0.03)
  ctx.lineCap = 'round'
  ctx.lineWidth = lw
  ctx.strokeStyle = INK(0.85)
  ctx.beginPath()
  ctx.moveTo(x0, top)
  ctx.lineTo(x0, bottom)
  ctx.stroke()

  // branch out and merge back
  const yOut = h * 0.3
  const yIn = h * 0.72
  ctx.strokeStyle = ACC(0.95)
  ctx.beginPath()
  ctx.moveTo(x0, yOut)
  ctx.bezierCurveTo(x0, yOut + h * 0.08, x1, yOut + h * 0.02, x1, yOut + h * 0.12)
  ctx.lineTo(x1, yIn - h * 0.12)
  ctx.bezierCurveTo(x1, yIn - h * 0.02, x0, yIn - h * 0.08, x0, yIn)
  ctx.stroke()

  const r = Math.max(9, s * 0.05)
  const node = (x: number, y: number, color: (a: number) => string) => {
    ctx.fillStyle = color(1)
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ;[0.18, yOut / h, 0.52, yIn / h, 0.84].forEach((t) => node(x0, h * t, INK))
  ;[0.44, 0.58].forEach((t) => node(x1, h * t, ACC))
}

/** Verba: two overlapping sound waves — Amharic and Tigrigna — and their shared middle. */
const verba: ArtFn = (ctx, w, h) => {
  const r = Math.min(w, h) * 0.3
  const cy = h * 0.5
  const ax = w * 0.5 - r * 0.55
  const bx = w * 0.5 + r * 0.55
  glow(ctx, ax, cy, r * 1.25, INK, 0.5)
  glow(ctx, bx, cy, r * 1.25, INK, 0.5)

  // the overlap, in accent
  ctx.save()
  ctx.globalCompositeOperation = 'source-over'
  ctx.beginPath()
  ctx.arc(ax, cy, r, 0, Math.PI * 2)
  ctx.clip()
  ctx.beginPath()
  ctx.arc(bx, cy, r, 0, Math.PI * 2)
  const g = ctx.createRadialGradient(w / 2, cy, 0, w / 2, cy, r)
  g.addColorStop(0, ACC(1))
  g.addColorStop(1, ACC(0.45))
  ctx.fillStyle = g
  ctx.fill()
  ctx.restore()

  // waveform band across the middle
  const bars = 46
  for (let i = 0; i < bars; i++) {
    const t = i / (bars - 1)
    const x = w * 0.08 + t * w * 0.84
    const env = Math.sin(t * Math.PI) ** 0.8
    const amp = (0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))) * env * h * 0.36
    ctx.fillStyle = INK(0.7)
    ctx.fillRect(x - 1.5, cy - amp / 2, 3, amp)
  }
}

/** Solar system: nested orbits, a sun, and a ringed planet. */
const orbits: ArtFn = (ctx, w, h) => {
  const cx = w * 0.5
  const cy = h * 0.5
  const s = Math.min(w, h)
  ctx.lineWidth = Math.max(2.5, s * 0.008)
  const radii = [0.16, 0.24, 0.33, 0.43, 0.56]
  radii.forEach((k, i) => {
    ctx.strokeStyle = INK(0.55 + i * 0.06)
    ctx.beginPath()
    ctx.ellipse(cx, cy, s * k * 1.25, s * k * 0.62, -0.18, 0, Math.PI * 2)
    ctx.stroke()
  })
  ctx.save()
  ctx.globalCompositeOperation = 'source-over'
  glow(ctx, cx, cy, s * 0.17, ACC, 1)
  ctx.restore()

  const planet = (k: number, a: number, pr: number) => {
    const x = cx + Math.cos(a) * s * k * 1.25 * Math.cos(-0.18) - Math.sin(a) * s * k * 0.62 * Math.sin(-0.18)
    const y = cy + Math.cos(a) * s * k * 1.25 * Math.sin(-0.18) + Math.sin(a) * s * k * 0.62 * Math.cos(-0.18)
    glow(ctx, x, y, s * pr, INK, 1)
    return { x, y }
  }
  planet(0.16, 2.2, 0.035)
  planet(0.24, 5.4, 0.045)
  planet(0.33, 0.7, 0.04)
  const saturn = planet(0.43, 3.6, 0.055)
  ctx.strokeStyle = INK(0.9)
  ctx.lineWidth = Math.max(2, s * 0.006)
  ctx.beginPath()
  ctx.ellipse(saturn.x, saturn.y, s * 0.1, s * 0.03, -0.35, 0, Math.PI * 2)
  ctx.stroke()
  planet(0.56, 1.3, 0.038)
}

export const illustrations: Record<Exclude<IllustrationKind, 'portrait'>, ArtFn> = { minigit, verba, orbits }
