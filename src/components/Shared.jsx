import { useState } from 'react'

export function FAQSection({ faqs }) {
  const [open, setOpen] = useState(null)
  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item">
          <div className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
            <span>{faq.q}</span>
            <span>{open === i ? '−' : '+'}</span>
          </div>
          {open === i && <div className="faq-answer">{faq.a}</div>}
        </div>
      ))}
    </section>
  )
}

export function TryNextCalculator({ currentPath }) {
  const all = [
    { to: '/emi-calculator', label: '🏦 EMI Calculator' },
    { to: '/sip-calculator', label: '📈 SIP Calculator' },
    { to: '/income-tax-calculator', label: '🇮🇳 Income Tax' },
    { to: '/gst-calculator', label: '🧾 GST Calculator' },
    { to: '/hra-calculator', label: '🏠 HRA Calculator' },
    { to: '/mortgage-calculator', label: '🏡 Mortgage' },
    { to: '/fire-calculator', label: '🔥 FIRE Calculator' },
    { to: '/credit-card-payoff-calculator', label: '💳 Credit Card Payoff' },
    { to: '/debt-avalanche-calculator', label: '🌊 Debt Avalanche' },
    { to: '/student-loan-calculator', label: '🎓 Student Loan' },
    { to: '/401k-calculator', label: '💼 401(k)' },
  ]
  const others = all.filter(a => a.to !== currentPath).slice(0, 6)
  return (
    <div className="try-next">
      <h3>Try Another Calculator</h3>
      <div className="try-next-grid">
        {others.map(o => (
          <a key={o.to} href={o.to} className="try-next-btn">{o.label}</a>
        ))}
      </div>
    </div>
  )
}

export function formatCurrency(val, currency = '₹') {
  if (isNaN(val)) return `${currency}0`
  return `${currency}${Number(val.toFixed(0)).toLocaleString('en-IN')}`
}

export function formatCurrencyUSD(val) {
  if (isNaN(val)) return '$0'
  return `$${Number(val.toFixed(0)).toLocaleString('en-US')}`
}
