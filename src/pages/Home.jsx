import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryShortcuts />
        <ProductList />
        <p>한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
