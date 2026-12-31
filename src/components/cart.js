import { useSyncExternalStore } from 'react'

// 장바구니에 담은 상품. id 와 수량만 [{ id, quantity }] 모양으로 두고(이름·가격은 DB 에서 가져온다), 새로고침해도 남게 localStorage 에 둔다.
const storageKey = 'cart'
const listeners = new Set()
let items = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
let reducedIds = [] // 재고에 맞춰 수량을 줄인 상품 id. 안내할 때만 쓰고 저장하지 않는다.

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// 바뀐 목록을 저장하고, 장바구니를 쓰는 화면에 알린다.
function save(next) {
  items = next
  localStorage.setItem(storageKey, JSON.stringify(items))
  listeners.forEach((listener) => listener())
}

// 이미 담은 상품이면 줄을 늘리지 않고 수량을 더한다. 재고보다 많으면 재고까지만 담고 true 를 돌려준다.
export function addToCart({ id, stock }, quantity) {
  const saved = items.find((item) => item.id === id)
  const wanted = (saved?.quantity ?? 0) + quantity
  const next = { id, quantity: Math.min(wanted, stock) }
  save(saved ? items.map((item) => (item.id === id ? next : item)) : [...items, next])
  return wanted > stock
}

// 담은 뒤 재고가 줄었으면 수량도 재고까지로 줄인다. 품절은 화면에 '품절'로 보여 주려고 그대로 둔다.
export function fitToStock(products) {
  const stockOf = (id) => products.find((product) => product.id === id)?.stock
  const over = items.filter(({ id, quantity }) => stockOf(id) > 0 && quantity > stockOf(id)).map(({ id }) => id)
  if (over.length === 0) return
  reducedIds = [...reducedIds, ...over]
  save(items.map((item) => (over.includes(item.id) ? { id: item.id, quantity: stockOf(item.id) } : item)))
}

export function changeQuantity(id, quantity) {
  reducedIds = reducedIds.filter((item) => item !== id) // 직접 바꾸면 줄였다는 안내를 지운다
  save(items.map((item) => (item.id === id ? { id, quantity } : item)))
}

// 지운 상품과 있던 자리를 돌려준다. '되돌리기'에서 restoreToCart 에 그대로 넘긴다.
export function removeFromCart(id) {
  const index = items.findIndex((item) => item.id === id)
  const item = items[index]
  save(items.toSpliced(index, 1))
  return { item, index }
}

export function restoreToCart({ item, index }) {
  if (items.some(({ id }) => id === item.id)) return // 그사이 다시 담았으면 그대로 둔다
  save(items.toSpliced(index, 0, item))
}

export function useCart() {
  return useSyncExternalStore(subscribe, () => items)
}

export function useReducedIds() {
  return useSyncExternalStore(subscribe, () => reducedIds)
}
