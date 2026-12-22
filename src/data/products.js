// 가상 상품 데이터. id 는 public/images/products 안의 png 파일 이름과 같다. (예: 'mug' -> products/mug.png)
// 가격과 분류는 연습용 가상 값이다.
export const allProducts = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000 },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 2000 },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 3000 },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 2000 },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 2000 },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000 },
  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000 },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 1000 },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000 },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000 },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 1000 },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000 },
  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000 },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000 },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000 },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000 },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000 },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000 },
  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000 },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 1000 },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 1000 },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 2000 },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000 },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 2000 },
]

// 메인 화면의 섹션별 상품. 고를 id 만 적고, 내용은 allProducts 에서 가져온다.
const pick = (ids) => ids.map((id) => allProducts.find((product) => product.id === id))

export const products = pick([
  'storage-basket',
  'mug',
  'toothbrush-holder',
  'spring-note',
  'food-container',
  'towel',
])

export const newProducts = pick([
  'drawer-organizer',
  'spatula',
  'dispenser',
  'sticky-notes',
  'hangers',
  'scrubber',
])
