import { useRef, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product-list.css'

// 상품 card 를 격자로 놓고, 누르면 상세 모달을 연다. 메인 섹션과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  const [selected, setSelected] = useState(null) // 모달로 보여 줄 상품
  const openerRef = useRef(null) // 모달을 연 카드 버튼. 닫을 때 여기로 초점을 돌려 준다.

  function open(product, button) {
    openerRef.current = button
    setSelected(product)
  }

  function close() {
    setSelected(null)
    openerRef.current?.focus()
  }

  return (
    <>
      <ul className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={open} />
        ))}
      </ul>
      {selected && <ProductModal product={selected} onClose={close} />}
    </>
  )
}

export default ProductGrid
