import { useState } from 'react'
import '../styles/top-banner.css'

// 닫았는지 기억하는 sessionStorage 이름. 탭을 닫으면 지워진다.
const storageKey = 'topBannerClosed'

// GNB 위의 띠배너. sticky 가 아니라서 스크롤하면 위로 올라간다.
function TopBanner() {
  const [closed, setClosed] = useState(() => sessionStorage.getItem(storageKey) === 'true')

  if (closed) return null

  function close() {
    sessionStorage.setItem(storageKey, 'true')
    setClosed(true)
  }

  return (
    <aside className="top-banner" aria-label="안내">
      <p>첫 주문 배송비 무료</p>
      <button type="button" aria-label="띠배너 닫기" onClick={close}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </aside>
  )
}

export default TopBanner
