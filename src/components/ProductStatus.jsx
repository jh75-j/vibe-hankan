import { loadProducts } from '../lib/products.js'
import '../styles/products-page.css'

// 상품을 불러오는 중이거나 실패했을 때 상품 자리에 보여 주는 안내
function ProductStatus({ status }) {
  if (status === 'loading') {
    return (
      <div className="products-empty" role="status">
        <p>상품을 불러오는 중이에요</p>
      </div>
    )
  }

  return (
    <div className="products-empty" role="alert">
      <p>상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요</p>
      <button type="button" className="products-reset" onClick={loadProducts}>
        다시 시도
      </button>
    </div>
  )
}

export default ProductStatus
