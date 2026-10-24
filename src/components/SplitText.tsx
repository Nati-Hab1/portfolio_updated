import type { CSSProperties } from 'react'

interface SplitTextProps {
  text: string
  /** delay before the first character, ms */
  delay?: number
  /** delay between characters, ms */
  stagger?: number
  className?: string
}

/**
 * Splits text into characters that rise in sequence once an ancestor gets `.is-in`.
 * Screen readers get the intact string; the animated characters are hidden from them.
 */
export function SplitText({ text, delay = 0, stagger = 32, className = '' }: SplitTextProps) {
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="split__char" aria-hidden="true" style={{ '--d': delay + i * stagger, '--ci': i } as CSSProperties}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  )
}
