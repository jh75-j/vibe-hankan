import { useEffect, useState } from 'react'
import '../styles/hero.css'

// 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
const base = import.meta.env.BASE_URL
const slides = ['hero-1.png', 'hero-2.png', 'hero-3.png']

// HashRouter 는 주소의 # 를 화면 경로로 쓰므로, 링크 대신 직접 스크롤한다.
function scrollToProducts() {
  document.getElementById('product-list')?.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
  const [index, setIndex] = useState(0)

  // 5초마다 다음 장으로 넘긴다. 점을 눌러 옮기면 시간을 다시 센다.
  useEffect(() => {
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [index])

  const background = `url("${base}images/hero/${slides[index]}")`

  return (
    <section className="hero" style={{ backgroundImage: background }}>
      <div className="hero-inner">
        <h1 className="hero-title">
          천 원부터 <br />
          채우는 내 방
        </h1>
        <p className="hero-desc">1,000~5,000원 생활잡화를 휴대폰으로 빠르게 골라 담아요.</p>
        <button type="button" className="hero-button" onClick={scrollToProducts}>
          상품 보러 가기
        </button>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? 'hero-dot is-active' : 'hero-dot'}
            aria-label={`${i + 1}번째 배너 보기`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
