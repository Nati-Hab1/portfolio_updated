import { useRef } from 'react'
import { figures, path } from '../content/background'
import { useScrollVar } from '../hooks/useScrollVar'
import { clamp } from '../lib/motion'
import { delay } from '../lib/style'
import { CountUp } from './CountUp'
import { SectionHead } from './SectionHead'
import './Path.css'

/* the timeline fills while the list crosses the middle of the viewport */
const fill = (p: number) => clamp((p - 0.2) / 0.55)

export function Path() {
  const listRef = useRef<HTMLOListElement>(null)
  useScrollVar(listRef, '--p', fill)

  return (
    <section id="path" className="section path" aria-labelledby="path-title">
      <div className="container">
        <SectionHead index="04" label="Path" aside="Education & milestones" id="path-title" />

        <ol className="path__list" ref={listRef}>
          {path.map((entry, i) => (
            <li key={entry.title} className="path__item" data-reveal style={delay(i * 100)}>
              <p className="path__period">{entry.period}</p>
              <div className="path__body">
                <h3 className="path__title">{entry.title}</h3>
                <p className="label path__place">{entry.place}</p>
                <p className="path__text">{entry.body}</p>
                {entry.points && (
                  <ul className="path__points">
                    {entry.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <ul className="figures" aria-label="In numbers">
          {figures.map((f, i) => (
            <li key={f.label} className="figure" data-reveal style={delay(i * 120)}>
              <CountUp className="figure__value" value={f.value} />
              <span className="figure__label label">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
