import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import ProductModal from './ProductModal.jsx'
import { useProducts } from '../lib/products.js'

// 주소의 product 값(예: #/products?product=mug)에 맞는 상품의 상세 모달을 연다.
// 주소를 보고 열기 때문에, 주소로 바로 들어오거나 새로고침해도 그 상품이 나온다.
function ProductDetail() {
  const { products } = useProducts()
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === params.get('product'))

  if (!product) return null

  // 카드를 눌러 열었으면 뒤로 가서 닫고, 주소로 바로 들어왔으면 주소에서 product 만 지운다.
  function close() {
    if (state?.fromCard) {
      navigate(-1)
      return
    }
    const next = new URLSearchParams(params)
    next.delete('product')
    setParams(next, { replace: true })
  }

  return <ProductModal key={product.id} product={product} onClose={close} />
}

export default ProductDetail
