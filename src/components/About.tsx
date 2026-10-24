import { about, profile } from '../content/profile'
import { delay } from '../lib/style'
import { ScrollFill } from './ScrollFill'
import { SectionHead } from './SectionHead'
import './About.css'

const facts = [
  { k: 'Studying', v: 'BSc Software Engineering, Addis Ababa University' },
  { k: 'Stream', v: 'Artificial Intelligence · 4th year' },
  { k: 'Builds', v: 'Web platforms, Flutter apps, C++ & Python tools' },
  { k: 'Based in', v: profile.location },
  { k: 'Off-screen', v: 'Table tennis & video games' },
]

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead index="01" label="About" aside="Who’s building this" id="about-title" />

        <ScrollFill className="about__lead" text={about.lead} emphasis={['neat,', 'working', 'program']} />

        <div className="about__grid">
          <div className="about__cloud" aria-label="Interests" role="list">
            {about.interests.map((item, i) => (
              <span key={item.word} role="listitem" className={`about__word about__word--${item.size}`} data-reveal style={delay(i * 70)}>
                {item.word}
              </span>
            ))}
          </div>

          <div className="about__body">
            {about.paragraphs.map((text, i) => (
              <p key={i} data-reveal style={delay(i * 90)}>
                {text}
              </p>
            ))}

            <dl className="about__facts" data-reveal style={delay(200)}>
              {facts.map((f) => (
                <div key={f.k} className="about__fact">
                  <dt className="label">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
