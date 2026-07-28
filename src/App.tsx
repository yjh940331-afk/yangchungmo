import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import StatsBand from './components/StatsBand'
import About from './components/About'
import CareerTimeline from './components/CareerTimeline'
import Vision from './components/Vision'
import PlaceBand from './components/PlaceBand'
import FirstMoves from './components/FirstMoves'
import Journal from './components/Journal'
import Gallery from './components/Gallery'
import Media from './components/Media'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // 스크롤 리빌 — prefers-reduced-motion 이면 CSS 에서 애니메이션이 꺼지므로 즉시 표시.
  // IntersectionObserver 가 늦거나 동작하지 않는 환경에서도 콘텐츠가 숨겨지지 않도록
  // ① 첫 화면 요소는 즉시 표시, ③ 일정 시간 후 남은 요소 전부 표시하는 안전장치를 둔다.
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const counters = Array.from(document.querySelectorAll<HTMLElement>('.stat-number[data-count-to]'))
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    const motionSections = Array.from(document.querySelectorAll<HTMLElement>('main section'))
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.header-nav a[href^="#"]'))
    const show = (el: HTMLElement) => el.classList.add('is-visible')
    const setCounterValue = (el: HTMLElement, value: number) => {
      el.textContent = String(value)
    }

    elements.forEach((el, index) => {
      el.style.setProperty('--reveal-delay', `${Math.min((index % 8) * 55, 385)}ms`)
    })
    if (!reduced) {
      counters.forEach((counter) => {
        const target = Number(counter.dataset.countTo)
        const rect = counter.getBoundingClientRect()

        if (Number.isFinite(target) && rect.bottom < 0) {
          setCounterValue(counter, target)
          counter.dataset.counted = 'true'
          counter.closest('.stat')?.classList.add('is-counted')
          return
        }

        setCounterValue(counter, 0)
      })
    }

    const setActiveNav = () => {
      const offset = Number.parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 68
      const scrollPoint = window.scrollY + offset + 120
      let activeId = sections[0]?.id ?? ''

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPoint) activeId = section.id
      })

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.hash === `#${activeId}`)
      })
    }

    let ticking = false
    const updateScrollMotion = () => {
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      const hero = document.querySelector<HTMLElement>('.hero')
      const heroRect = hero?.getBoundingClientRect()
      const heroProgress =
        heroRect && heroRect.height > 0
          ? Math.min(1, Math.max(0, -heroRect.top / heroRect.height))
          : 0

      root.style.setProperty('--scroll-progress', progress.toFixed(4))
      root.style.setProperty('--hero-bg-y', `${heroProgress * 28}px`)
      root.style.setProperty('--hero-content-y', `${heroProgress * -18}px`)
      root.style.setProperty('--hero-figure-y', `${heroProgress * 16}px`)
      root.classList.toggle('page-is-scrolled', window.scrollY > 12)
      setActiveNav()
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(updateScrollMotion)
    }

    const animateCounter = (el: HTMLElement) => {
      if (el.dataset.counted === 'true') return
      const target = Number(el.dataset.countTo)
      if (!Number.isFinite(target)) return

      el.dataset.counted = 'true'
      const parent = el.closest('.stat')
      const duration = 760
      const start = performance.now()

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setCounterValue(el, Math.round(target * eased))
        if (t < 1) {
          window.requestAnimationFrame(step)
        } else {
          setCounterValue(el, target)
          parent?.classList.add('is-counted')
        }
      }

      setCounterValue(el, 0)
      window.requestAnimationFrame(step)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateScrollMotion()

    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach(show)
      counters.forEach((counter) => {
        const target = Number(counter.dataset.countTo)
        if (Number.isFinite(target)) setCounterValue(counter, target)
      })

      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }

    // ① 마운트 시점에 뷰포트 안에 있는 요소는 즉시 표시
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) show(el)
    })

    // ② 나머지는 스크롤에 따라 표시
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) observer.observe(el)
    })

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-section-active', entry.isIntersecting)
        })
      },
      { rootMargin: '-22% 0px -54% 0px', threshold: 0.01 },
    )
    motionSections.forEach((section) => sectionObserver.observe(section))

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          animateCounter(entry.target as HTMLElement)
          counterObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.45 },
    )
    counters.forEach((counter) => counterObserver.observe(counter))

    // ③ 안전장치: 옵저버가 동작하지 않아도 콘텐츠가 계속 숨겨지지 않게
    const failsafe = window.setTimeout(() => elements.forEach(show), 2500)

    return () => {
      observer.disconnect()
      sectionObserver.disconnect()
      counterObserver.disconnect()
      window.clearTimeout(failsafe)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <StatsBand />
        <Media />
        <Gallery />
        <About />
        <Vision />
        <PlaceBand />
        <FirstMoves />
        <Journal />
        <CareerTimeline />
        <Contact />
      </main>
      <Footer />
      <a href="#top" className="back-to-top" aria-label="맨 위로 이동">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 19V5M5 12l7-7 7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>TOP</span>
      </a>
    </>
  )
}
