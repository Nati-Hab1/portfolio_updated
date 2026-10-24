/** Generated artwork used where a project has no real screenshot. */
export type IllustrationKind = 'portrait' | 'minigit' | 'verba' | 'orbits'

export type Media =
  | { kind: 'image'; src: string; alt: string; /** phone screens are tall and shown side by side */ frame?: 'phone' | 'browser' }
  | { kind: 'illustration'; art: IllustrationKind; alt: string }

export interface Project {
  slug: string
  name: string
  /** short descriptor shown next to the name */
  kicker: string
  year: string
  /** one-line summary of the problem it addresses */
  summary: string
  overview: string
  features: string[]
  stack: string[]
  context: string
  role?: string
  repo: string
  live?: string
  cover: Media
  gallery?: Media[]
  /** loose grouping used for the row tags */
  tags: string[]
  /** ambient glow behind the card stack, sampled from the project's imagery */
  tint: string
}

export interface ArchiveItem {
  name: string
  note: string
  stack: string
  year: string
  repo: string
  live?: string
}

export interface SkillGroup {
  title: string
  note: string
  items: string[]
}

export interface PathEntry {
  period: string
  title: string
  place: string
  body: string
  points?: string[]
}
