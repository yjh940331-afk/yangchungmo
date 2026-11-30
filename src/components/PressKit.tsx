import { pressKit } from '../data/siteContent'
import SectionHead from './SectionHead'

function DocumentList({ items }: { items: typeof pressKit.items }) {
  return (
    <ul className="presskit-list">
      {items.map((item) => (
        <li key={item.title} className="presskit-row reveal">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="presskit-action">
            <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} ${item.linkLabel}`}>
              {item.linkLabel}
            </a>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function PressKit() {
  return (
    <section className="section" id="press-kit">
      <div className="container">
        <SectionHead title={pressKit.title} />

        <DocumentList items={pressKit.items} />

        <div id="speeches">
          <h3 className="presskit-subheading">말과 글</h3>
          <DocumentList items={pressKit.speeches} />
        </div>
      </div>
    </section>
  )
}
