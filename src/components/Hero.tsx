import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile'
import { useScrollVar } from '../hooks/useScrollVar'
import { clamp } from '../lib/motion'
import { delay } from '../lib/style'
import { Clock } from './Clock'
import { Icon } from './Icon'
import { Portrait } from './Portrait'
import { SplitText } from './SplitText'
import './Hero.css'

/* hero starts at the top of the page, where raw progress is ~0.5 */
const exitProgress = (p: number) => clamp((p - 0.5) * 2)

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [ready, setReady] = useState(false)
  useScrollVar(ref, '--exit', exitProgress, 0)

  // start the entrance once the display face is ready, so letters don't reflow mid-animation
  useEffect(() => {
    let done = false
    const go = () => {
      if (!done) {
        done = true
        setReady(true)
      }
    }
    document.fonts?.ready.then(go)
    const t = window.setTimeout(go, 1200)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section id="top" ref={ref} className={`hero ${ready ? 'is-in' : ''}`} aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__meta">
          <p className="label hero__fade" style={delay(200)}>
            Portfolio <span className="hero__sep">/</span> 2026
          </p>
          <p className="label hero__fade hero__place" style={delay(300)}>
            {profile.location} <span className="hero__sep">—</span> <Clock timeZone={profile.timeZone} /> EAT
          </p>
        </div>

        <h1 id="hero-title" className="hero__title display">
          <span className="hero__line hero__line--first">
            <SplitText text={profile.firstName} delay={120} stagger={45} />
          </span>
          <span className="hero__line hero__line--last">
            <SplitText text={profile.lastName} delay={360} stagger={34} />
          </span>
        </h1>

        <div className="hero__portrait">
          <Portrait eager={ready} />
        </div>

        <div className="hero__foot">
          <p className="hero__role hero__fade" style={delay(900)}>
            <span className="label label--ink">{profile.title}</span>
            <span className="hero__focus">{profile.focus}</span>
          </p>
          <p className="hero__intro hero__fade" style={delay(1000)}>
            {profile.intro}
          </p>
          <div className="hero__actions hero__fade" style={delay(1100)}>
            <a href="#work" className="btn btn--down">
              Selected work <Icon name="arrowDown" className="btn__icon" />
            </a>
            <p className="hero__status label">
              <span className="hero__dot" aria-hidden="true" />
              {profile.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
