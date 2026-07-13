import { contact } from '../data/siteContent'
import SectionHead from './SectionHead'

export default function Contact() {
  return (
    <section className="section contact-section on-dark" id="contact">
      <div className="container">
        <SectionHead no="08" label="Contact" title={contact.title} subtitle={contact.subtitle} />

        <div className="contact-grid">
          {contact.links.map((link) => {
            const hasUrl = link.href && link.href !== '#'
            return (
              <div key={link.label} className="contact-item reveal">
                <h3>{link.label}</h3>
                {link.description && <p>{link.description}</p>}
                {hasUrl ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    바로가기
                  </a>
                ) : (
                  <span className="is-pending">링크 준비 중</span>
                )}
              </div>
            )
          })}

          <div className="contact-item reveal">
            <h3>{contact.email.label}</h3>
            <p>언론·기관 관련 문의</p>
            <a href={`mailto:${contact.email.address}`}>{contact.email.address}</a>
          </div>
        </div>

        <p className="contact-official reveal">{contact.officialNotice}</p>
      </div>
    </section>
  )
}
