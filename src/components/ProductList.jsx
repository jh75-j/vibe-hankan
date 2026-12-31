import { Link } from 'react-router-dom'
import ProductGrid from './ProductGrid.jsx'
import ProductStatus from './ProductStatus.jsx'

// 메인 섹션에 보여 주는 최대 개수
const MAX_ITEMS = 4

// 베스트, 신상품처럼 제목과 상품만 다른 섹션에 같이 쓴다.
function ProductList({ id, title, status, items, moreTo }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="products" aria-labelledby={titleId}>
      <div className="products-head">
        <h2 id={titleId} className="products-title">
          {title}
        </h2>
        {items.length > MAX_ITEMS && (
          <Link to={moreTo} className="products-more" aria-label={`${title} 더 보기`}>
            더 보기&gt;
          </Link>
        )}
      </div>
      {status === 'ready' ? <ProductGrid items={items.slice(0, MAX_ITEMS)} /> : <ProductStatus status={status} />}
    </section>
  )
}

export default ProductList
