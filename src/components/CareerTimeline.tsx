import { career } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function CareerTimeline() {
  return (
    <section className="section" id="career">
      <div className="container">
        <SectionHead no="06" label="Career" title={career.title} />

        {career.groups.map((group) => (
          <div key={group.label} className="career-group reveal">
            <h3 className="career-group-label">
              {group.label}
              <span className="career-group-label-en" lang="en" aria-hidden="true">
                {group.labelEn}
              </span>
            </h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.title} className="career-row">
                  <span className="career-year">{item.year ?? ''}</span>
                  <span className="career-title">
                    {item.status && (
                      <em className={`career-status${item.status === '현' ? ' is-current' : ''}`}>
                        {item.status})
                      </em>
                    )}
                    {item.title}
                    {item.note && <span className="career-note">{item.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="career-caption reveal">※ {career.caption}</p>
      </div>
    </section>
  )
}
