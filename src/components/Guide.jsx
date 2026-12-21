import '../styles/guide.css'

const steps = [
  { title: '골라 담기', desc: '퇴근길에 휴대폰으로, 떨어진 것만 쏙 담아요.' },
  { title: '결제하기', desc: '담은 금액 한 번 보고 가볍게 결제해요.' },
  { title: '받아 보기', desc: '받은 살림으로 내 방 빈칸을 알뜰하게 채워요.' },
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
