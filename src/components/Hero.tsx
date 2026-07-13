import { useState } from 'react'
import { hero, site } from '../data/siteContent'

export default function Hero() {
  // 실제 프로필 사진이 없을 때는 절제된 placeholder 를 보여줍니다.
  const [imgError, setImgError] = useState(false)

  return (
    <section className="hero" id="top">
      {/* 지리산 능선 모티프 — 전북/남원의 장소성을 표현하는 장식 요소 */}
      <svg
        className="hero-ridge"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,150 L110,96 L230,132 L360,64 L500,120 L640,42 L790,108 L930,70 L1080,124 L1220,86 L1330,118 L1440,80 L1440,220 L0,220 Z"
          fill="rgba(126, 169, 216, 0.07)"
        />
        <path
          d="M0,190 L140,140 L280,172 L430,108 L580,160 L730,96 L890,152 L1040,116 L1190,164 L1320,134 L1440,158 L1440,220 L0,220 Z"
          fill="rgba(47, 93, 80, 0.28)"
        />
        <path
          d="M0,150 L110,96 L230,132 L360,64 L500,120 L640,42 L790,108 L930,70 L1080,124 L1220,86 L1330,118 L1440,80"
          fill="none"
          stroke="rgba(217, 188, 133, 0.35)"
          strokeWidth="1"
        />
      </svg>

      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <p className="hero-position">{hero.position}</p>
          <h1 className="hero-headline">{hero.headline}</h1>
          <p className="hero-sub">{hero.subheadline}</p>

          <div className="hero-ctas">
            {hero.ctas.map((cta) => (
              <a key={cta.href} href={cta.href} className={`hero-cta hero-cta--${cta.variant}`}>
                {cta.label}
              </a>
            ))}
          </div>
        </div>

        <figure className="hero-figure">
          {/* 세로쓰기 장식 — 시정 비전을 기록물처럼 */}
          <span className="hero-vertical" aria-hidden="true">
            현장에서 듣고, 예산으로 답합니다
          </span>
          {imgError ? (
            <div className="hero-photo-fallback" role="img" aria-label={hero.profileImageAlt}>
              <strong>{site.name}</strong>
              공식 프로필 사진 준비 중
            </div>
          ) : (
            <img
              className="hero-photo"
              src={hero.profileImage}
              alt={hero.profileImageAlt}
              loading="eager"
              onError={() => setImgError(true)}
            />
          )}
        </figure>
      </div>

      <div className="hero-keywords">
        <ul className="container hero-keywords-inner" aria-label="핵심 키워드">
          {hero.badges.map((badge, i) => (
            <li key={badge} className="hero-keyword">
              <em aria-hidden="true">{String(i + 1).padStart(2, '0')}</em>
              <span>{badge}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
