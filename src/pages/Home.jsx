import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products, newProducts } from '../data/products.js'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryShortcuts />
        {/* id="product-list" 는 hero 배너의 '상품 보러 가기' 버튼이 이동하는 위치다. */}
        <ProductList id="product-list" title="베스트" items={products} />
        <ProductList id="new-products" title="신상품" items={newProducts} />
        <Guide />
        <p>한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
