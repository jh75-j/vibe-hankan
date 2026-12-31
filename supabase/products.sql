-- 전체를 한 묶음으로 실행해서, 중간에 오류가 나면 아무것도 바뀌지 않게 한다.
begin;

-- 이미 products 표가 있으면 지운다. (표에서 직접 고친 값도 함께 지워진다)
drop table if exists public.products;

-- 상품 표를 만든다. sale_price 만 비워 둘 수 있고, stock 은 0 이상이어야 한다.
create table public.products (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  sale_price integer,
  stock integer not null check (stock >= 0),
  image text not null,
  description text not null,
  is_new boolean not null,
  is_best boolean not null,
  sort_order integer not null
);

-- src/data/products.js 의 상품 24개를 적힌 순서대로 넣는다.
insert into public.products
  (id, name, category, price, sale_price, stock, image, description, is_new, is_best, sort_order)
values
  ('storage-basket', '수납 바구니', '수납', 2000, null, 24, 'images/products/storage-basket.png', '옷, 소품, 잡동사니를 한꺼번에 넣어 두는 튼튼한 수납 바구니입니다.', false, false, 1),
  ('drawer-organizer', '서랍 정리함', '수납', 3000, null, 18, 'images/products/drawer-organizer.png', '서랍 속 작은 물건을 칸칸이 나눠 깔끔하게 정리해 줍니다.', false, true, 2),
  ('folding-box', '접이식 수납함', '수납', 5000, 3000, 9, 'images/products/folding-box.png', '안 쓸 땐 납작하게 접어 두는 접이식 수납함입니다.', false, false, 3),
  ('hangers', '옷걸이 10개', '수납', 3000, 2000, 30, 'images/products/hangers.png', '미끄러지지 않는 옷걸이 10개 묶음입니다.', false, true, 4),
  ('pouch', '정리 파우치', '수납', 1000, null, 15, 'images/products/pouch.png', '충전기, 화장품 같은 작은 물건을 모아 두는 정리 파우치입니다.', true, false, 5),
  ('cable-clip', '케이블 클립', '수납', 1000, null, 27, 'images/products/cable-clip.png', '책상 위 케이블이 흘러내리지 않게 잡아 줍니다.', true, false, 6),
  ('mug', '머그컵', '주방', 3000, null, 12, 'images/products/mug.png', '매일 쓰기 좋은 넉넉한 크기의 머그컵입니다.', false, false, 7),
  ('spatula', '실리콘 주걱', '주방', 2000, null, 22, 'images/products/spatula.png', '열에 강해 볶음, 반죽 어디에나 쓰는 실리콘 주걱입니다.', false, false, 8),
  ('food-container', '밀폐용기 3종', '주방', 5000, 3000, 7, 'images/products/food-container.png', '냉장고와 전자레인지에 같이 쓰는 밀폐용기 3종 세트입니다.', false, true, 9),
  ('scrubber', '수세미 3개', '주방', 1000, null, 29, 'images/products/scrubber.png', '거품이 잘 나고 빨리 마르는 수세미 3개 묶음입니다.', false, true, 10),
  ('glass-cup', '유리컵 2개', '주방', 3000, null, 11, 'images/products/glass-cup.png', '음료를 시원하게 마시기 좋은 유리컵 2개 세트입니다.', true, false, 11),
  ('measuring-spoon', '계량스푼', '주방', 2000, null, 20, 'images/products/measuring-spoon.png', '1큰술부터 1/4작은술까지 계량하는 스푼 세트입니다.', true, false, 12),
  ('toothbrush-holder', '칫솔꽂이', '욕실', 2000, null, 16, 'images/products/toothbrush-holder.png', '칫솔과 치약을 세워 두는 깔끔한 칫솔꽂이입니다.', false, false, 13),
  ('shower-ball', '샤워볼', '욕실', 1000, null, 25, 'images/products/shower-ball.png', '부드러운 거품이 풍성하게 나는 샤워볼입니다.', false, false, 14),
  ('towel', '극세사 수건', '욕실', 3000, 2000, 3, 'images/products/towel.png', '물기를 빠르게 흡수하는 부드러운 극세사 수건입니다.', false, true, 15),
  ('bath-mat', '규조토 발매트', '욕실', 5000, null, 0, 'images/products/bath-mat.png', '물을 빨리 빨아들여 욕실 바닥을 보송하게 해 주는 발매트입니다.', false, false, 16),
  ('dispenser', '디스펜서 용기', '욕실', 2000, null, 14, 'images/products/dispenser.png', '샴푸, 핸드워시를 덜어 쓰는 디스펜서 용기입니다.', false, false, 17),
  ('non-slip-mat', '미끄럼방지 매트', '욕실', 3000, null, 5, 'images/products/non-slip-mat.png', '욕실과 주방 바닥에서 미끄러지지 않게 잡아 주는 매트입니다.', true, false, 18),
  ('spring-note', '스프링 노트', '문구', 1000, null, 26, 'images/products/spring-note.png', '가볍게 적고 넘기기 좋은 스프링 노트입니다.', false, true, 19),
  ('gel-pen', '젤펜 3색', '문구', 2000, null, 28, 'images/products/gel-pen.png', '부드럽게 써지는 젤펜 3색 세트입니다.', false, false, 20),
  ('sticky-notes', '점착 메모지 세트', '문구', 1000, null, 23, 'images/products/sticky-notes.png', '책상과 모니터에 붙여 쓰는 점착 메모지 세트입니다.', false, false, 21),
  ('desk-calendar', '탁상 달력', '문구', 3000, 2000, 13, 'images/products/desk-calendar.png', '책상 위에 세워 두고 일정을 적는 탁상 달력입니다.', false, false, 22),
  ('masking-tape', '마스킹테이프 5종', '문구', 3000, null, 21, 'images/products/masking-tape.png', '손으로 쉽게 찢어 붙이는 마스킹테이프 5종 세트입니다.', true, false, 23),
  ('pencil-holder', '연필꽂이', '문구', 2000, null, 17, 'images/products/pencil-holder.png', '펜과 가위를 한곳에 모아 두는 연필꽂이입니다.', false, false, 24);

-- RLS(줄마다 권한 규칙)를 켠다.
alter table public.products enable row level security;

-- 누구나 '보기'만 할 수 있는 규칙을 하나 만든다.
create policy "누구나 상품 보기"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- 자동으로 붙었을 수 있는 권한을 모두 거둬서 select 만 남게 준비한다.
revoke all on public.products from anon, authenticated;

-- Data API 로 상품을 볼 수 있게 select 만 허락한다.
grant select on public.products to anon, authenticated;

-- 여기까지 문제가 없으면 저장한다.
commit;

-- 넣은 상품 수를 확인한다. 24 가 나오면 성공이다.
select count(*) as product_count from public.products;
