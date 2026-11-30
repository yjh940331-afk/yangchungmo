import { pressKit } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function PressKit() {
  return (
    <section className="section" id="press-kit">
      <div className="container">
        <SectionHead title={pressKit.title} />

        <ul className="presskit-list">
          {pressKit.items.map((item) => (
            <li key={item.title} className="presskit-row reveal">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="presskit-action">
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.linkLabel}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
