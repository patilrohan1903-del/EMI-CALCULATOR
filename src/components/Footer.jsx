import { Link } from 'react-router-dom'

const pdfTools = [
  { to: '/emi-calculator', label: 'EMI Calculator' },
  { to: '/sip-calculator', label: 'SIP Calculator' },
  { to: '/income-tax-calculator', label: 'Income Tax Calculator' },
  { to: '/gst-calculator', label: 'GST Calculator' },
  { to: '/hra-calculator', label: 'HRA Calculator' },
  { to: '/mortgage-calculator', label: 'Mortgage Calculator' },
]
const moreTools = [
  { to: '/fire-calculator', label: 'FIRE Calculator' },
  { to: '/credit-card-payoff-calculator', label: 'Credit Card Payoff' },
  { to: '/debt-avalanche-calculator', label: 'Debt Avalanche' },
  { to: '/student-loan-calculator', label: 'Student Loan' },
  { to: '/401k-calculator', label: '401(k) Calculator' },
  { to: '/how-to-pay-off-debt', label: 'Pay Off Debt Guide' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>FinCalc</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
            Free financial calculators. All calculations happen in your browser — no signup needed.
          </p>
        </div>
        <div className="footer-col">
          <h4>Popular Tools</h4>
          {pdfTools.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </div>
        <div className="footer-col">
          <h4>More Tools</h4>
          {moreTools.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} FinCalc. For informational purposes only — consult a financial advisor for personal advice.
      </div>
    </footer>
  )
}
