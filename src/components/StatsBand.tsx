import { stats } from '../data/siteContent'

/**
 * 첫 화면 아래에서 주요 경력을 한 줄로 요약하는 약력 밴드.
 * 참고: 34회/4대/9기는 수량이 아닌 고유 서수라 카운트업 애니메이션을 쓰지 않습니다
 * (애니메이션 중간값이 잘못된 사실처럼 보이는 순간이 생기기 때문).
 */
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
