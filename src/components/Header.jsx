import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { utilMenu, utilPaths, categoryMenu } from '../data/menu.js'
import { productTabs, productsPath } from '../data/tabs.js'
import { useCart } from './cart.js'
import { useWishlist } from './wishlist.js'
import '../styles/header.css'

const icons = [
  {
    label: '검색',
    shape: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
  },
  {
    label: '찜',
    shape: <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20Z" />,
  },
  {
    label: '장바구니',
    shape: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
]

// 카테고리 메뉴 하나. 상품 목록으로 가는 링크다.
function CategoryItem({ name, active, onSelect }) {
  // 같은 화면에서 다시 눌러도 맨 위부터 보이게 한다.
  function onClick() {
    window.scrollTo(0, 0)
    onSelect?.()
  }

  return (
    <Link to={productsPath(name)} onClick={onClick} aria-current={active ? 'page' : undefined}>
      {name}
    </Link>
  )
}

// 지금 화면에 해당하는 카테고리 메뉴 이름. 상품 목록이 아니면 없다.
function activeCategory({ pathname, search }) {
  if (pathname !== '/products') return null

  const params = new URLSearchParams(search)
  const tab = productTabs.find((t) => t.id === params.get('tab')) ?? productTabs[0]
  // '전체' tab 에서 1,000원 가격대를 고른 상태는 '1,000원 코너'다.
  if (tab.id === 'all' && params.get('price') === '1000') return '1,000원 코너'
  return tab.label
}

// footer 의 고객센터로 화면을 내린다. 주소는 바꾸지 않는다.
function goCustomerCenter() {
  const title = document.getElementById('customer-center')
  title.focus({ preventScroll: true })
  title.scrollIntoView()
}

// 유틸 메뉴 하나. 화면이 있으면 링크, '고객센터'는 footer 로 내려가는 버튼이다.
function UtilItem({ name, onSelect }) {
  const { pathname } = useLocation()
  const path = utilPaths[name]

  if (!path) {
    function onClick() {
      onSelect?.()
      // 휴대폰 메뉴가 닫힌 뒤에 내려간다.
      setTimeout(goCustomerCenter)
    }
    return (
      <button type="button" onClick={onClick}>
        {name}
      </button>
    )
  }

  return (
    <Link to={path} onClick={onSelect} aria-current={pathname === path ? 'page' : undefined}>
      {name}
    </Link>
  )
}

// 장바구니 숫자. 처음 열 때는 가만히 있고, 숫자가 바뀔 때마다 한 번 커졌다 작아진다.
function CartCount({ count }) {
  const [shown, setShown] = useState(count)
  const [bounces, setBounces] = useState(0) // 바뀐 횟수. key 로 써서 움직임을 처음부터 다시 시작한다.

  if (count !== shown) {
    setShown(count)
    setBounces(bounces + 1)
  }

  return (
    <span key={bounces} className={bounces > 0 ? 'header-count is-bouncing' : 'header-count'}>
      {count}
    </span>
  )
}

// 화면으로 이동하는 아이콘의 주소
const iconPaths = { 찜: '/mypage', 장바구니: '/cart' }

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const navigate = useNavigate()
  // 아이콘 옆 숫자: 찜은 상품 개수, 장바구니는 담은 수량의 합
  const counts = {
    찜: useWishlist().length,
    장바구니: useCart().reduce((sum, item) => sum + item.quantity, 0),
  }
  const currentCategory = activeCategory(useLocation())

  // 검색 아이콘: 상품 목록의 검색창으로 간다. 이미 그 화면이면 고른 tab 과 정렬을 둔 채 초점만 옮긴다.
  function goSearch() {
    window.scrollTo(0, 0)
    const input = document.getElementById('product-search')
    if (input) input.focus()
    else navigate('/products', { state: { focusSearch: true } })
  }

  // 스크롤을 내리면 header 아래에 그림자를 보여 준다.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 메뉴가 열려 있는 동안: 뒤 화면 스크롤을 막고, Esc 나 넓은 화면이 되면 닫는다.
  useEffect(() => {
    if (!menuOpen) return
    const menuButton = menuButtonRef.current
    const phone = window.matchMedia('(max-width: 767px)')
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false)
    const onResize = () => !phone.matches && setMenuOpen(false)

    document.body.style.overflow = 'hidden'
    closeButtonRef.current.focus()
    window.addEventListener('keydown', onKeyDown)
    phone.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      phone.removeEventListener('change', onResize)
      menuButton.focus()
    }
  }, [menuOpen])

  return (
    <>
    <header className={scrolled ? 'header is-scrolled' : 'header'}>
      <div className="header-inner">
        <nav className="header-util" aria-label="유틸 메뉴">
          <ul>
            {utilMenu.map((name) => (
              <li key={name}>
                <UtilItem name={name} onSelect={() => setMenuOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-main">
          <Link to="/" className="header-logo" onClick={() => window.scrollTo(0, 0)}>
            한칸살림
          </Link>

          <nav className="header-category" aria-label="카테고리 메뉴">
            <ul>
              {categoryMenu.map((name) => (
                <li key={name}>
                  <CategoryItem name={name} active={name === currentCategory} />
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header-icons">
            {icons.map(({ label, shape }) => {
              const count = counts[label] // 검색은 숫자가 없다
              return (
                <li key={label}>
                  <button
                    type="button"
                    aria-label={count === undefined ? label : `${label} ${count}개`}
                    title={label}
                    onClick={label === '검색' ? goSearch : () => navigate(iconPaths[label])}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {shape}
                    </svg>
                    {label === '장바구니' ? (
                      <CartCount count={count} />
                    ) : (
                      count !== undefined && <span className="header-count">{count}</span>
                    )}
                  </button>
                </li>
              )
            })}
            {/* 햄버거 버튼: 휴대폰 화면에서만 보인다. */}
            <li>
              <button
                ref={menuButtonRef}
                type="button"
                className="header-menu-button"
                aria-label="메뉴 열기"
                aria-expanded={menuOpen}
                aria-controls="drawer"
                onClick={() => setMenuOpen(true)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>

    <div className={menuOpen ? 'drawer is-open' : 'drawer'} id="drawer">
      {/* 어두운 바깥 부분을 누르면 닫힌다. */}
      <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />
      <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="전체 메뉴">
        <button
          ref={closeButtonRef}
          type="button"
          className="drawer-close"
          aria-label="메뉴 닫기"
          onClick={() => setMenuOpen(false)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <nav aria-label="카테고리 메뉴">
          <ul className="drawer-category">
            {categoryMenu.map((name) => (
              <li key={name}>
                <CategoryItem name={name} active={name === currentCategory} onSelect={() => setMenuOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="유틸 메뉴">
          <ul className="drawer-util">
            {utilMenu.map((name) => (
              <li key={name}>
                <UtilItem name={name} onSelect={() => setMenuOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
    </>
  )
}

export default Header
