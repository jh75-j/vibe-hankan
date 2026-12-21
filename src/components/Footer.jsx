import '../styles/footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div>
            <p className="footer-logo">한칸살림</p>
            <p>© 2026 한칸살림</p>
          </div>
          <div>
            <h2 className="footer-title">고객센터</h2>
            <p>010-0000-0000</p>
            <p>평일 10시 ~ 18시</p>
            <p>hello@example.com</p>
          </div>
          <div>
            <h2 className="footer-title">이용 안내</h2>
            <p>배송 안내</p>
            <p>교환·환불 안내</p>
          </div>
        </div>
        <div className="footer-bottom">
          {/* 관리자 화면이 아직 없어서 눌러도 이동하지 않는다. */}
          <button type="button" className="footer-admin">
            관리자
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
