import type { Media } from '../content/types'
import { illustrations } from '../lib/art'
import { RasterCanvas } from './RasterCanvas'
import './MediaView.css'

interface MediaViewProps {
  media: Media
  className?: string
  eager?: boolean
  /** hide the frame chrome (used in the compact hover preview) */
  bare?: boolean
}

const illustrationOptions = { gap: 6, step: 3, lens: 110 }

/** Renders a real screenshot in a device frame, or a labelled generated illustration. */
export function MediaView({ media, className = '', eager = false, bare = false }: MediaViewProps) {
  if (media.kind === 'illustration') {
    return (
      <div className={`media media--art ${className}`}>
        <RasterCanvas className="media__canvas" source={illustrations[media.art as keyof typeof illustrations]} label={media.alt} options={illustrationOptions} eager={eager} />
        {!bare && <span className="media__badge label">Illustration</span>}
      </div>
    )
  }

  const frame = media.frame ?? 'browser'
  return (
    <div className={`media media--${frame} ${bare ? 'media--bare' : ''} ${className}`}>
      {frame === 'browser' && !bare && (
        <div className="media__bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <img src={media.src} alt={media.alt} loading="lazy" decoding="async" />
    </div>
  )
}
