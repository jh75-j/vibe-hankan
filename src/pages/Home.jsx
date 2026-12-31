import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { productsPath } from '../data/tabs.js'
import { useProducts } from '../lib/products.js'
import '../styles/home.css'

function Home() {
  const { status, products } = useProducts()
  const best = products.filter((product) => product.isBest)
  const newProducts = products.filter((product) => product.isNew)

  return (
    <main className="home">
      <Hero />
      <CategoryShortcuts />
      <ProductList id="product-list" title="베스트" status={status} items={best} moreTo={productsPath('베스트')} />
      <ProductList id="new-products" title="신상품" status={status} items={newProducts} moreTo={productsPath('신상품')} />
      <Guide />
    </main>
  )
}

export default Home
