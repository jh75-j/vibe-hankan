import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductStatus from '../components/ProductStatus.jsx'
import { productTabs } from '../data/tabs.js'
import { useProducts } from '../lib/products.js'
import '../styles/products-page.css'

// 검색할 때는 띄어쓰기와 영문 대소문자를 따지지 않는다.
const normalize = (text) => text.replace(/\s/g, '').toLowerCase()

// 파는 가격. 할인 중이면 할인가로 비교한다.
const sellPrice = (product) => product.salePrice ?? product.price

// 할인율(0~1). 할인하지 않으면 0 이라 할인 상품 뒤에 온다.
const discountRate = (product) => (product.price - sellPrice(product)) / product.price

// 가격대 버튼의 항목. 파는 가격(할인가 우선)이 price 와 같은 상품만 보여 준다. price 가 없으면 전체.
const priceOptions = [
  { id: 'all', label: '전체' },
  ...[1000, 2000, 3000, 5000].map((price) => ({ id: String(price), label: `${price.toLocaleString('ko-KR')}원`, price })),
]

// 정렬 선택 상자의 항목. compare 가 없는 '기본순'은 상품 데이터 순서 그대로다.
const sortOptions = [
  { id: 'default', label: '기본순' },
  { id: 'price-asc', label: '낮은 가격순', compare: (a, b) => sellPrice(a) - sellPrice(b) },
  { id: 'price-desc', label: '높은 가격순', compare: (a, b) => sellPrice(b) - sellPrice(a) },
  { id: 'discount', label: '할인율순', compare: (a, b) => discountRate(b) - discountRate(a) },
]

// 처음에 보여 주는 개수이자, '더보기'를 한 번 누를 때마다 늘어나는 개수
const PAGE_SIZE = 12

// 상품을 PAGE_SIZE 개씩 보여 준다. 더 볼 상품이 없으면 버튼을 숨긴다.
function PagedGrid({ items }) {
  const [count, setCount] = useState(PAGE_SIZE)

  return (
    <>
      <ProductGrid items={items.slice(0, count)} />
      {count < items.length && (
        <button type="button" className="products-load-more" onClick={() => setCount(count + PAGE_SIZE)}>
          더보기 ({count}/{items.length})
        </button>
      )}
    </>
  )
}

function Products() {
  const { status, products } = useProducts()
  const [params, setParams] = useSearchParams()
  // 고른 tab 은 주소에서 읽는다. 없거나 모르는 값이면 '전체'.
  const tab = productTabs.find((t) => t.id === params.get('tab')) ?? productTabs[0]
  const sort = sortOptions.find((o) => o.id === params.get('sort')) ?? sortOptions[0]
  const range = priceOptions.find((o) => o.id === params.get('price')) ?? priceOptions[0]
  // toSorted 는 원래 목록을 바꾸지 않고 정렬한 새 목록을 만든다.
  const [query, setQuery] = useState('') // 검색창에 쓴 글자
  const keyword = normalize(query)
  const searchRef = useRef(null)

  // X 버튼: 검색어를 지우고 바로 다시 쓸 수 있게 검색창으로 초점을 옮긴다.
  function clearQuery() {
    setQuery('')
    searchRef.current.focus()
  }
  // 고른 tab 안에서 가격대와 상품명이 맞는 상품을 찾고, 그 결과를 정렬한다.
  const tabItems = products.filter(tab.match)
  const found = tabItems.filter(
    (product) => (!range.price || sellPrice(product) === range.price) && normalize(product.name).includes(keyword),
  )
  const items = sort.compare ? found.toSorted(sort.compare) : found
  const tabsRef = useRef(null)
  const pricesRef = useRef(null)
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

  // tab, 정렬, 가격대를 주소에 남긴다. 기본값은 주소에 쓰지 않는다.
  function changeParams(changed, options) {
    const { tabId, sortId, priceId } = { tabId: tab.id, sortId: sort.id, priceId: range.id, ...changed }
    const next = {}
    if (tabId !== 'all') next.tab = tabId
    if (sortId !== 'default') next.sort = sortId
    if (priceId !== 'all') next.price = priceId
    setParams(next, options)
  }

  // '조건 지우기': tab, 검색어, 가격대를 처음으로 되돌린다. 정렬은 그대로 둔다.
  function resetFilters() {
    setQuery('')
    changeParams({ tabId: 'all', priceId: 'all' }, { replace: true })
  }

  // 결과 개수 앞에 붙는 말. 예: '주방 · 컵 · 3,000원'
  const countLabel = [tab.label, keyword && query.trim(), range.id !== 'all' && range.label].filter(Boolean).join(' · ')

  // 휴대폰에서 고른 tab·가격대가 화면 밖에 있으면, 그 줄만 옆으로 밀어 가운데로 데려온다.
  useEffect(() => {
    for (const row of [tabsRef.current, pricesRef.current]) {
      const button = row.querySelector('[aria-pressed="true"]')
      const rowBox = row.getBoundingClientRect()
      const box = button.getBoundingClientRect()
      row.scrollLeft += box.left + box.width / 2 - (rowBox.left + rowBox.width / 2)
    }
  }, [tab.id, range.id])

  return (
    <main>
      <section className="products products-page" aria-labelledby="products-page-title">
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
                onClick={() => changeParams({ tabId: id })}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="products-filters">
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

          <div ref={pricesRef} className="products-prices" role="group" aria-label="가격대">
            {priceOptions.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="products-price-button"
                aria-pressed={id === range.id}
                onClick={() => changeParams({ priceId: id }, { replace: true })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-toolbar">
          <p className="products-count" role="status">
            {status === 'ready' && `${countLabel} ${items.length}개`}
          </p>
          <select
            className="products-sort"
            aria-label="정렬"
            value={sort.id}
            onChange={(e) => changeParams({ sortId: e.target.value }, { replace: true })}
          >
            {sortOptions.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {status !== 'ready' ? (
          <ProductStatus status={status} />
        ) : items.length > 0 ? (
          // key: 조건(tab, 가격대, 정렬, 검색어)을 바꾸면 다시 처음 개수부터 보여 준다.
          <PagedGrid key={[tab.id, range.id, sort.id, keyword].join('|')} items={items} />
        ) : (
          <div className="products-empty">
            <p>{tabItems.length > 0 ? '조건에 맞는 상품이 없습니다' : '준비 중인 상품입니다'}</p>
            {tabItems.length > 0 && (
              <button type="button" className="products-reset" onClick={resetFilters}>
                조건 지우기
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  )
}

export default Products
