import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { utilMenu, categoryMenu } from '../data/menu.js'
import { productsPath } from '../data/tabs.js'
import { useWishlist } from './wishlist.js'
import '../styles/header.css'

// count 가 있는 아이콘(찜, 장바구니)은 옆에 작은 숫자를 보여 준다.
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
    count: 0,
    shape: <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20Z" />,
  },
  {
    label: '장바구니',
    count: 0,
    shape: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
]

// 카테고리 메뉴 하나. 상품 목록으로 가는 링크다.
function CategoryItem({ name, onSelect }) {
  // 같은 화면에서 다시 눌러도 맨 위부터 보이게 한다.
  function onClick() {
    window.scrollTo(0, 0)
    onSelect?.()
  }

  return (
    <Link to={productsPath(name)} onClick={onClick}>
      {name}
    </Link>
  )
}

// 유틸 메뉴와 찜·장바구니 아이콘은 아직 화면이 없어서 눌러도 이동하지 않는 버튼으로 둔다.
function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const navigate = useNavigate()
  const wishCount = useWishlist().length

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
                <button type="button">{name}</button>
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
                  <CategoryItem name={name} />
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header-icons">
            {icons.map(({ label, count: fixedCount, shape }) => {
              // 찜 숫자는 고정값 대신 실제로 찜한 개수를 쓴다.
              const count = label === '찜' ? wishCount : fixedCount
              return (
                <li key={label}>
                  <button
                    type="button"
                    aria-label={count === undefined ? label : `${label} ${count}개`}
                    title={label}
                    onClick={label === '검색' ? goSearch : undefined}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {shape}
                    </svg>
                    {count !== undefined && <span className="header-count">{count}</span>}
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
                <CategoryItem name={name} onSelect={() => setMenuOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="유틸 메뉴">
          <ul className="drawer-util">
            {utilMenu.map((name) => (
              <li key={name}>
                <button type="button">{name}</button>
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
