import { about, quote } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <>
      <section className="section" id="about">
        <div className="container">
          <SectionHead no="03" label="About" title={about.title} />

          <div className="about-grid">
            <div>
              <p className="about-lede reveal">{about.body}</p>
              <figure className="about-photo reveal">
                <img src={about.photo.image} alt={about.photo.alt} loading="lazy" />
              </figure>
            </div>

            <div>
              <dl className="person-facts reveal">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="person-fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="principles">
              {about.cards.map((card, i) => (
                <li key={card.title} className="principle reveal">
                  <span className="principle-no" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="quote-band"
        aria-label="시정 비전 인용"
        style={{
          backgroundImage: `linear-gradient(100deg, rgba(24, 58, 48, 0.94) 0%, rgba(24, 58, 48, 0.72) 55%, rgba(15, 43, 82, 0.62) 100%), url(${quote.background})`,
        }}
      >
        <div className="container">
          <blockquote className="quote-inner">
            <p className="quote-text">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              {quote.text}
              <span className="quote-mark quote-mark-end" aria-hidden="true">
                ”
              </span>
            </p>
            <footer className="quote-source">{quote.source}</footer>
          </blockquote>
        </div>
      </section>
    </>
  )
}
