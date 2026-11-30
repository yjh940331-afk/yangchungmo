interface SectionHeadProps {
  title: string
  subtitle?: string
}

export default function SectionHead({ title, subtitle }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}
