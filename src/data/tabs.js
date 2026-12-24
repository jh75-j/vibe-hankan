import { categories } from './categories.js'
import { allProducts, products, newProducts } from './products.js'

// 카테고리 이름 → 주소에 남는 값 (예: #/products?tab=storage)
const categoryIds = { 수납: 'storage', 주방: 'kitchen', 욕실: 'bathroom', 문구: 'stationery' }

// 상품 목록 화면의 tab. 순서대로 화면에 나온다.
export const productTabs = [
  { id: 'all', label: '전체', items: allProducts },
  ...categories.map((name) => ({
    id: categoryIds[name],
    label: name,
    items: allProducts.filter((product) => product.category === name),
  })),
  { id: 'best', label: '베스트', items: products },
  { id: 'new', label: '신상품', items: newProducts },
]

// 메뉴 이름으로 이동할 주소를 만든다.
export function productsPath(label) {
  // '1,000원 코너'는 tab 이 아니라 '전체' tab 에서 가격대를 고른 상태다.
  if (label === '1,000원 코너') return '/products?price=1000'

  const tab = productTabs.find((t) => t.label === label)
  return tab.id === 'all' ? '/products' : `/products?tab=${tab.id}`
}
