import { stats } from '../data/siteContent'

/** 검증된 경력 숫자를 예산서/기록물처럼 보여주는 신뢰 밴드 */
export default function StatsBand() {
  return (
    <section className="stats-band" aria-label="주요 경력 숫자">
      <div className="container">
        <dl className="stats-inner">
          {stats.items.map((item) => (
            <div key={item.label} className="stat reveal">
              <dt className="stat-label">{item.label}</dt>
              <dd className="stat-value">
                <span className="stat-number" data-count-to={item.value}>
                  {item.value}
                </span>
                <span className="stat-unit">{item.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
