function ProductCard({ id, name, price }) {
  // 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
  const src = `${import.meta.env.BASE_URL}images/products/${id}.png`

  return (
    <li className="product-card">
      <img className="product-image" src={src} alt={name} width="400" height="400" />
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price.toLocaleString('ko-KR')}원</p>
      </div>
    </li>
  )
}

export default ProductCard
