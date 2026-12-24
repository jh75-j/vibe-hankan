import { productImage } from '../data/products.js'

// 카드 전체가 버튼이다. 누르면 onSelect 로 이 상품과 눌린 버튼을 알려 준다.
function ProductCard({ product, onSelect }) {
  const { name, price, salePrice, image } = product

  return (
    <li className="product-card">
      <button type="button" className="product-card-button" onClick={(e) => onSelect(product, e.currentTarget)}>
        <img className="product-image" src={productImage(image)} alt={name} width="400" height="400" />
        <div className="product-info">
          <h3 className="product-name">{name}</h3>
          <p className="product-price">{(salePrice ?? price).toLocaleString('ko-KR')}원</p>
        </div>
      </button>
    </li>
  )
}

export default ProductCard
