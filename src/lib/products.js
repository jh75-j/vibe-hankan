import { useSyncExternalStore } from 'react'
import { supabase } from './supabase.js'

// 표의 칸 이름(sale_price)을 화면에서 쓰는 이름(salePrice)으로 바꿔서 받는다.
const COLUMNS =
  'id, name, category, price, salePrice:sale_price, stock, image, desc:description, isNew:is_new, isBest:is_best'

// 모든 화면이 같이 쓰는 상품. status 는 loading(불러오는 중) / ready(완료) / error(실패).
const listeners = new Set()
let state = { status: 'loading', products: [] }

function setState(next) {
  state = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Supabase 의 products 표에서 상품을 sort_order 순서로 불러온다. '다시 시도' 버튼도 이것을 부른다.
export async function loadProducts() {
  setState({ status: 'loading', products: [] })
  try {
    if (!supabase) throw new Error('.env 에 VITE_SUPABASE_URL 과 VITE_SUPABASE_PUBLISHABLE_KEY 를 적어 주세요.')
    const { data, error } = await supabase.from('products').select(COLUMNS).order('sort_order')
    if (error) throw error
    setState({ status: 'ready', products: data })
  } catch (error) {
    console.error('상품을 불러오지 못했습니다.', error)
    setState({ status: 'error', products: [] })
  }
}

export function useProducts() {
  return useSyncExternalStore(subscribe, () => state)
}

// 상품 사진 주소. 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
export const productImage = (image) => `${import.meta.env.BASE_URL}${image}`

// 재고 안내. 5개 이하면 강조해서 '남은 수량'으로 알려 준다.
export const isLowStock = (stock) => stock <= 5

export function stockText(stock) {
  if (stock === 0) return '품절된 상품이에요'
  return isLowStock(stock) ? `남은 수량 ${stock}개` : `재고 ${stock}개`
}

// 사이트가 열릴 때 한 번 불러온다.
loadProducts()
