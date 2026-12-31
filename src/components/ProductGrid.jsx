import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import '../styles/product-list.css'

// 상품 card 를 격자로 놓는다. 누르면 주소에 상품 id 를 남기고, ProductDetail 이 상세 모달을 연다.
// 메인 섹션과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  const [params, setParams] = useSearchParams()
  const openId = params.get('product')
  const openerRef = useRef(null) // 모달을 연 카드 버튼. 닫을 때 여기로 초점을 돌려 준다.

  function open(product, button) {
    openerRef.current = button
    const next = new URLSearchParams(params)
    next.set('product', product.id)
    setParams(next, { state: { fromCard: true } })
  }

  // X, 배경, Esc, 뒤로 가기 중 무엇으로 닫아도 주소에서 product 가 사라진다.
  useEffect(() => {
    if (!openId) return
    return () => {
      openerRef.current?.focus()
      openerRef.current = null
    }
  }, [openId])

  return (
    <ul className="products-grid">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onSelect={open} />
      ))}
    </ul>
  )
}

export default ProductGrid
