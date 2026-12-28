import { productImage } from '../data/products.js'
import { toggleWish, useWishlist } from './wishlist.js'

const won = (n) => `${n.toLocaleString('ko-KR')}원`

// 찜 버튼을 뺀 카드 전체가 버튼이다. 누르면 onSelect 로 이 상품과 눌린 버튼을 알려 준다.
function ProductCard({ product, onSelect }) {
  const { id, name, price, salePrice, image, stock, isNew, isBest } = product
  const soldOut = stock === 0
  const rate = salePrice ? Math.round(((price - salePrice) / price) * 100) : 0 // 할인률(%)
  const wished = useWishlist().includes(id)

  return (
    <li className="product-card">
      <button type="button" className="product-card-button" onClick={(e) => onSelect(product, e.currentTarget)}>
        <div className="product-media">
          <img className="product-image" src={productImage(image)} alt={name} width="400" height="400" />
          <div className="product-badges">
            {isBest && <span className="badge badge-best">BEST</span>}
            {isNew && <span className="badge badge-new">NEW</span>}
            {soldOut && <span className="badge badge-soldout">품절</span>}
          </div>
        </div>
        <div className="product-info">
          <h3 className="product-name">{name}</h3>
          <p className="product-price">
            {salePrice ? (
              <>
                <del className="product-original">{won(price)}</del>
                <strong className="product-sale">{won(salePrice)}</strong>
                <span className="product-rate">{rate}%</span>
              </>
            ) : (
              <span>{won(price)}</span>
            )}
          </p>
        </div>
      </button>
      <div className="product-wish-area">
        <button
          type="button"
          className="product-wish"
          aria-label={`${name} 찜`}
          aria-pressed={wished}
          onClick={() => toggleWish(id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20Z" />
          </svg>
        </button>
      </div>
    </li>
  )
}

export default ProductCard
