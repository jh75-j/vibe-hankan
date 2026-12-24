import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { productsPath } from '../data/tabs.js'
import '../styles/category-shortcuts.css'

// 카테고리 이름별 아이콘 그림
const icons = {
  수납: (
    <>
      <path d="M4 9h16l-1.5 11h-13z" />
      <path d="M3 6h18v3H3zM10 13h4" />
    </>
  ),
  주방: (
    <>
      <path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
      <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3" />
    </>
  ),
  욕실: (
    <>
      <path d="M7 10h10v10H7z" />
      <path d="M10 10V6h4v4M12 6V3H8" />
    </>
  ),
  문구: (
    <>
      <path d="M4 20l1-5L16 4l4 4L9 19z" />
      <path d="M14 6l4 4" />
    </>
  ),
}

function CategoryShortcuts() {
  return (
    <section className="shortcuts" aria-labelledby="shortcuts-title">
      <h2 id="shortcuts-title" className="shortcuts-title">
        카테고리 바로가기
      </h2>
      <ul className="shortcuts-list">
        {categories.map((name) => (
          <li key={name}>
            <Link to={productsPath(name)} className="shortcuts-item">
              <span className="shortcuts-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icons[name]}
                </svg>
              </span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcuts
