import { profile } from '../content/profile'
import { portrait } from '../lib/art'
import { RasterCanvas } from './RasterCanvas'
import './Portrait.css'

/*
 * ────────────────────────────────────────────────────────────────
 *  PORTRAIT
 *  The photo comes from `portrait` in src/content/profile.ts
 *  (file in /public). Set it to null to fall back to the designed
 *  line-raster placeholder with initials.
 * ────────────────────────────────────────────────────────────────
 */

const placeholderArt = portrait(profile.initials)
const rasterOptions = { gap: 5, step: 3, lens: 140 }

interface PortraitProps {
  className?: string
  eager?: boolean
}

export function Portrait({ className = '', eager = false }: PortraitProps) {
  const photo = profile.portrait
  return (
    <figure className={`portrait ${className}`}>
      <div className="portrait__frame">
        {photo ? (
          // above the fold: load eagerly and at high priority so the loader can wait for it
          <img className="portrait__photo" src={photo} alt={`Portrait of ${profile.fullName}`} width={720} height={902} decoding="async" fetchPriority="high" />
        ) : (
          <RasterCanvas
            className="portrait__canvas"
            source={placeholderArt}
            label={`Portrait placeholder showing the initials ${profile.initials}`}
            options={rasterOptions}
            eager={eager}
          />
        )}
        <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
      </div>
      <figcaption className="portrait__caption label">
        {photo ? (
          <span>Fig. 01 — {profile.fullName}</span>
        ) : (
          <>
            <span>Fig. 01 — Portrait</span>
            <span className="portrait__tag">Placeholder</span>
          </>
        )}
      </figcaption>
    </figure>
  )
}
