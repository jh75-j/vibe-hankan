import { useRef, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product-list.css'

// 베스트, 신상품처럼 제목과 상품만 다른 섹션에 같이 쓴다.
function ProductList({ id, title, items }) {
  const titleId = `${id}-title`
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
    <section id={id} className="products" aria-labelledby={titleId}>
      <h2 id={titleId} className="products-title">
        {title}
      </h2>
      <ul className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={open} />
        ))}
      </ul>
      {selected && <ProductModal product={selected} onClose={close} />}
    </section>
  )
}

export default ProductList
