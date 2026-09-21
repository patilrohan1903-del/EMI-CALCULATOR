import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

export default function StudentLoanCalculator() {
  const [balance, setBalance] = useState(35000)
  const [rate, setRate] = useState(6.5)
  const [years, setYears] = useState(10)
  const [results, setResults] = useState(null)

  function calculate() {
    const P = parseFloat(balance)
    const R = parseFloat(rate) / 100 / 12
    const N = parseFloat(years) * 12
    if (!P || !R || !N) return
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalPayment = emi * N
    const totalInterest = totalPayment - P

    // IBR: Income-Based Repayment estimate (10% of discretionary income)
    const ibrMonthly = (P * 0.10) / 12  // rough estimate

    setResults({ emi, totalPayment, totalInterest, ibrMonthly, N })
  }

  const faqs = [
    { q: 'What is the average student loan interest rate?', a: 'Federal student loan rates for 2024-25: Undergrad Direct Loans at 6.53%, Grad Direct at 8.08%, Grad PLUS at 9.08%. Private loan rates vary widely based on credit score.' },
    { q: 'What is income-based repayment (IBR)?', a: 'IBR caps your monthly payment at 10–15% of your discretionary income. Remaining balance is forgiven after 20–25 years. Useful if your income is low relative to your loan balance.' },
    { q: 'Should I refinance my student loans?', a: 'Refinancing federal loans to private loses federal protections (IBR, deferment, forgiveness). Only refinance federal loans if you are certain you won\'t need these protections.' },
    { q: 'What is Public Service Loan Forgiveness (PSLF)?', a: 'PSLF forgives remaining federal loan balance after 120 qualifying payments (10 years) while working full-time for a qualifying government or non-profit employer.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>Student Loan Calculator</h1>
        <p className="calc-subtitle">Calculate monthly payments and total interest on your student loans</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Loan Balance ($)</label>
              <input type="number" value={balance} onChange={e => setBalance(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Annual Interest Rate (%)</label>
              <input type="number" value={rate} onChange={e => setRate(e.target.value)} step="0.1" min="0" />
            </div>
            <div className="form-group">
              <label>Repayment Period (Years)</label>
              <select value={years} onChange={e => setYears(e.target.value)}>
                <option value="5">5 Years</option>
                <option value="10">10 Years (Standard)</option>
                <option value="15">15 Years</option>
                <option value="20">20 Years</option>
                <option value="25">25 Years</option>
              </select>
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Monthly Payment</div>
                <div className="result-value highlight">{formatCurrencyUSD(results.emi)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Interest</div>
                <div className="result-value danger">{formatCurrencyUSD(results.totalInterest)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Paid</div>
                <div className="result-value small">{formatCurrencyUSD(results.totalPayment)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Payoff Timeline</div>
                <div className="result-value small">{years} years ({results.N} payments)</div>
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', background: 'rgba(99,102,241,0.07)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '1rem', fontSize: '0.9rem' }}>
              <strong>💡 Pay Extra to Save Big:</strong>
              <div style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>Adding just <span style={{ color: '#10b981', fontWeight: 600 }}>{formatCurrencyUSD(results.emi * 0.2)}/month</span> extra (~20% more) could cut your payoff time by about 2–3 years and save thousands in interest.</div>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>Federal vs Private Student Loans</h2>
          <p>Federal student loans offer income-driven repayment plans, deferment, forbearance, and potential forgiveness. Private loans may offer lower rates for those with excellent credit but lack these protections.</p>
          <h3>Repayment Plan Options (Federal)</h3>
          <ul>
            <li><strong>Standard (10 years):</strong> Fixed payment, pays off fastest, most interest savings</li>
            <li><strong>Extended (25 years):</strong> Lower payment, much more interest paid</li>
            <li><strong>IBR / SAVE:</strong> Payment based on income, forgiveness after 20–25 years</li>
            <li><strong>PSLF:</strong> Forgiveness after 10 years for government/non-profit workers</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/student-loan-calculator" />
    </div>
  )
}
