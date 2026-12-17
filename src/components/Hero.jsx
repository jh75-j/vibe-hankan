import '../styles/hero.css'

// 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
const background = `url("${import.meta.env.BASE_URL}images/temp/hero-1.svg")`

// HashRouter 는 주소의 # 를 화면 경로로 쓰므로, 링크 대신 직접 스크롤한다.
function scrollToProducts() {
  document.getElementById('product-list')?.scrollIntoView({ behavior: 'smooth' })
}

function Hero() {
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
    </section>
  )
}

export default Hero
