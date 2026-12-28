import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products, newProducts } from '../data/products.js'

function Home() {
  return (
    <main>
      <Hero />
      <CategoryShortcuts />
      <ProductList id="product-list" title="베스트" items={products.slice(0, 4)} />
      <ProductList id="new-products" title="신상품" items={newProducts.slice(0, 4)} />
      <Guide />
    </main>
  )
}

export default Home
