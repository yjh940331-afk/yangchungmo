import { stats } from '../data/siteContent'

/** 첫 화면 아래에서 주요 경력을 한 줄로 요약하는 약력 밴드 */
export default function StatsBand() {
  return (
    <section className="stats-band" aria-label="주요 경력 요약">
      <div className="container">
        <p className="stats-inner stats-line reveal">
          <span className="stats-kicker">주요 약력</span>
          {stats.items.map((item) => (
            <span key={item.text} className="stat">
              <span className="stat-value">{item.text}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
