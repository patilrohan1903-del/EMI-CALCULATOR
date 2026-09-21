import { Link } from 'react-router-dom'

const tools = [
  { to: '/emi-calculator', icon: '🏦', title: 'EMI Calculator', desc: 'Calculate monthly EMI for home, car, or personal loans', badge: 'India', badgeClass: 'badge-india' },
  { to: '/sip-calculator', icon: '📈', title: 'SIP Calculator', desc: 'Plan your mutual fund SIP and see wealth grow over time', badge: 'India', badgeClass: 'badge-india' },
  { to: '/income-tax-calculator', icon: '🇮🇳', title: 'Income Tax Calculator', desc: 'Calculate your India income tax under old & new regime', badge: 'India', badgeClass: 'badge-india' },
  { to: '/gst-calculator', icon: '🧾', title: 'GST Calculator', desc: 'Add or remove GST from any amount instantly', badge: 'India', badgeClass: 'badge-india' },
  { to: '/hra-calculator', icon: '🏠', title: 'HRA Calculator', desc: 'Find your HRA tax exemption for metro & non-metro cities', badge: 'India', badgeClass: 'badge-india' },
  { to: '/mortgage-calculator', icon: '🏡', title: 'Mortgage Calculator', desc: 'Monthly mortgage payment with amortization schedule', badge: 'Global', badgeClass: 'badge-global' },
  { to: '/fire-calculator', icon: '🔥', title: 'FIRE Calculator', desc: 'Calculate your Financial Independence number and timeline', badge: 'Global', badgeClass: 'badge-global' },
  { to: '/credit-card-payoff-calculator', icon: '💳', title: 'Credit Card Payoff', desc: 'How long to pay off your credit card and total interest', badge: 'Global', badgeClass: 'badge-global' },
  { to: '/debt-avalanche-calculator', icon: '🌊', title: 'Debt Avalanche', desc: 'Pay off multiple debts fastest with avalanche strategy', badge: 'Global', badgeClass: 'badge-global' },
  { to: '/student-loan-calculator', icon: '🎓', title: 'Student Loan Calculator', desc: 'Plan repayment and see total interest on student loans', badge: 'USA', badgeClass: 'badge-usa' },
  { to: '/401k-calculator', icon: '💼', title: '401(k) Calculator', desc: 'Project your 401(k) retirement savings with employer match', badge: 'USA', badgeClass: 'badge-usa' },
  { to: '/how-to-pay-off-debt', icon: '🧹', title: 'Debt Payoff Guide', desc: 'Avalanche vs snowball — choose your debt payoff strategy', badge: 'USA', badgeClass: 'badge-usa' },
]

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Free <span>Financial Calculators</span> Online</h1>
          <p>EMI, SIP, Income Tax, GST, Mortgage, FIRE, and more. All calculations happen instantly in your browser — no signup, no ads tracking you.</p>
        </div>
      </section>

      <div className="section-title">All Calculators</div>
      <div className="section-sub">12 free tools for everyday financial decisions</div>

      <div className="tools-grid">
        {tools.map(t => (
          <Link key={t.to} to={t.to} className="tool-card">
            <div className="tool-card-icon">{t.icon}</div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <span className={`tool-card-badge ${t.badgeClass}`}>{t.badge}</span>
          </Link>
        ))}
      </div>

      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-primary)', marginTop: '3rem', padding: '3rem 1.25rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: '2rem' }}>
          {[
            { icon: '⚡', title: 'Instant Results', desc: 'No server needed. All math runs in your browser in milliseconds.' },
            { icon: '🔒', title: 'Private', desc: 'Your income and loan details never leave your device.' },
            { icon: '📱', title: 'Mobile Friendly', desc: 'Works on phone, tablet, and desktop without installing anything.' },
            { icon: '🆓', title: '100% Free', desc: 'All calculators are free to use. No account required.' },
          ].map(f => (
            <div key={f.title}>
              <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{f.icon}</div>
              <h3 style={{ marginBottom: '0.35rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
