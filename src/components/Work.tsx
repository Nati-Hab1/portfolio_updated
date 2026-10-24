import { useCallback, useEffect, useState } from 'react'
import { archive, projects } from '../content/projects'
import { delay } from '../lib/style'
import { Icon } from './Icon'
import { Marquee } from './Marquee'
import { ProjectDialog } from './ProjectDialog'
import { ProjectStack } from './ProjectStack'
import { SectionHead } from './SectionHead'
import './Work.css'

const HASH_PREFIX = '#project/'

function slugFromHash() {
  return location.hash.startsWith(HASH_PREFIX) ? location.hash.slice(HASH_PREFIX.length) : null
}

export function Work() {
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  // deep links: #project/<slug> opens that case study
  useEffect(() => {
    const sync = () => {
      const slug = slugFromHash()
      setOpenSlug(slug && projects.some((p) => p.slug === slug) ? slug : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const open = useCallback((slug: string) => {
    history.replaceState(null, '', `${HASH_PREFIX}${slug}`)
    setOpenSlug(slug)
  }, [])

  const close = useCallback(() => {
    history.replaceState(null, '', '#work')
    setOpenSlug(null)
  }, [])

  const current = openSlug ? projects.findIndex((p) => p.slug === openSlug) : -1

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <Marquee words={['Selected work', 'Selected work']} />

      <div className="container work__inner">
        <SectionHead index="02" label="Work" aside={`${projects.length} featured · ${archive.length} more`} id="work-title" />

        <div className="work__intro">
          <p className="work__lede" data-reveal>
            Things I’ve built at university and on my own — from systems code to full-stack products.
          </p>
          <p className="label work__hint" data-reveal style={delay(120)}>
            Keep scrolling to deal the cards · select one for the full case
          </p>
        </div>
      </div>

      <ProjectStack projects={projects} onOpen={open} />

      <div className="container">
        <div className="archive">
          <h3 className="label label--ink archive__title" data-reveal>
            Also built
          </h3>
          <ul className="archive__list">
            {archive.map((item, i) => (
              <li key={item.name} className="archive__item" data-reveal style={delay(i * 50)}>
                <span className="archive__name">{item.name}</span>
                <span className="archive__note">{item.note}</span>
                <span className="archive__stack label">{item.stack}</span>
                <span className="archive__year label">{item.year}</span>
                <span className="archive__links">
                  <a href={item.repo} target="_blank" rel="noreferrer" className="archive__link">
                    Code<span className="sr-only"> for {item.name} (opens in a new tab)</span>
                    <Icon name="arrowUpRight" width={14} height={14} />
                  </a>
                  {item.live && (
                    <a href={item.live} target="_blank" rel="noreferrer" className="archive__link">
                      Live<span className="sr-only"> site for {item.name} (opens in a new tab)</span>
                      <Icon name="arrowUpRight" width={14} height={14} />
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProjectDialog
        project={current >= 0 ? projects[current] : null}
        index={current}
        total={projects.length}
        onClose={close}
        onNavigate={(dir) => open(projects[(current + dir + projects.length) % projects.length].slug)}
      />
    </section>
  )
}
