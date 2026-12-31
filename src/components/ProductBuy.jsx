import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { addToCart } from './cart.js'
import QuantityPicker from './QuantityPicker.jsx'
import '../styles/toast.css'
import '../styles/product-buy.css'

const TOAST_TIME = 4000 // toast 가 보이는 시간(ms)

// 상품 상세의 수량 선택, 합계, 장바구니 담기 버튼. 수량은 1부터 재고까지만 고를 수 있다.
function ProductBuy({ product }) {
  const { price, salePrice, stock } = product
  const [quantity, setQuantity] = useState(1)
  const [toast, setToast] = useState('')
  const timerRef = useRef(null)
  const soldOut = stock === 0
  const total = (salePrice ?? price) * quantity // 할인 중이면 할인가로 계산한다

  // 창을 닫으면 toast 를 지우는 예약도 없앤다.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  // 담고 안내를 잠깐 띄운다. 다시 누르면 시간을 처음부터 센다.
  function add() {
    const capped = addToCart(product, quantity)
    setQuantity(1)
    setToast(capped ? `재고가 ${stock}개라 ${stock}개까지만 담았어요` : '장바구니에 담았어요')
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setToast(''), TOAST_TIME)
  }

  return (
    <div className="product-buy">
      <div className="product-buy-row">
        <QuantityPicker value={quantity} max={stock} onChange={setQuantity} />
        <button type="button" className="product-buy-add" disabled={soldOut} onClick={add}>
          장바구니 담기
        </button>
      </div>
      {!soldOut && (
        <p className="product-buy-total">
          합계 <strong>{total.toLocaleString('ko-KR')}원</strong>
        </p>
      )}
      <div className="toast product-buy-toast" role="status">
        {toast && (
          <>
            <span>{toast}</span>
            <Link to="/cart">장바구니 보기</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default ProductBuy
