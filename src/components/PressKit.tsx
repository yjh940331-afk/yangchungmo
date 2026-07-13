import { pressKit } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function PressKit() {
  return (
    <section className="section" id="press-kit">
      <div className="container">
        <SectionHead
          no="07"
          label="Press Kit"
          title={pressKit.title}
          subtitle={pressKit.subtitle}
        />

        <ul className="presskit-list">
          {pressKit.items.map((item) => (
            <li key={item.title} className="presskit-row reveal">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="presskit-action">
                {item.available ? (
                  <a href={item.fileUrl} download>
                    {item.fileLabel}
                  </a>
                ) : (
                  <span className="presskit-pending">준비 중</span>
                )}
              </span>
            </li>
          ))}
        </ul>

        <p className="presskit-notice reveal">※ {pressKit.notice}</p>
      </div>
    </section>
  )
}
