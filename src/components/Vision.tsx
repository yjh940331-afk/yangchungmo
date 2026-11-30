import { vision } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function Vision() {
  return (
    <section className="section" id="vision">
      <div className="container">
        <SectionHead title={vision.title} subtitle={vision.subtitle} />

        <ul className="vision-list">
          {vision.cards.map((card, i) => (
            <li key={card.title} className="vision-row reveal">
              <div className="vision-title-wrap">
                <span className="vision-no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{card.title}</h3>
              </div>
              <p>{card.description}</p>
            </li>
          ))}
        </ul>
        <a className="media-link vision-plan-link" href={vision.planUrl} target="_blank" rel="noopener noreferrer">
          남원시 공약 실천계획 원문
        </a>
      </div>
    </section>
  )
}
