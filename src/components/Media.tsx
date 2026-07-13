import { media } from '../data/siteContent'
import SectionHead from './SectionHead'

function formatDate(iso: string): string {
  return iso.split('-').join('. ') + '.'
}

function getLinkLabel(url: string): string {
  return /youtube\.com|youtu\.be/i.test(url) ? '영상 보기' : '원문 보기'
}

export default function Media() {
  return (
    <section className="section" id="media">
      <div className="container">
        <SectionHead no="06" label="Media" title={media.title} subtitle={media.subtitle} />

        <ul className="media-list">
          {media.items.map((item) => {
            const hasUrl = item.sourceUrl && item.sourceUrl !== '#'
            return (
              <li key={item.title} className="media-row reveal">
                <div className="media-meta">
                  <span className="media-outlet">{item.outlet}</span>
                  <time className="media-date" dateTime={item.date}>
                    {formatDate(item.date)}
                  </time>
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p className="media-summary">{item.summary}</p>
                </div>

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
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
