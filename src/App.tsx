import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import StatsBand from './components/StatsBand'
import About from './components/About'
import CareerTimeline from './components/CareerTimeline'
import Vision from './components/Vision'
import PlaceBand from './components/PlaceBand'
import FirstMoves from './components/FirstMoves'
import Gallery from './components/Gallery'
import Media from './components/Media'
import PressKit from './components/PressKit'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // 스크롤 리빌 — prefers-reduced-motion 이면 CSS 에서 애니메이션이 꺼지므로 즉시 표시.
  // IntersectionObserver 가 늦거나 동작하지 않는 환경에서도 콘텐츠가 숨겨지지 않도록
  // ① 첫 화면 요소는 즉시 표시, ③ 일정 시간 후 남은 요소 전부 표시하는 안전장치를 둔다.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const show = (el: HTMLElement) => el.classList.add('is-visible')

    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach(show)
      return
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

    // ③ 안전장치: 옵저버가 동작하지 않아도 콘텐츠가 계속 숨겨지지 않게
    const failsafe = window.setTimeout(() => elements.forEach(show), 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(failsafe)
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBand />
        <About />
        <CareerTimeline />
        <Vision />
        <PlaceBand />
        <FirstMoves />
        <Gallery />
        <Media />
        <PressKit />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
