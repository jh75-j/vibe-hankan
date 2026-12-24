import ProductGrid from './ProductGrid.jsx'

// 베스트, 신상품처럼 제목과 상품만 다른 섹션에 같이 쓴다.
function ProductList({ id, title, items }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="products" aria-labelledby={titleId}>
      <h2 id={titleId} className="products-title">
        {title}
      </h2>
      <ProductGrid items={items} />
    </section>
  )
}

export default ProductList
