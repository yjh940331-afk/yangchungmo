import { useEffect, useState } from 'react'
import { cityIssues, formatDate, journal, type CityIssue, type JournalEntry, type JournalSource } from '../data/siteContent'

function JournalSources({ sources }: { sources: JournalSource[] }) {
  return (
    <ul className="journal-sources" aria-label="출처">
      {sources.map((source) => (
        <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function ShareLink({ id, title }: { id: string; title: string }) {
  const [result, setResult] = useState<'copied' | 'manual'>()

  const url = new URL(window.location.pathname, window.location.origin)
  url.hash = id

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url.href)
      setResult('copied')
    } catch {
      setResult('manual')
    }
  }

  return (
    <div className="journal-share">
      <button type="button" className="journal-action" aria-label={`${title} 링크 복사`} onClick={copy}>
        링크 복사
      </button>
      {result === 'copied' && <span role="status">복사됨</span>}
      {result === 'manual' && (
        <label>
          주소를 선택해 복사해 주세요.
          <input type="text" readOnly value={url.href} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  )
}

function IssueDetail({ issue }: { issue: CityIssue }) {
  return (
    <article className="journal-issue" id={issue.id} tabIndex={-1} aria-labelledby={`${issue.id}-heading`}>
      <header className="journal-issue-header">
        <div>
          <p className="journal-featured-label">{issue.label}</p>
          <h3 id={`${issue.id}-heading`}>{issue.title}</h3>
          <p className="journal-featured-status">{issue.status}</p>
        </div>
        <a className="journal-action" href="#journal">현안 목록으로</a>
      </header>
      <p>{issue.summary}</p>

      {issue.highlights && (
        <>
          <h4>{issue.highlights.title}</h4>
          <ul className="journal-issue-highlights">
            {issue.highlights.items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                {item.source && (
                  <a href={item.source.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} ${item.source.label}`}>
                    {item.source.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <h4>진행 기록</h4>
      <ol className="journal-issue-milestones">
        {issue.milestones.map((step) => (
          <li key={step.date}>
            <time dateTime={step.date}>{formatDate(step.date)}</time>
            <div>
              <p>{step.title}</p>
              <JournalSources sources={step.sources} />
            </div>
          </li>
        ))}
      </ol>

      <h4>다음 일정</h4>
      <p>{issue.next.title}</p>
      <JournalSources sources={issue.next.sources} />

      <h4>관련 자료</h4>
      <JournalSources sources={issue.sources} />
      <ShareLink id={issue.id} title={issue.label} />
    </article>
  )
}

function JournalList({ entries, start = 1 }: { entries: JournalEntry[]; start?: number }) {
  return (
    <ol className="journal-list" start={start}>
      {entries.map((entry) => {
        const id = `record-${entry.id}`
        return (
          <li key={id} id={id} tabIndex={-1} className="journal-row">
            <div className="journal-date">
              <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              <span>{entry.status}</span>
            </div>
            <div className="journal-body">
              <h3>{entry.title}</h3>
              {entry.note && <p>{entry.note}</p>}
              <div className="journal-record-links">
                {entry.sources && <JournalSources sources={entry.sources} />}
                {entry.photoId && <a className="journal-action" href={`#${entry.photoId}`}>현장 사진 보기</a>}
                <ShareLink id={id} title={entry.title} />
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default function Journal() {
  const [activeId, setActiveId] = useState(() => window.location.hash.slice(1))
  const recentEntries = journal.entries.slice(0, 3)
  const earlierEntries = journal.entries.slice(recentEntries.length)
  const activeIssue = cityIssues.find((issue) => issue.id === activeId)

  useEffect(() => {
    const update = () => setActiveId(window.location.hash.slice(1))
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    if (!/^(issue|record|photo)-/.test(activeId)) return
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(activeId)
      if (!target) return

      const archive = target.closest('details')
      if (archive) archive.open = true
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
      target.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeId])

  return (
    <section className="journal-section" id="journal" aria-label="시정 기록">
      <span id="records" className="journal-anchor" aria-hidden="true" />
      <div className="container">
        <div className="journal-feature">
          <div className="journal-heading">
            <h2 id="journal-heading">주요 현안</h2>
            <p><time dateTime={journal.updated}>{formatDate(journal.updated)}</time> 기준</p>
          </div>
          <ul className="journal-featured">
            {cityIssues.map((issue) => (
              <li key={issue.id} className="journal-featured-card" data-animate-on-scroll>
                <p className="journal-featured-label">{issue.label}</p>
                <h3>{issue.title}</h3>
                <div className="journal-featured-footer">
                  <p className="journal-featured-status">{issue.status}</p>
                  <a className="journal-action" href={`#${issue.id}`} aria-label={`${issue.label} 진행 기록 보기`}>
                    진행 기록 보기 <span aria-hidden="true">→</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
          {activeIssue && <IssueDetail key={activeIssue.id} issue={activeIssue} />}
        </div>

        <section className="journal-recent" aria-labelledby="recent-records-heading">
          <div className="journal-heading">
            <h2 id="recent-records-heading">최근 기록</h2>
          </div>
          <JournalList entries={recentEntries} />
          {earlierEntries.length > 0 && (
            <details className="journal-archive">
              <summary>이전 시정 기록 더 보기</summary>
              <JournalList entries={earlierEntries} start={recentEntries.length + 1} />
            </details>
          )}
        </section>
      </div>
    </section>
  )
}
