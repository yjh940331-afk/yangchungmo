import { useEffect, useState } from 'react'
import { nav, site } from '../data/siteContent'
import LogoMark from './LogoMark'

const FONT_STORAGE_KEY = 'ycm-font-mode'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [largeFont, setLargeFont] = useState(false)

  // ESC 로 모바일 메뉴 닫기 (키보드 접근성)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // 큰 글씨 모드 — 저장된 설정 복원
  useEffect(() => {
    try {
      if (localStorage.getItem(FONT_STORAGE_KEY) === 'large') {
        setLargeFont(true)
        document.documentElement.classList.add('font-large')
      }
    } catch {
      /* 사생활 보호 모드 등에서 localStorage 접근 불가 시 무시 */
    }
  }, [])

  const toggleFont = () => {
    setLargeFont((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('font-large', next)
      try {
        localStorage.setItem(FONT_STORAGE_KEY, next ? 'large' : 'normal')
      } catch {
        /* 저장 실패는 무시 — 현재 세션에는 적용됨 */
      }
      return next
    })
  }

  return (
    <header className="header">
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <div className="container header-inner">
        <a href="#top" className="header-logo" aria-label={`${site.wordmark.text} 홈으로 이동`}>
          <LogoMark />
          <img className="header-wordmark" src={site.wordmark.image} alt={site.wordmark.text} width="535" height="129" />
        </a>

        <div className="header-actions">
          <button
            className="font-toggle"
            aria-pressed={largeFont}
            aria-label={largeFont ? '큰 글씨 끄기' : '큰 글씨 켜기'}
            title="큰 글씨"
            onClick={toggleFont}
          >
            <span aria-hidden="true">가</span>
            <span className="font-toggle-plus" aria-hidden="true">
              +
            </span>
          </button>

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
        </div>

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
