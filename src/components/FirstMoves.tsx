import { firstMoves } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function FirstMoves() {
  return (
    <section className="section" id="records">
      <div className="container">
        <SectionHead
          no="05"
          label="Records"
          title={firstMoves.title}
          subtitle={firstMoves.subtitle}
        />

        <div className="records-grid">
          {firstMoves.items.map((item) => (
            <article key={item.title} className="record reveal">
              <span className="record-label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
