import { products } from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import '../styles/product-list.css'

// id="product-list" 는 hero 배너의 '상품 보러 가기' 버튼이 이동하는 위치다.
function ProductList() {
  return (
    <section id="product-list" className="products" aria-labelledby="products-title">
      <h2 id="products-title" className="products-title">
        베스트
      </h2>
      <ul className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </ul>
    </section>
  )
}

export default ProductList
