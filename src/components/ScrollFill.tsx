import { useRef } from 'react'
import { useScrollVar } from '../hooks/useScrollVar'
import { clamp } from '../lib/motion'
import { vars } from '../lib/style'
import './ScrollFill.css'

interface ScrollFillProps {
  text: string
  /** words (exact, punctuation included) to set in italic accent */
  emphasis?: string[]
  as?: 'p' | 'h2' | 'h3'
  className?: string
}

/* fill runs while the block travels from the lower to the upper part of the viewport */
const fillProgress = (p: number) => clamp((p - 0.18) / 0.42)

/** A statement whose words ink in, one after another, as you scroll. */
export function ScrollFill({ text, emphasis = [], as: Tag = 'p', className = '' }: ScrollFillProps) {
  const ref = useRef<HTMLElement>(null)
  useScrollVar(ref, '--p', fillProgress)
  const words = text.split(' ')

  return (
    <Tag ref={ref as never} className={`scroll-fill ${className}`} style={vars({ '--n': words.length })}>
      {words.map((word, i) => (
        <span key={i} className={`scroll-fill__word ${emphasis.includes(word) ? 'is-em' : ''}`} style={vars({ '--i': i })}>
          {word}{' '}
        </span>
      ))}
    </Tag>
  )
}
