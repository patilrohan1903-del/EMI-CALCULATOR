import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState(5000)
  const [apr, setApr] = useState(22)
  const [payment, setPayment] = useState(200)
  const [results, setResults] = useState(null)

  function calculate() {
    const B = parseFloat(balance)
    const r = parseFloat(apr) / 100 / 12
    const P = parseFloat(payment)
    if (!B || !r || P <= B * r) {
      setResults({ error: 'Monthly payment must be greater than the monthly interest charge to pay off the card.' })
      return
    }
    const months = Math.ceil(-Math.log(1 - (B * r) / P) / Math.log(1 + r))
    const totalPaid = P * months
    const totalInterest = totalPaid - B
    const minPayment = +(B * 0.02).toFixed(2)

    // Min payment scenario
    let minMonths = 0, minTotal = 0, bal2 = B
    while (bal2 > 0 && minMonths < 600) {
      const intCharge = bal2 * r
      const minPay = Math.max(25, bal2 * 0.02)
      bal2 = bal2 + intCharge - minPay
      minTotal += minPay
      minMonths++
      if (bal2 < 0) { minTotal += bal2; bal2 = 0 }
    }

    setResults({ months, totalPaid, totalInterest, minMonths, minInterest: minTotal - B, savedInterest: (minTotal - B) - totalInterest, savedMonths: minMonths - months })
  }

  const faqs = [
    { q: 'Why does it take so long to pay off a credit card?', a: 'High APRs (18–29%) mean a large chunk of your payment goes to interest, not principal. Minimum payments are designed to keep you in debt longer.' },
    { q: 'What is APR?', a: 'APR (Annual Percentage Rate) is the yearly interest rate on your balance. Divided by 12 gives your monthly rate. A 24% APR = 2% per month on outstanding balance.' },
    { q: 'Should I pay more than the minimum?', a: 'Absolutely. Paying even $50 extra per month can cut years off your payoff timeline and save hundreds or thousands in interest.' },
    { q: 'What is the avalanche method?', a: 'Pay minimums on all cards, then throw all extra money at the highest APR card first. This minimizes total interest paid.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>Credit Card Payoff Calculator</h1>
        <p className="calc-subtitle">See how long to pay off your credit card and how much interest you'll pay</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Current Balance ($)</label>
              <input type="number" value={balance} onChange={e => setBalance(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Annual APR (%)</label>
              <input type="number" value={apr} onChange={e => setApr(e.target.value)} step="0.1" min="0" />
            </div>
            <div className="form-group">
              <label>Monthly Payment ($)</label>
              <input type="number" value={payment} onChange={e => setPayment(e.target.value)} min="0" />
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate →</button>
        </div>

        {results && (
          <div className="calc-card">
            {results.error ? (
              <p style={{ color: '#ef4444', fontWeight: 600 }}>⚠️ {results.error}</p>
            ) : (
              <>
                <div className="results-grid">
                  <div className="result-card">
                    <div className="result-label">Months to Pay Off</div>
                    <div className="result-value highlight">{results.months} months</div>
                  </div>
                  <div className="result-card">
                    <div className="result-label">Total Interest Paid</div>
                    <div className="result-value danger">{formatCurrencyUSD(results.totalInterest)}</div>
                  </div>
                  <div className="result-card">
                    <div className="result-label">Total Paid</div>
                    <div className="result-value small">{formatCurrencyUSD(results.totalPaid)}</div>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#ef4444' }}>⚠️ If You Only Pay Minimums (~2%/month):</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: '0.75rem' }}>
                    <div><div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Time to Pay Off</div><div style={{ fontWeight: 700 }}>{Math.floor(results.minMonths / 12)} yrs {results.minMonths % 12} mo</div></div>
                    <div><div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Total Interest</div><div style={{ fontWeight: 700, color: '#ef4444' }}>{formatCurrencyUSD(results.minInterest)}</div></div>
                    <div><div style={{ fontSize: '0.78rem', color: '#10b981' }}>You Save</div><div style={{ fontWeight: 700, color: '#10b981' }}>{formatCurrencyUSD(results.savedInterest)} & {results.savedMonths} months</div></div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>How to Pay Off Credit Card Debt Faster</h2>
          <p>Credit card debt is one of the most expensive forms of debt, with APRs often between 18–29%. The key is to <strong>always pay more than the minimum</strong>.</p>
          <h3>Debt Payoff Strategies</h3>
          <ul>
            <li><strong>Avalanche Method:</strong> Pay off highest APR first — saves the most interest.</li>
            <li><strong>Snowball Method:</strong> Pay off smallest balance first — gives psychological wins.</li>
            <li><strong>Balance Transfer:</strong> Move debt to a 0% intro APR card and pay aggressively during the promo period.</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/credit-card-payoff-calculator" />
    </div>
  )
}
