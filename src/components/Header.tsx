import { useEffect, useState } from 'react'
import { nav, site } from '../data/siteContent'

export default function Header() {
  const [open, setOpen] = useState(false)

  // ESC 로 모바일 메뉴 닫기 (키보드 접근성)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="header-logo" aria-label={`${site.name} 홈으로 이동`}>
          <svg className="logo-seal" viewBox="0 0 120 120" aria-hidden="true">
            {/* 외부 원형 테두리 */}
            <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
            <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="1.5" />

            {/* 중앙 한글 "양" */}
            <text x="60" y="70" textAnchor="middle" className="logo-char" aria-hidden="true">
              양
            </text>

            {/* 상단 텍스트 호 */}
            <defs>
              <path id="top-arc" d="M 20,60 A 40,40 0 0,1 100,60" fill="none" />
              <path id="bottom-arc" d="M 100,60 A 40,40 0 0,1 20,60" fill="none" />
            </defs>
            <text className="logo-label-top" letterSpacing="2">
              <textPath href="#top-arc" startOffset="50%" textAnchor="middle" fontSize="10">
                MAYOR
              </textPath>
            </text>
            <text className="logo-label-bottom" letterSpacing="2">
              <textPath href="#bottom-arc" startOffset="50%" textAnchor="middle" fontSize="10">
                남원시장
              </textPath>
            </text>

            {/* 좌우 디코레이션 도트 */}
            <circle cx="20" cy="60" r="1.5" fill="currentColor" opacity="0.6" />
            <circle cx="100" cy="60" r="1.5" fill="currentColor" opacity="0.6" />
          </svg>
          <span className="logo-text">{site.name}</span>
        </a>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav"
          className={`header-nav${open ? ' is-open' : ''}`}
          aria-label="주요 메뉴"
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
