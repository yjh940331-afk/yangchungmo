import { useEffect, useRef } from 'react'
import { mayorOfficeLinks, pressKit } from '../data/siteContent'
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
  const officeDirectory = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.location.hash !== '#mayor-office') return

    const frame = window.requestAnimationFrame(() => {
      officeDirectory.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
      officeDirectory.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="section" id="press-kit">
      <div className="container">
        <SectionHead title={pressKit.title} />

        <DocumentList items={pressKit.items} />

        <div id="speeches">
          <h3 className="presskit-subheading">말과 글</h3>
          <DocumentList items={pressKit.speeches} />
        </div>

        <nav ref={officeDirectory} id="mayor-office" className="office-directory" tabIndex={-1} aria-labelledby="mayor-office-heading">
          <div className="office-directory-heading">
            <h3 id="mayor-office-heading">남원시 열린시장실</h3>
            <a className="journal-action" href={mayorOfficeLinks.home} target="_blank" rel="noopener noreferrer">
              열린시장실 전체 보기 <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ul className="office-directory-grid">
            {mayorOfficeLinks.groups.map((group) => (
              <li className="office-directory-group" key={group.title}>
                <h4>{group.title}</h4>
                <ul>
                  {group.links.map(({ label, url }) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
