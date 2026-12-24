import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { productsPath } from '../data/tabs.js'
import '../styles/hero.css'

// 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
const base = import.meta.env.BASE_URL

// 장마다 그림, 제목(줄 단위), 설명, 버튼 문구를 가진다.
// to 는 버튼을 누르면 갈 주소. 없으면 메인의 상품 섹션으로 스크롤한다. (3번째 장은 나중에 정한다)
const slides = [
  {
    image: 'hero-1.png',
    title: ['천 원부터', '채우는 내 방'],
    desc: '1,000~5,000원 생활잡화를 휴대폰으로 빠르게 골라 담아요.',
    button: '상품 보러가기',
    to: productsPath('전체'),
  },
  {
    image: 'hero-2.png',
    title: ['이번 주 신상', '왔어요'],
    desc: '퇴근길에 슬쩍 구경하고, 마음에 들면 가볍게 담아 가요.',
    button: '신상 구경하기',
    to: productsPath('신상품'),
  },
  {
    image: 'hero-3.png',
    title: ['천 원이면', '충분해요'],
    desc: '떨어진 생활용품, 천 원짜리로 알뜰하게 채워요.',
    button: '1,000원 코너 가기',
  },
]

const AUTO_MS = 4000 // 자동으로 넘기는 간격
const SWIPE_PX = 50 // 이만큼 밀면 넘긴 것으로 본다
const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

// HashRouter 는 주소의 # 를 화면 경로로 쓰므로, 링크 대신 직접 스크롤한다.
function scrollToProducts() {
  document.getElementById('product-list')?.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // 컴퓨터 설정에서 '움직임 줄이기'를 켠 사람에게는 자동 넘김을 끈다.
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia(REDUCE_MOTION).matches)
  const touchX = useRef(null)
  const navigate = useNavigate()

  const go = (next) => setIndex((next + slides.length) % slides.length)

  useEffect(() => {
    const query = window.matchMedia(REDUCE_MOTION)
    const onChange = (e) => setReduceMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // 자동 넘김. 마우스를 올리거나 초점이 있으면 멈추고, 손으로 옮기면 시간을 다시 센다.
  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = setTimeout(() => go(index + 1), AUTO_MS)
    return () => clearTimeout(timer)
  }, [index, paused, reduceMotion])

  function onTouchStart(e) {
    touchX.current = e.touches[0].clientX
  }

  function onTouchEnd(e) {
    if (touchX.current === null) return
    const diff = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (diff <= -SWIPE_PX) go(index + 1)
    if (diff >= SWIPE_PX) go(index - 1)
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="이벤트 배너"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-track">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={i === index ? 'hero-slide is-active' : 'hero-slide'}
            style={{ backgroundImage: `url("${base}images/hero/${slide.image}")` }}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={i !== index}
          >
            <div className="hero-inner">
              {/* 첫 장만 h1, 나머지는 h2 로 둬서 화면에 h1 이 하나만 있게 한다. */}
              {i === 0 ? (
                <h1 className="hero-title">
                  {slide.title[0]} <br />
                  {slide.title[1]}
                </h1>
              ) : (
                <h2 className="hero-title">
                  {slide.title[0]} <br />
                  {slide.title[1]}
                </h2>
              )}
              <p className="hero-desc">{slide.desc}</p>
              <button
                type="button"
                className="hero-button"
                tabIndex={i === index ? 0 : -1}
                onClick={slide.to ? () => navigate(slide.to) : scrollToProducts}
              >
                {slide.button}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="hero-arrow hero-prev" aria-label="이전 배너" onClick={() => go(index - 1)}>
        ‹
      </button>
      <button type="button" className="hero-arrow hero-next" aria-label="다음 배너" onClick={() => go(index + 1)}>
        ›
      </button>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? 'hero-dot is-active' : 'hero-dot'}
            aria-label={`${i + 1}번째 배너 보기`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
