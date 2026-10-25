import { clamp, lerp } from './motion'

/**
 * Choreography for the Work card stack — pure functions, no DOM.
 *
 * Phase 1 (convergence): cards start spread out like prints tossed on a
 * table and settle into the stack. Phase 2 (cycle): the front card drops
 * down and away while the card behind it rotates square and comes forward.
 * Both phases are driven by scroll position, so scrolling up reverses them.
 */

export interface Pose {
  /** offsets in card widths / heights */
  x: number
  y: number
  /** degrees */
  rot: number
  scale: number
  opacity: number
  /** 0–1 darkening of cards further back */
  dim: number
}

/*
 * Stack poses keyed by a card's position relative to the active card:
 * 0 = front, 1 / 2 = peeking behind (tilted left / right), 3 = hidden at the
 * back, negative = already passed (dropped below the stack, faded into shadow).
 * Values were measured from the reference recording.
 */
const KEYS: [number, Pose][] = [
  [-2, { x: 0.03, y: 1.05, rot: 6, scale: 0.86, opacity: 0, dim: 0.6 }],
  [-1, { x: 0.02, y: 0.82, rot: 5, scale: 0.9, opacity: 0.32, dim: 0.45 }],
  [-0.5, { x: 0.015, y: 0.42, rot: 4, scale: 0.95, opacity: 1, dim: 0.12 }],
  [0, { x: 0, y: 0, rot: 0, scale: 1, opacity: 1, dim: 0 }],
  [1, { x: -0.1, y: -0.03, rot: -7, scale: 0.96, opacity: 0.9, dim: 0.26 }],
  [2, { x: 0.105, y: -0.005, rot: 8, scale: 0.93, opacity: 0.72, dim: 0.4 }],
  [3, { x: 0.02, y: -0.04, rot: 2, scale: 0.88, opacity: 0, dim: 0.6 }],
]

function mix(a: Pose, b: Pose, t: number): Pose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    rot: lerp(a.rot, b.rot, t),
    scale: lerp(a.scale, b.scale, t),
    opacity: lerp(a.opacity, b.opacity, t),
    dim: lerp(a.dim, b.dim, t),
  }
}

export function stackPose(rel: number): Pose {
  const r = clamp(rel, KEYS[0][0], KEYS[KEYS.length - 1][0])
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [r0, p0] = KEYS[i]
    const [r1, p1] = KEYS[i + 1]
    if (r <= r1) return mix(p0, p1, (r - r0) / (r1 - r0))
  }
  return KEYS[KEYS.length - 1][1]
}

/* the scattered layout the cards start from — hand-placed so it reads as casual, not random */
const SPREAD: Omit<Pose, 'opacity' | 'dim'>[] = [
  { x: -0.05, y: 0.06, rot: -4, scale: 0.9 },
  { x: 0.95, y: -0.16, rot: 9, scale: 0.84 },
  { x: -1.0, y: -0.12, rot: -11, scale: 0.84 },
  { x: 1.85, y: 0.14, rot: 14, scale: 0.78 },
  { x: -1.9, y: 0.2, rot: -15, scale: 0.78 },
  { x: 0.4, y: 0.42, rot: 6, scale: 0.72 },
  { x: -0.95, y: 0.5, rot: -7, scale: 0.7 },
]

export function spreadPose(index: number, narrow: boolean): Pose {
  const base = SPREAD[index % SPREAD.length]
  // on phones the spread is tighter so cards stay mostly on screen
  const k = narrow ? 0.42 : 1
  return { x: base.x * k, y: base.y * (narrow ? 0.7 : 1), rot: base.rot, scale: base.scale, opacity: 1, dim: 0.15 }
}

export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Linear scroll progress → active card position. Each card dwells for a
 * moment before the next swap eases in, like the reference.
 */
export function dwell(q: number, hold = 0.34): number {
  const k = Math.floor(q)
  const f = q - k
  return k + easeInOutCubic(clamp((f - hold / 2) / (1 - hold)))
}

/** Pose of card `index` given convergence (0–1) and active position `t`. */
export function cardPose(index: number, converge: number, t: number, narrow: boolean): Pose {
  const stacked = stackPose(index - t)
  if (converge >= 1) return stacked
  // cards arrive in a slight sequence, front card first
  const local = easeInOutCubic(clamp(converge * 1.3 - index * 0.06))
  return mix(spreadPose(index, narrow), stacked, local)
}
