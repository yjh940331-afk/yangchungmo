import { gallery } from '../data/siteContent'
import SectionHead from './SectionHead'

/** 현장 갤러리 — 사진이 없는 항목은 절제된 자리표시 타일로 표시 */
export default function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionHead no="02" label="On the Ground" title={gallery.title} subtitle={gallery.subtitle} />

        <ul className="gallery-grid">
          {gallery.items.map((item) => (
            <li key={item.caption} className="gallery-item reveal">
              <figure>
                {item.available ? (
                  <img src={item.image} alt={item.alt} loading="lazy" />
                ) : (
                  <div
                    className="gallery-placeholder"
                    role="img"
                    aria-label={`${item.alt} — 사진 준비 중`}
                  >
                    <span className="gallery-placeholder-mark" aria-hidden="true">
                      양
                    </span>
                  </div>
                )}
                <figcaption className="gallery-caption">
                  <span>{item.caption}</span>
                  {item.date && <time>{item.date}</time>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="gallery-notice reveal">※ {gallery.notice}</p>
      </div>
    </section>
  )
}
