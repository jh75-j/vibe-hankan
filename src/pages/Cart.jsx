import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { changeQuantity, fitToStock, removeFromCart, restoreToCart, useCart, useReducedIds } from '../components/cart.js'
import ProductStatus from '../components/ProductStatus.jsx'
import QuantityPicker from '../components/QuantityPicker.jsx'
import { isLowStock, productImage, stockText, useProducts } from '../lib/products.js'
import '../styles/page.css'
import '../styles/toast.css'
import '../styles/cart.css'

const TOAST_TIME = 5000 // '되돌리기'를 누를 수 있는 시간(ms)

const won = (n) => `${n.toLocaleString('ko-KR')}원`

function Cart() {
  const cart = useCart()
  const reducedIds = useReducedIds()
  const { status, products } = useProducts()
  const navigate = useNavigate()
  const titleRef = useRef(null)
  const timerRef = useRef(null)
  const [removed, setRemoved] = useState(null) // 방금 삭제한 상품. 있으면 toast 를 보여 준다.

  // 장바구니에는 id 와 수량만 있다. 나머지는 불러온 상품에서 찾아 붙이고, DB 에서 없어진 상품은 뺀다.
  const rows = cart.flatMap(({ id, quantity }) => {
    const product = products.find((p) => p.id === id)
    if (!product) return []
    const count = Math.min(quantity, product.stock) // 품절이면 0 이라 합계에 들어가지 않는다
    const price = product.salePrice ?? product.price // 할인 중이면 할인가
    return [{ product, count, price, amount: price * count }]
  })
  const total = rows.reduce((sum, row) => sum + row.amount, 0)

  // 담은 뒤 재고가 줄었으면, 저장된 수량도 재고까지로 줄인다.
  useEffect(() => fitToStock(products), [cart, products])

  // 화면을 떠나면 toast 를 지우는 예약도 없앤다.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  // 누른 버튼이 사라지므로, 키보드로 쓰는 사람을 위해 초점을 제목으로 옮긴다.
  function remove(id) {
    setRemoved(removeFromCart(id))
    titleRef.current.focus({ preventScroll: true })
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setRemoved(null), TOAST_TIME)
  }

  function undo() {
    restoreToCart(removed)
    setRemoved(null)
    titleRef.current.focus({ preventScroll: true })
    clearTimeout(timerRef.current)
  }

  let content
  if (cart.length > 0 && status !== 'ready') {
    content = <ProductStatus status={status} />
  } else if (rows.length === 0) {
    content = (
      <>
        <p className="page-desc">장바구니가 비어 있어요</p>
        <Link to="/products" className="page-link">
          상품 보러 가기
        </Link>
      </>
    )
  } else {
    content = (
      <>
        <ul className="cart-list">
          {rows.map(({ product, count, price, amount }) => {
            const { id, name, image, stock } = product
            const soldOut = stock === 0
            return (
              <li key={id} className="cart-item">
                <img className="cart-image" src={productImage(image)} alt="" width="80" height="80" />
                <div className="cart-info">
                  <h2 className="cart-name">
                    {/* 주소에 product 를 남기면 ProductDetail 이 상세를 연다. 닫으면 장바구니로 돌아온다. */}
                    <Link to={{ search: `?product=${id}` }} state={{ fromCard: true }}>
                      {name}
                    </Link>
                  </h2>
                  <p className="cart-price">{won(price)}</p>
                  {soldOut ? (
                    <p className="cart-stock">
                      <span className="badge badge-soldout">품절</span> 합계에서 뺐어요
                    </p>
                  ) : (
                    <p className={isLowStock(stock) ? 'cart-stock is-low' : 'cart-stock'}>
                      {reducedIds.includes(id) ? `재고가 ${stock}개라 ${stock}개로 줄였어요` : stockText(stock)}
                    </p>
                  )}
                </div>
                {!soldOut && <strong className="cart-amount">{won(amount)}</strong>}
                <div className="cart-controls">
                  {!soldOut && (
                    <QuantityPicker
                      label={`${name} 수량`}
                      value={count}
                      max={stock}
                      onChange={(quantity) => changeQuantity(id, quantity)}
                    />
                  )}
                  <button type="button" className="cart-remove" aria-label={`${name} 삭제`} onClick={() => remove(id)}>
                    삭제
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="cart-summary">
          <p className="cart-total">
            상품 금액 합계 <strong>{won(total)}</strong>
          </p>
          <p className="cart-shipping">첫 주문은 배송비가 무료입니다.</p>
          {/* 담은 상품이 모두 품절이면 주문할 것이 없다. */}
          <div className="cart-order">
            <button type="button" disabled={total === 0} onClick={() => navigate('/checkout')}>
              주문하기
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <main className="page">
      <h1 ref={titleRef} className="page-title cart-title" tabIndex={-1}>
        장바구니
      </h1>
      {content}
      <div className="toast cart-toast" role="status">
        {removed && (
          <>
            <span>삭제했어요</span>
            <button type="button" onClick={undo}>
              되돌리기
            </button>
          </>
        )}
      </div>
    </main>
  )
}

export default Cart
