import { formatDate, journal, type JournalEntry } from '../data/siteContent'

function JournalSources({ sources }: { sources: NonNullable<JournalEntry['sources']> }) {
  return (
    <ul className="journal-sources" aria-label="출처">
      {sources.map((source) => (
        <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
        </li>
      ))}
    </ul>
  )
}

export default function Journal() {
  return (
    <section className="section journal-section" id="journal" aria-labelledby="journal-heading">
      <span id="records" className="journal-anchor" aria-hidden="true" />
      <div className="container">
        <div className="journal-heading">
          <h2 id="journal-heading">최근 시정</h2>
          <p><time dateTime={journal.updated}>{formatDate(journal.updated)}</time> 기준</p>
        </div>

        <ul className="journal-featured">
          {journal.entries.filter((entry) => entry.featured).map((entry) => (
            <li key={entry.title} className="journal-featured-card">
              <div className="journal-featured-meta">
                <span className="journal-tag">{entry.status}</span>
                <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              </div>
              <h3>{entry.title}</h3>
              {entry.note && <p>{entry.note}</p>}
              {entry.sources && <JournalSources sources={entry.sources} />}
            </li>
          ))}
        </ul>

        <details className="journal-archive">
          <summary>전체 시정 일지</summary>
          <ol className="journal-list">
            {journal.entries.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="journal-row">
                <time className="journal-date" dateTime={entry.date}>{formatDate(entry.date)}</time>
                <span className="journal-node" aria-hidden="true" />
                <div className="journal-body">
                  <span className="journal-tag">{entry.status}</span>
                  <h3>{entry.title}</h3>
                  {entry.note && <p>{entry.note}</p>}
                  {entry.sources && <JournalSources sources={entry.sources} />}
                </div>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  )
}
