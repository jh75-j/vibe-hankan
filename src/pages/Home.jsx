import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* 상품 목록이 들어갈 위치 */}
        <div id="product-list" />
        <p>한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
