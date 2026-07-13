interface SectionHeadProps {
  no: string
  label: string
  title: string
  subtitle?: string
}

/** 섹션 공통 머리: 괘선 + 번호 + 영문 라벨 + 명조 제목 */
export default function SectionHead({ no, label, title, subtitle }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <div className="section-meta">
        <span className="section-no" aria-hidden="true">
          {no}
        </span>
        <span className="section-label">{label}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}
