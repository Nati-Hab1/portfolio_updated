import './SectionHead.css'

interface SectionHeadProps {
  index: string
  label: string
  aside?: string
  id?: string
}

/** The numbered rule that opens each section: (02) — Work ........ aside */
export function SectionHead({ index, label, aside, id }: SectionHeadProps) {
  return (
    <div className="section-head" data-reveal="fade">
      <h2 className="label label--ink section-head__title" id={id}>
        <span className="section-head__index">({index})</span>
        {label}
      </h2>
      <span className="section-head__line" aria-hidden="true" />
      {aside && <p className="label section-head__aside">{aside}</p>}
    </div>
  )
}
