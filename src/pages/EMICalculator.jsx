import { useState } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import { FAQSection, TryNextCalculator, formatCurrency } from '../components/Shared'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

export default function EMICalculator() {
  const [principal, setPrincipal] = useState(1000000)
  const [rate, setRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)
  const [results, setResults] = useState(null)

  function calculate() {
    const P = parseFloat(principal)
    const R = parseFloat(rate) / 12 / 100
    const N = parseFloat(tenure) * 12
    if (!P || !R || !N) return
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalPayment = emi * N
    const totalInterest = totalPayment - P

    // Annual schedule
    let balance = P
    const schedule = []
    for (let year = 1; year <= tenure; year++) {
      let principalPaid = 0, interestPaid = 0
      for (let m = 0; m < 12 && balance > 0; m++) {
        const intMonth = balance * R
        const prinMonth = Math.min(emi - intMonth, balance)
        interestPaid += intMonth
        principalPaid += prinMonth
        balance -= prinMonth
      }
      schedule.push({ year, principalPaid, interestPaid, remainingBalance: Math.max(balance, 0) })
    }
    setResults({ emi, totalInterest, totalPayment, schedule })
  }

  const faqs = [
    { q: 'What is EMI?', a: 'EMI (Equated Monthly Installment) is the fixed amount you pay every month to repay a loan. It covers both principal and interest.' },
    { q: 'How is EMI calculated?', a: 'EMI = [P × R × (1+R)^N] / [(1+R)^N - 1], where P is the loan amount, R is the monthly interest rate, and N is the number of months.' },
    { q: 'Does a longer loan tenure reduce EMI?', a: 'Yes, but you end up paying far more interest overall. A shorter tenure means higher EMI but much lower total interest cost.' },
    { q: 'Can I reduce my EMI?', a: 'Yes — by making prepayments toward the principal, you can reduce either the EMI or the remaining tenure.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>EMI Calculator</h1>
        <p className="calc-subtitle">Calculate your Equated Monthly Installment for home, car, or personal loans</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Loan Amount (₹)</label>
              <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} min="10000" max="100000000" />
            </div>
            <div className="form-group">
              <label>Annual Interest Rate (%)</label>
              <input type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="36" step="0.1" />
            </div>
            <div className="form-group">
              <label>Loan Tenure (Years)</label>
              <input type="number" value={tenure} onChange={e => setTenure(e.target.value)} min="1" max="30" />
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate EMI →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Monthly EMI</div>
                <div className="result-value highlight">{formatCurrency(results.emi)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Interest</div>
                <div className="result-value danger">{formatCurrency(results.totalInterest)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Payment</div>
                <div className="result-value small">{formatCurrency(results.totalPayment)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Principal</div>
                <div className="result-value small">{formatCurrency(parseFloat(principal))}</div>
              </div>
            </div>

            <div className="chart-grid">
              <div className="chart-wrap">
                <h3>Payment Breakdown</h3>
                <div style={{ maxWidth: 260, margin: '0 auto' }}>
                  <Doughnut data={{
                    labels: ['Principal', 'Total Interest'],
                    datasets: [{ data: [parseFloat(principal), results.totalInterest], backgroundColor: ['#6366f1', '#ef4444'], borderWidth: 0 }]
                  }} options={{ plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="chart-wrap">
                <h3>Yearly Amortization</h3>
                <div style={{ height: 240 }}>
                  <Bar data={{
                    labels: results.schedule.map(s => `Y${s.year}`),
                    datasets: [
                      { label: 'Principal', data: results.schedule.map(s => s.principalPaid), backgroundColor: '#6366f1', stack: 'a' },
                      { label: 'Interest', data: results.schedule.map(s => s.interestPaid), backgroundColor: '#ef4444', stack: 'a' },
                    ]
                  }} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true, ticks: { color: '#94a3b8' } }, y: { stacked: true, ticks: { color: '#94a3b8', callback: v => `₹${(v/100000).toFixed(0)}L` } } }, plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
            </div>

            <div className="table-wrap">
              <h3 style={{ marginBottom: '1rem' }}>Annual Amortization Schedule</h3>
              <table className="data-table">
                <thead><tr><th>Year</th><th>Principal Paid</th><th>Interest Paid</th><th>Balance</th></tr></thead>
                <tbody>
                  {results.schedule.map(r => (
                    <tr key={r.year}>
                      <td>Year {r.year}</td>
                      <td>{formatCurrency(r.principalPaid)}</td>
                      <td style={{ color: '#ef4444' }}>{formatCurrency(r.interestPaid)}</td>
                      <td>{formatCurrency(r.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>Everything About EMI Calculations</h2>
          <p>An <strong>Equated Monthly Installment (EMI)</strong> is the fixed payment you make to a lender every month. EMIs cover both principal and interest and are designed so your loan is fully paid off by the end of the tenure.</p>
          <h3>The EMI Formula</h3>
          <p style={{ textAlign: 'center', fontStyle: 'italic' }}>EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]</p>
          <p>Where P = Principal, R = Monthly interest rate (Annual Rate ÷ 12 ÷ 100), N = Tenure in months.</p>
          <h3>Tips to Reduce Loan Burden</h3>
          <ul>
            <li><strong>Prepayments:</strong> Even small prepayments toward principal can save lakhs in interest.</li>
            <li><strong>Shorter tenure:</strong> Higher EMI but dramatically less total interest.</li>
            <li><strong>Balance transfer:</strong> Move to a lower interest rate lender if rates drop.</li>
          </ul>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/emi-calculator" />
    </div>
  )
}
