import '../styles/quantity-picker.css'

// 수량 −/+. 1부터 재고(max)까지만 고를 수 있다. 상품 상세와 장바구니가 같이 쓴다.
function QuantityPicker({ label = '수량', value, max, onChange }) {
  return (
    <div className="quantity-picker" role="group" aria-label={label}>
      <button type="button" aria-label="수량 줄이기" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="수량 늘리기" disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

export default QuantityPicker
