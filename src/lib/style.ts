import type { CSSProperties } from 'react'

/** Inline custom properties, e.g. `style={vars({ '--d': 120 })}`. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties

/** Shorthand for a reveal delay in ms. */
export const delay = (ms: number) => vars({ '--d': ms })
