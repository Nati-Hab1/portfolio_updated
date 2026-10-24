import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Project } from '../content/types'
import { prefersReducedMotion } from '../lib/motion'
import { delay } from '../lib/style'
import { Icon } from './Icon'
import { MediaView } from './MediaView'
import './ProjectDialog.css'

interface ProjectDialogProps {
  project: Project | null
  index: number
  total: number
  onClose: () => void
  onNavigate: (dir: 1 | -1) => void
}

const CLOSE_MS = 320

export function ProjectDialog({ project, index, total, onClose, onNavigate }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const [shown, setShown] = useState<Project | null>(project)
  const returnFocus = useRef<Element | null>(null)
  const scroller = useRef<HTMLDivElement>(null)

  // keep the last project rendered while the close animation plays
  if (project && project !== shown) setShown(project)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) {
      returnFocus.current = document.activeElement
      dialog.showModal()
      dialog.querySelector<HTMLButtonElement>('[data-close]')?.focus()
      document.body.style.overflow = 'hidden'
    }
    if (!project && dialog.open) {
      dialog.close()
      document.body.style.overflow = ''
    }
  }, [project])

  // new project → start at the top
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [project?.slug])

  const requestClose = () => {
    if (closing) return
    const finish = () => {
      setClosing(false)
      ref.current?.close()
      document.body.style.overflow = ''
      onClose()
      ;(returnFocus.current as HTMLElement | null)?.focus?.({ preventScroll: true })
    }
    if (prefersReducedMotion()) return finish()
    setClosing(true)
    window.setTimeout(finish, CLOSE_MS)
  }

  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) requestClose()
  }

  const p = shown
  return (
    <dialog
      ref={ref}
      className={`project-dialog ${closing ? 'is-closing' : ''}`}
      aria-labelledby="project-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        requestClose()
      }}
      onClick={onBackdrop}
    >
      {p && (
        <div className="project-dialog__panel" key={p.slug}>
          <header className="project-dialog__bar">
            <p className="label">
              <span className="project-dialog__count">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
              <span className="project-dialog__crumb"> — {p.kicker}</span>
            </p>
            <div className="project-dialog__nav">
              <button type="button" className="icon-btn" onClick={() => onNavigate(-1)} aria-label="Previous project">
                <Icon name="arrowUp" style={{ transform: 'rotate(-90deg)' }} />
              </button>
              <button type="button" className="icon-btn" onClick={() => onNavigate(1)} aria-label="Next project">
                <Icon name="arrowUp" style={{ transform: 'rotate(90deg)' }} />
              </button>
              <button type="button" className="icon-btn icon-btn--solid" onClick={requestClose} aria-label="Close project" data-close>
                <Icon name="close" />
              </button>
            </div>
          </header>

          <div className="project-dialog__scroll" ref={scroller}>
            <div className="project-dialog__grid">
              <div className="project-dialog__content">
                <p className="label project-dialog__meta d-in" style={delay(60)}>
                  {p.year} · {p.context}
                </p>
                <h3 id="project-dialog-title" className="project-dialog__title display d-in" style={delay(100)}>
                  {p.name}
                </h3>
                <p className="project-dialog__summary d-in" style={delay(160)}>
                  {p.summary}
                </p>

                <div className="project-dialog__links d-in" style={delay(220)}>
                  <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                    Source code <Icon name="github" className="btn__icon" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {p.live && (
                    <a className="btn btn--ghost" href={p.live} target="_blank" rel="noreferrer">
                      Live site <Icon name="arrowUpRight" className="btn__icon" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>

                <section className="project-dialog__block d-in" style={delay(260)}>
                  <h4 className="label label--ink">Overview</h4>
                  <p>{p.overview}</p>
                </section>

                <section className="project-dialog__block d-in" style={delay(300)}>
                  <h4 className="label label--ink">What it does</h4>
                  <ol className="project-dialog__features">
                    {p.features.map((f, i) => (
                      <li key={i}>
                        <span className="label">{String(i + 1).padStart(2, '0')}</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                {p.role && (
                  <section className="project-dialog__block d-in" style={delay(340)}>
                    <h4 className="label label--ink">My role</h4>
                    <p>{p.role}</p>
                  </section>
                )}

                <section className="project-dialog__block d-in" style={delay(380)}>
                  <h4 className="label label--ink">Built with</h4>
                  <ul className="chips">
                    {p.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className={`project-dialog__media ${p.gallery ? 'has-gallery' : ''}`}>
                {(p.gallery ?? [p.cover]).map((m, i) => (
                  <div key={i} className="project-dialog__shot d-in" style={delay(120 + i * 90)}>
                    <MediaView media={m} eager />
                  </div>
                ))}
                {p.cover.kind === 'illustration' && (
                  <p className="label project-dialog__note">Command-line project — the artwork is an illustration, not a screenshot.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
