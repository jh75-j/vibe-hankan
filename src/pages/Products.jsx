import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import { productTabs } from '../data/tabs.js'
import '../styles/products-page.css'

// 파는 가격. 할인 중이면 할인가로 비교한다.
const sellPrice = (product) => product.salePrice ?? product.price

// 할인율(0~1). 할인하지 않으면 0 이라 할인 상품 뒤에 온다.
const discountRate = (product) => (product.price - sellPrice(product)) / product.price

// 정렬 선택 상자의 항목. compare 가 없는 '기본순'은 상품 데이터 순서 그대로다.
const sortOptions = [
  { id: 'default', label: '기본순' },
  { id: 'price-asc', label: '낮은 가격순', compare: (a, b) => sellPrice(a) - sellPrice(b) },
  { id: 'price-desc', label: '높은 가격순', compare: (a, b) => sellPrice(b) - sellPrice(a) },
  { id: 'discount', label: '할인율순', compare: (a, b) => discountRate(b) - discountRate(a) },
]

function Products() {
  const [params, setParams] = useSearchParams()
  // 고른 tab 은 주소에서 읽는다. 없거나 모르는 값이면 '전체'.
  const tab = productTabs.find((t) => t.id === params.get('tab')) ?? productTabs[0]
  const sort = sortOptions.find((o) => o.id === params.get('sort')) ?? sortOptions[0]
  // toSorted 는 원래 목록을 바꾸지 않고 정렬한 새 목록을 만든다.
  const items = sort.compare ? tab.items.toSorted(sort.compare) : tab.items
  const tabsRef = useRef(null)

  // tab 과 정렬을 주소에 남긴다. 기본값은 주소에 쓰지 않는다.
  function changeParams(tabId, sortId, options) {
    const next = {}
    if (tabId !== 'all') next.tab = tabId
    if (sortId !== 'default') next.sort = sortId
    setParams(next, options)
  }

  // 휴대폰에서 고른 tab 이 화면 밖에 있으면, tab 줄만 옆으로 밀어 가운데로 데려온다.
  useEffect(() => {
    const list = tabsRef.current
    const button = list.querySelector('[aria-pressed="true"]')
    const listBox = list.getBoundingClientRect()
    const box = button.getBoundingClientRect()
    list.scrollLeft += box.left + box.width / 2 - (listBox.left + listBox.width / 2)
  }, [tab.id])

  return (
    <main>
      <section className="products" aria-labelledby="products-page-title">
        <h1 id="products-page-title" className="products-title">
          전체 상품
        </h1>

        <ul ref={tabsRef} className="products-tabs" aria-label="카테고리 선택">
          {productTabs.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                className="products-tab"
                aria-pressed={id === tab.id}
                onClick={() => changeParams(id, sort.id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="products-toolbar">
          <p className="products-count" role="status">
            {tab.label} {tab.items.length}개
          </p>
          <select
            className="products-sort"
            aria-label="정렬"
            value={sort.id}
            onChange={(e) => changeParams(tab.id, e.target.value, { replace: true })}
          >
            {sortOptions.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {items.length > 0 ? (
          // key: tab 을 바꾸면 열려 있던 모달 상태를 비운다.
          <ProductGrid key={tab.id} items={items} />
        ) : (
          <p className="products-empty">준비 중인 상품입니다</p>
        )}
      </section>
    </main>
  )
}

export default Products
