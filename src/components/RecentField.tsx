import { formatDate, photoLicenseUrl, recentFields } from '../data/siteContent'

export default function RecentField() {
  return (
    <section className="recent-field" id="recent-field" aria-labelledby="recent-field-heading">
      <div className="container">
        <div className="journal-heading">
          <h2 id="recent-field-heading">최근 현장</h2>
          <a className="journal-action" href="#gallery">지난 현장 사진 <span aria-hidden="true">→</span></a>
        </div>
        <ul className="field-grid">
          {recentFields.map(({ record, image, alt, source }) => (
            <li key={record.id} id={record.photoId} tabIndex={-1} className="field-card" data-animate-on-scroll>
              <a className="field-card-link" href={`#record-${record.id}`} aria-labelledby={`${record.id}-field-title`}>
                <div className="field-photo">
                  <img src={image} alt={alt} loading="lazy" decoding="async" />
                </div>
                <div className="field-copy">
                  <time dateTime={record.date}>{formatDate(record.date)}</time>
                  <h3 id={`${record.id}-field-title`}>{record.title}</h3>
                  <p>{record.note}</p>
                  <span className="field-card-action" aria-hidden="true">시정 기록 보기 <span>→</span></span>
                </div>
              </a>
              <p className="gallery-credit">
                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                {' · '}
                <a href={photoLicenseUrl} target="_blank" rel="noopener noreferrer">공공누리 제4유형</a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
