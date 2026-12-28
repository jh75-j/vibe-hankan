import { useSyncExternalStore } from 'react'

// 찜한 상품 id 목록. 카드와 GNB 가 같이 쓰고, 새로고침해도 남게 localStorage 에 둔다.
const storageKey = 'wishlist'
const listeners = new Set()
let ids = JSON.parse(localStorage.getItem(storageKey) ?? '[]')

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function toggleWish(id) {
  ids = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
  localStorage.setItem(storageKey, JSON.stringify(ids))
  listeners.forEach((listener) => listener())
}

export function useWishlist() {
  return useSyncExternalStore(subscribe, () => ids)
}
