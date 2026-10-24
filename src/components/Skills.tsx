import { useRef } from 'react'
import { skills } from '../content/background'
import { useScrollVar } from '../hooks/useScrollVar'
import { clamp } from '../lib/motion'
import { delay, vars } from '../lib/style'
import { SectionHead } from './SectionHead'
import './Skills.css'

/* rows assemble while the list travels through the lower half of the viewport */
const assemble = (p: number) => clamp((p - 0.08) / 0.42)

export function Skills() {
  const listRef = useRef<HTMLOListElement>(null)
  useScrollVar(listRef, '--p', assemble)

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead index="03" label="Skills" aside="Verified in my repositories" id="skills-title" />

        <div className="skills__layout">
          <p className="skills__lede" data-reveal>
            A toolkit shaped by coursework and shipped projects — <em>systems first</em>, then the web, mobile, and data.
          </p>

          <ol className="skills__list" ref={listRef}>
            {skills.map((group, i) => (
              <li key={group.title} className="skills__row" data-reveal style={{ ...delay(i * 70), ...vars({ '--i': i }) }}>
                <span className="skills__index label">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="skills__title">{group.title}</h3>
                <p className="skills__note">{group.note}</p>
                <ul className="skills__items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
