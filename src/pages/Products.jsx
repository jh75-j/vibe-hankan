import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import { productTabs } from '../data/tabs.js'
import '../styles/products-page.css'

// 검색할 때는 띄어쓰기와 영문 대소문자를 따지지 않는다.
const normalize = (text) => text.replace(/\s/g, '').toLowerCase()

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
  const [query, setQuery] = useState('') // 검색창에 쓴 글자
  const keyword = normalize(query)
  const searchRef = useRef(null)

  // X 버튼: 검색어를 지우고 바로 다시 쓸 수 있게 검색창으로 초점을 옮긴다.
  function clearQuery() {
    setQuery('')
    searchRef.current.focus()
  }
  // 고른 tab 안에서 상품명으로 찾고, 그 결과를 정렬한다.
  const found = keyword ? tab.items.filter((product) => normalize(product.name).includes(keyword)) : tab.items
  const items = sort.compare ? found.toSorted(sort.compare) : found
  const tabsRef = useRef(null)
  const location = useLocation()

  // GNB 검색 아이콘으로 들어오면 검색창에서 바로 입력할 수 있게 한다.
  // 표시는 한 번 쓰고 지워서, 새로고침이나 뒤로 가기 때 다시 초점이 가지 않게 한다.
  useEffect(() => {
    if (!location.state?.focusSearch) return
    searchRef.current.focus()
    setParams(params, { replace: true, state: null })
    // 화면에 들어오거나 아이콘을 누를 때마다 한 번만 확인하면 된다.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])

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

        <div className="products-search">
          <input
            id="product-search"
            ref={searchRef}
            type="search"
            className="products-search-input"
            aria-label="상품 검색"
            placeholder="상품명을 입력하세요"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="products-search-clear" aria-label="검색어 지우기" onClick={clearQuery}>
              ×
            </button>
          )}
        </div>

        <div className="products-toolbar">
          <p className="products-count" role="status">
            {keyword ? `${tab.label} · ${query.trim()}` : tab.label} {items.length}개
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
          <p className="products-empty">{tab.items.length > 0 ? '검색 결과가 없습니다.' : '준비 중인 상품입니다'}</p>
        )}
      </section>
    </main>
  )
}

export default Products
