import { instagram, media } from '../data/siteContent'
import SectionHead from './SectionHead'

function formatDate(iso: string): string {
  return iso.split('-').join('. ') + '.'
}

function getLinkLabel(url: string): string {
  return /youtube\.com|youtu\.be/i.test(url) ? '영상 보기' : '원문 보기'
}

function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url)

    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.split('/').filter(Boolean)[0] ?? null
    }

    if (parsed.hostname.includes('youtube.com')) {
      return (
        parsed.searchParams.get('v') ??
        parsed.pathname.match(/\/(?:embed|shorts)\/([^/?#]+)/)?.[1] ??
        null
      )
    }
  } catch {
    return null
  }

  return null
}

function getLocalYouTubeThumbnail(url: string): string | null {
  const id = getYouTubeId(url)
  return id ? `/images/youtube/${id}.jpg` : null
}

function getExternalYouTubeThumbnail(url: string, quality: 'hqdefault' | 'mqdefault' = 'hqdefault') {
  const id = getYouTubeId(url)
  return id ? `https://i.ytimg.com/vi/${id}/${quality}.jpg` : null
}

export default function Media() {
  return (
    <section className="section" id="media">
      <div className="container">
        <SectionHead no="01" label="Video" title={media.title} subtitle={media.subtitle} />

        <ul className="media-list">
          {media.items.map((item) => {
            const hasUrl = item.sourceUrl && item.sourceUrl !== '#'
            const thumbnail = hasUrl ? getLocalYouTubeThumbnail(item.sourceUrl) : null
            const fallbackThumbnail = hasUrl ? getExternalYouTubeThumbnail(item.sourceUrl) : null
            return (
              <li key={item.title} className="media-card reveal">
                {hasUrl ? (
                  <a
                    className="media-thumb"
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} 영상 보기`}
                  >
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt=""
                        width="480"
                        height="360"
                        loading="lazy"
                        onError={(event) => {
                          if (!fallbackThumbnail) return
                          event.currentTarget.onerror = null
                          event.currentTarget.src = fallbackThumbnail
                        }}
                      />
                    ) : (
                      <span className="media-thumb-fallback">{item.outlet}</span>
                    )}
                    <span className="media-play" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="media-thumb is-pending">
                    <span className="media-thumb-fallback">{item.outlet}</span>
                  </div>
                )}

                <div className="media-card-body">
                  <div className="media-meta">
                    <span className="media-outlet">{item.outlet}</span>
                    <time className="media-date" dateTime={item.date}>
                      {formatDate(item.date)}
                    </time>
                  </div>
                  <h3>{item.title}</h3>

                  {hasUrl ? (
                    <a
                      className="media-link"
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {getLinkLabel(item.sourceUrl)}
                    </a>
                  ) : (
                    <span className="media-link is-pending">링크 준비 중</span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="instagram-strip reveal" aria-label="인스타그램 현장 기록">
          <div className="instagram-head">
            <span>{instagram.label}</span>
            <h3>{instagram.title}</h3>
            <p>{instagram.subtitle}</p>
            <a href={instagram.href} target="_blank" rel="noopener noreferrer">
              인스타그램 보기
            </a>
          </div>

          <ul className="instagram-list">
            {instagram.items.map((item) => (
              <li key={item.caption} className="instagram-card">
                <a href={instagram.href} target="_blank" rel="noopener noreferrer">
                  <img src={item.image} alt={item.alt} width="1000" height="562" loading="lazy" />
                  <span>{item.caption}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
