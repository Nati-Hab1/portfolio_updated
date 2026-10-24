import type { Project } from '../content/types'
import { MediaView } from './MediaView'

/** Project cover: phone apps show a strip of three screens, everything else its cover media. */
export function ProjectCover({ project, eager = false }: { project: Project; eager?: boolean }) {
  if (project.cover.kind === 'image' && project.cover.frame === 'phone' && project.gallery) {
    return (
      <div className="phone-strip">
        {project.gallery.slice(0, 3).map((m, i) => (
          <MediaView key={i} media={m} />
        ))}
      </div>
    )
  }
  return <MediaView media={project.cover} bare eager={eager} />
}
