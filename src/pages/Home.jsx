import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products, newProducts } from '../data/products.js'
import { productsPath } from '../data/tabs.js'
import '../styles/home.css'

function Home() {
  return (
    <main className="home">
      <Hero />
      <CategoryShortcuts />
      <ProductList id="product-list" title="베스트" items={products} moreTo={productsPath('베스트')} />
      <ProductList id="new-products" title="신상품" items={newProducts} moreTo={productsPath('신상품')} />
      <Guide />
    </main>
  )
}

export default Home
