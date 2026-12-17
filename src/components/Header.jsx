import { utilMenu, categoryMenu } from '../data/menu.js'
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

// 아직 화면이 없어서 메뉴와 아이콘은 눌러도 이동하지 않는 버튼으로 둔다.
function Header() {
  return (
    <header className="header">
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
          <span className="header-logo">한칸살림</span>

          <nav className="header-category" aria-label="카테고리 메뉴">
            <ul>
              {categoryMenu.map((name) => (
                <li key={name}>
                  <button type="button">{name}</button>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header-icons">
            {icons.map(({ label, count, shape }) => (
              <li key={label}>
                <button
                  type="button"
                  aria-label={count === undefined ? label : `${label} ${count}개`}
                  title={label}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {shape}
                  </svg>
                  {count !== undefined && <span className="header-count">{count}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Header
