import '../styles/guide.css'

// docs/brief.md 방문자 카드의 '지금 겪는 불편'과 '이러면 나간다'에 답하는 내용
const steps = [
  { title: '필요한 것만 찾기', desc: '종류와 가격대로 나누어, 많은 상품을 다 보지 않아도 됩니다.' },
  { title: '가격 보고 담기', desc: '상품을 누르지 않아도 가격이 바로 보입니다.' },
  { title: '배송비 걱정 없이 받기', desc: '첫 주문은 배송비가 무료입니다.' },
]

function Guide() {
  return (
    <section className="guide" aria-labelledby="guide-title">
      <h2 id="guide-title" className="guide-title">
        이용 안내
      </h2>
      <ol className="guide-list">
        {steps.map((step, index) => (
          <li key={step.title} className="guide-step">
            <span className="guide-number" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="guide-step-title">{step.title}</h3>
            <p className="guide-step-desc">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Guide
