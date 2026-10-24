import { profile } from '../content/profile'
import { portrait } from '../lib/art'
import { RasterCanvas } from './RasterCanvas'
import './Portrait.css'

/*
 * ────────────────────────────────────────────────────────────────
 *  PHOTO PLACEHOLDER
 *  To use a real photo, set `portrait` in src/content/profile.ts
 *  (e.g. `${import.meta.env.BASE_URL}portrait.webp`, file in /public).
 *  The same frame then renders your photo through the line raster.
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
        <RasterCanvas
          className="portrait__canvas"
          source={photo ?? placeholderArt}
          label={photo ? `Portrait of ${profile.fullName}` : `Portrait placeholder showing the initials ${profile.initials}`}
          options={rasterOptions}
          eager={eager}
        />
        <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
      </div>
      <figcaption className="portrait__caption label">
        {photo ? (
          <span>{profile.fullName}</span>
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
