import { useState } from 'react'
import { hero, site } from '../data/siteContent'

export default function Hero() {
  const [imgError, setImgError] = useState(false)

  return (
    <section className="hero" id="top">
      <div className="hero-stage">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-position">{hero.position}</p>
            <h1 className="hero-name">{site.name}</h1>
            <p className="hero-headline">{hero.headline}</p>
            <p className="hero-sub">{hero.subheadline}</p>
            <div className="hero-ctas">
              {hero.ctas.map((cta) => (
                <a key={cta.href} href={cta.href} className={`hero-cta hero-cta--${cta.variant}`}>
                  {cta.label}
                  <span aria-hidden="true">{cta.href === '#journal' ? '↓' : '→'}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-media">
            {imgError ? (
              <p className="hero-photo-fallback">사진을 불러오지 못했습니다.</p>
            ) : (
              <img
                className="hero-photo"
                src={hero.photo.image}
                alt={hero.photo.alt}
                width="1000"
                height="562"
                loading="eager"
                fetchPriority="high"
                onError={() => setImgError(true)}
              />
            )}
          </div>
          <figcaption>
            {hero.photo.caption} <span aria-hidden="true">·</span> {hero.photo.date}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
