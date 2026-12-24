import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// 화면(경로)이 바뀌면 맨 위부터 보여 준다. 같은 화면에서 tab 만 바꿀 때는 그대로 둔다.
function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
