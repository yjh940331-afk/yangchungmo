import { useEffect, useState } from 'react'
import { nav, site } from '../data/siteContent'
import LogoMark from './LogoMark'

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
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <div className="container header-inner">
        <a href="#top" className="header-logo" aria-label={`${site.name} 홈으로 이동`}>
          <LogoMark />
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
