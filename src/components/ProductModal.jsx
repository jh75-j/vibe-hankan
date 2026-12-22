import { useEffect, useRef } from 'react'
import { newProducts, productImage, products as bestProducts } from '../data/products.js'
import '../styles/product-modal.css'

const won = (n) => `${n.toLocaleString('ko-KR')}원`

// 상품 상세 모달. <dialog> 의 showModal() 을 쓰면 Esc 로 닫기, 뒤 화면 막기, 초점 가두기를 브라우저가 해 준다.
// 닫는 세 가지: X 버튼, 바깥 어두운 배경, Esc. 모두 dialog 의 close 로 모여 onClose 가 한 번 불린다.
function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const { id, name, category, price, salePrice, desc, stock } = product

  const isBest = bestProducts.some((p) => p.id === id)
  const isNew = newProducts.some((p) => p.id === id)
  const soldOut = stock === 0

  useEffect(() => {
    dialogRef.current.showModal()
    closeRef.current.focus() // 열리면 X 버튼으로 초점

    // 뒤 화면이 스크롤되지 않게 막는다. 스크롤바가 사라지며 화면이 밀리지 않게 그만큼 여백을 준다.
    const body = document.body
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = ''
      body.style.paddingRight = ''
    }
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby="product-modal-name"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && close()} // 바깥(어두운 곳)을 누르면 닫기
    >
      <button ref={closeRef} type="button" className="product-modal-close" aria-label="닫기" onClick={close}>
        ×
      </button>

      <div className="product-modal-scroll">
        <div className="product-modal-media">
          <img className="product-modal-image" src={productImage(id)} alt={name} width="400" height="400" />
          <div className="product-modal-badges">
            {isBest && <span className="badge badge-best">BEST</span>}
            {isNew && <span className="badge badge-new">NEW</span>}
            {soldOut && <span className="badge badge-soldout">품절</span>}
          </div>
        </div>

        <div className="product-modal-body">
          <p className="product-modal-category">{category}</p>
          <h3 id="product-modal-name" className="product-modal-name">
            {name}
          </h3>

          <p className="product-modal-prices">
            {salePrice ? (
              <>
                <del className="product-modal-original">{won(price)}</del>
                <strong className="product-modal-sale">{won(salePrice)}</strong>
              </>
            ) : (
              <strong className="product-modal-sale">{won(price)}</strong>
            )}
          </p>

          <p className="product-modal-desc">{desc}</p>
          <p className={soldOut ? 'product-modal-stock is-soldout' : 'product-modal-stock'}>
            {soldOut ? '품절' : `재고 ${stock}개`}
          </p>
        </div>
      </div>
    </dialog>
  )
}

export default ProductModal
