// 가상 상품 데이터. id 는 영문 소문자이고, image 는 public 폴더 아래의 사진 경로다.
// 가격, 재고, 설명, 분류는 연습용 가상 값이다.
// salePrice 가 있으면 할인 중이고, stock 이 0 이면 품절이다.
export const allProducts = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, stock: 24, image: 'images/products/storage-basket.png', desc: '옷, 소품, 잡동사니를 한꺼번에 넣어 두는 튼튼한 수납 바구니입니다.', isNew: false, isBest: false },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, stock: 18, image: 'images/products/drawer-organizer.png', desc: '서랍 속 작은 물건을 칸칸이 나눠 깔끔하게 정리해 줍니다.', isNew: false, isBest: true },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 5000, salePrice: 3000, stock: 9, image: 'images/products/folding-box.png', desc: '안 쓸 땐 납작하게 접어 두는 접이식 수납함입니다.', isNew: false, isBest: false },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 30, image: 'images/products/hangers.png', desc: '미끄러지지 않는 옷걸이 10개 묶음입니다.', isNew: false, isBest: true },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, stock: 15, image: 'images/products/pouch.png', desc: '충전기, 화장품 같은 작은 물건을 모아 두는 정리 파우치입니다.', isNew: true, isBest: false },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, stock: 27, image: 'images/products/cable-clip.png', desc: '책상 위 케이블이 흘러내리지 않게 잡아 줍니다.', isNew: true, isBest: false },
  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, stock: 12, image: 'images/products/mug.png', desc: '매일 쓰기 좋은 넉넉한 크기의 머그컵입니다.', isNew: false, isBest: false },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, stock: 22, image: 'images/products/spatula.png', desc: '열에 강해 볶음, 반죽 어디에나 쓰는 실리콘 주걱입니다.', isNew: false, isBest: false },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000, salePrice: 3000, stock: 7, image: 'images/products/food-container.png', desc: '냉장고와 전자레인지에 같이 쓰는 밀폐용기 3종 세트입니다.', isNew: false, isBest: true },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, stock: 29, image: 'images/products/scrubber.png', desc: '거품이 잘 나고 빨리 마르는 수세미 3개 묶음입니다.', isNew: false, isBest: true },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, stock: 11, image: 'images/products/glass-cup.png', desc: '음료를 시원하게 마시기 좋은 유리컵 2개 세트입니다.', isNew: true, isBest: false },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, stock: 20, image: 'images/products/measuring-spoon.png', desc: '1큰술부터 1/4작은술까지 계량하는 스푼 세트입니다.', isNew: true, isBest: false },
  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, stock: 16, image: 'images/products/toothbrush-holder.png', desc: '칫솔과 치약을 세워 두는 깔끔한 칫솔꽂이입니다.', isNew: false, isBest: false },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, stock: 25, image: 'images/products/shower-ball.png', desc: '부드러운 거품이 풍성하게 나는 샤워볼입니다.', isNew: false, isBest: false },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000, salePrice: 2000, stock: 3, image: 'images/products/towel.png', desc: '물기를 빠르게 흡수하는 부드러운 극세사 수건입니다.', isNew: false, isBest: true },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, stock: 0, image: 'images/products/bath-mat.png', desc: '물을 빨리 빨아들여 욕실 바닥을 보송하게 해 주는 발매트입니다.', isNew: false, isBest: false },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, stock: 14, image: 'images/products/dispenser.png', desc: '샴푸, 핸드워시를 덜어 쓰는 디스펜서 용기입니다.', isNew: false, isBest: false },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, stock: 5, image: 'images/products/non-slip-mat.png', desc: '욕실과 주방 바닥에서 미끄러지지 않게 잡아 주는 매트입니다.', isNew: true, isBest: false },
  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, stock: 26, image: 'images/products/spring-note.png', desc: '가볍게 적고 넘기기 좋은 스프링 노트입니다.', isNew: false, isBest: true },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, stock: 28, image: 'images/products/gel-pen.png', desc: '부드럽게 써지는 젤펜 3색 세트입니다.', isNew: false, isBest: false },
  { id: 'sticky-notes', name: '점착 메모지 세트', category: '문구', price: 1000, stock: 23, image: 'images/products/sticky-notes.png', desc: '책상과 모니터에 붙여 쓰는 점착 메모지 세트입니다.', isNew: false, isBest: false },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 3000, salePrice: 2000, stock: 13, image: 'images/products/desk-calendar.png', desc: '책상 위에 세워 두고 일정을 적는 탁상 달력입니다.', isNew: false, isBest: false },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, stock: 21, image: 'images/products/masking-tape.png', desc: '손으로 쉽게 찢어 붙이는 마스킹테이프 5종 세트입니다.', isNew: true, isBest: false },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, stock: 17, image: 'images/products/pencil-holder.png', desc: '펜과 가위를 한곳에 모아 두는 연필꽂이입니다.', isNew: false, isBest: false },
]

// 메인 화면의 섹션별 상품. 상품의 isBest, isNew 값으로 고른다.
export const products = allProducts.filter((product) => product.isBest) // 베스트

export const newProducts = allProducts.filter((product) => product.isNew) // 신상품

// 상품 사진 주소. 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
export const productImage = (image) => `${import.meta.env.BASE_URL}${image}`
