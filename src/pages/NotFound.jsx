import { Link } from 'react-router-dom'
import '../styles/page.css'

function NotFound() {
  return (
    <main className="page">
      <h1 className="page-title">페이지를 찾을 수 없습니다</h1>
      <Link to="/" className="page-link">
        메인으로 가기
      </Link>
    </main>
  )
}

export default NotFound
