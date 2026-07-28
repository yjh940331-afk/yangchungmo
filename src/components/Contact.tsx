import { contact } from '../data/siteContent'
import SectionHead from './SectionHead'

/** 링크 주소를 보고 어울리는 아이콘을 고릅니다. */
function ContactIcon({ href }: { href: string }) {
  if (/instagram\.com/i.test(href)) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    )
  }
  if (/youtube\.com|youtu\.be/i.test(href)) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 9.4l5 2.6-5 2.6z" fill="currentColor" />
      </svg>
    )
  }
  if (/^mailto:/i.test(href)) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 7.5l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  // 기본: 관공서(시청) 건물
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20h16M5 20V10h14v10M3 10l9-5.5L21 10M9.5 20v-4.5h5V20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Contact() {
  const emailHref = `mailto:${contact.email.address}`

  return (
    <section className="section contact-section on-dark" id="contact">
      <div className="container">
        <SectionHead no="08" label="Contact" title={contact.title} subtitle={contact.subtitle} />

        <div className="contact-grid">
          {contact.links.map((link) => {
            const hasUrl = link.href && link.href !== '#'
            return (
              <div key={link.label} className="contact-item reveal">
                <span className="contact-icon" aria-hidden="true">
                  <ContactIcon href={link.href} />
                </span>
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
            <span className="contact-icon" aria-hidden="true">
              <ContactIcon href={emailHref} />
            </span>
            <h3>{contact.email.label}</h3>
            <p>{contact.email.address}</p>
            <a href={emailHref}>메일 보내기</a>
          </div>
        </div>

        <p className="contact-official reveal">{contact.officialNotice}</p>
      </div>
    </section>
  )
}
