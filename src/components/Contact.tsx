import { useRef, useState } from 'react'
import { profile } from '../content/profile'
import { useScrollVar } from '../hooks/useScrollVar'
import { clamp, enterProgress } from '../lib/motion'
import { delay } from '../lib/style'
import { Icon, type IconName } from './Icon'
import { SplitText } from './SplitText'
import './Contact.css'

const YEAR = new Date().getFullYear()

/* the band finishes widening once it is ~35% of the way into view */
const bandProgress = (p: number) => clamp(p / 0.35)

const channels: { label: string; value: string; href: string; icon: IconName; external?: boolean }[] = [
  { label: 'GitHub', value: '@Nati-Hab1', href: profile.links.github, icon: 'github', external: true },
  { label: 'LinkedIn', value: 'Natnael Habteselassie', href: profile.links.linkedin, icon: 'linkedin', external: true },
  { label: 'WhatsApp', value: 'Message me', href: profile.links.whatsapp, icon: 'message', external: true },
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  useScrollVar(ref, '--enter', bandProgress)
  useScrollVar(footerRef, '--rise', undefined, 1, enterProgress)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" ref={ref} className="contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <div className="contact__top">
          <p className="label contact__label" data-reveal="fade">
            <span className="contact__index">(05)</span> Contact
          </p>
          <p className="label contact__status" data-reveal="fade">
            <span className="contact__dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        <h2 id="contact-title" className="contact__title display">
          <span className="line-mask">
            <span>Have an idea,</span>
          </span>
          <span className="line-mask" style={delay(120)}>
            <span>
              a role, or a <em>problem?</em>
            </span>
          </span>
        </h2>

        <div className="contact__grid">
          <div className="contact__mail" data-reveal>
            <p className="label">Write to me</p>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact__mail-actions">
              <a className="btn contact__btn" href={`mailto:${profile.email}`}>
                Send an email <Icon name="mail" className="btn__icon" />
              </a>
              <button type="button" className="btn btn--ghost contact__btn contact__btn--ghost" onClick={copy}>
                {copied ? 'Copied' : 'Copy address'} <Icon name={copied ? 'check' : 'copy'} className="btn__icon" />
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          <ul className="contact__channels">
            {channels.map((c, i) => (
              <li key={c.label} data-reveal style={delay(i * 80)}>
                <a href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noreferrer' : undefined} className="contact__channel">
                  <Icon name={c.icon} className="contact__channel-icon" />
                  <span className="contact__channel-label">{c.label}</span>
                  <span className="contact__channel-value">{c.value}</span>
                  <Icon name="arrowUpRight" className="contact__channel-arrow" />
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li data-reveal style={delay(channels.length * 80)}>
              {profile.resume ? (
                <a href={profile.resume} className="contact__channel" download>
                  <Icon name="arrowDown" className="contact__channel-icon" />
                  <span className="contact__channel-label">Résumé</span>
                  <span className="contact__channel-value">Download PDF</span>
                  <Icon name="arrowUpRight" className="contact__channel-arrow" />
                </a>
              ) : (
                // placeholder until a PDF is added via `resume` in src/content/profile.ts
                <p className="contact__channel contact__channel--soon">
                  <Icon name="arrowDown" className="contact__channel-icon" />
                  <span className="contact__channel-label">Résumé</span>
                  <span className="contact__channel-value">Coming soon</span>
                  <span className="contact__soon-tag label">Soon</span>
                </p>
              )}
            </li>
          </ul>
        </div>
      </div>

      <footer className="footer" ref={footerRef}>
        <div className="container">
          <p className="footer__name display">
            <SplitText text={profile.firstName} stagger={55} />
          </p>
          <div className="footer__row">
            <p className="label">© {YEAR} {profile.fullName}</p>
            <p className="label footer__made">Designed & built by hand — React, CSS, canvas</p>
            <a href="#top" className="footer__top label">
              Back to top
              <span className="footer__top-icon">
                <Icon name="arrowUp" width={16} height={16} />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}
