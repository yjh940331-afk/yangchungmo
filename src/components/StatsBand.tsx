import { stats } from '../data/siteContent'

/**
 * 문구 안의 첫 숫자를 카운트업 대상으로 감쌉니다.
 * 예: "제34회 행정고시 합격" → 제[34]회 행정고시 합격
 * App.tsx 의 IntersectionObserver 가 .stat-number[data-count-to] 를 찾아 애니메이션합니다.
 */
function StatText({ text }: { text: string }) {
  const match = text.match(/\d+/)
  if (!match || match.index === undefined) {
    return <span className="stat-value">{text}</span>
  }

  const before = text.slice(0, match.index)
  const number = match[0]
  const after = text.slice(match.index + number.length)

  return (
    <span className="stat-value">
      {before}
      <span className="stat-number" data-count-to={number}>
        {number}
      </span>
      {after}
    </span>
  )
}

/** 첫 화면 아래에서 주요 경력을 한 줄로 요약하는 약력 밴드 */
export default function StatsBand() {
  return (
    <section className="stats-band" aria-label="주요 경력 요약">
      <div className="container">
        <p className="stats-inner stats-line reveal">
          <span className="stats-kicker">주요 약력</span>
          {stats.items.map((item) => (
            <span key={item.text} className="stat">
              <StatText text={item.text} />
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
