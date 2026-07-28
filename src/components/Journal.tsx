import { journal } from '../data/siteContent'
import SectionHead from './SectionHead'

/** 관보/일지 형식의 날짜순 시정 기록 타임라인 */
export default function Journal() {
  return (
    <section className="section" id="journal">
      <div className="container">
        <SectionHead no="06" label="Journal" title={journal.title} subtitle={journal.subtitle} />

        <ol className="journal-list">
          {journal.entries.map((entry) => (
            <li key={`${entry.date}-${entry.title}`} className="journal-row reveal">
              <span className="journal-date">{entry.date}</span>
              <span className="journal-node" aria-hidden="true" />
              <div className="journal-body">
                <span className="journal-tag">{entry.tag}</span>
                <h3>{entry.title}</h3>
                {entry.note && <p>{entry.note}</p>}
              </div>
            </li>
          ))}
        </ol>

        <p className="journal-caption reveal">※ {journal.caption}</p>
      </div>
    </section>
  )
}
