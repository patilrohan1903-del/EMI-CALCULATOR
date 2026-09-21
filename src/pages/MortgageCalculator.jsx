import { useState } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

export default function MortgageCalculator() {
  const [home, setHome] = useState(400000)
  const [down, setDown] = useState(80000)
  const [rate, setRate] = useState(7)
  const [years, setYears] = useState(30)
  const [results, setResults] = useState(null)

  function calculate() {
    const P = parseFloat(home) - parseFloat(down)
    const R = parseFloat(rate) / 12 / 100
    const N = parseFloat(years) * 12
    if (P <= 0 || !R || !N) return
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    const totalPayment = emi * N
    const totalInterest = totalPayment - P
    const schedule = []
    let balance = P
    for (let y = 1; y <= parseInt(years); y++) {
      let principalPaid = 0, interestPaid = 0
      for (let m = 0; m < 12 && balance > 0; m++) {
        const intM = balance * R
        const prinM = Math.min(emi - intM, balance)
        interestPaid += intM; principalPaid += prinM; balance -= prinM
      }
      schedule.push({ year: y, principalPaid, interestPaid, balance: Math.max(balance, 0) })
    }
    setResults({ P, emi, totalInterest, totalPayment, schedule })
  }

  const faqs = [
    { q: 'What is included in a mortgage payment?', a: 'The standard payment covers principal and interest (P&I). You may also pay property taxes and homeowner\'s insurance through an escrow account.' },
    { q: 'Should I choose 15 or 30 years?', a: 'A 15-year mortgage has higher monthly payments but you pay about half the interest overall. A 30-year is more affordable monthly. If you can handle the 15-year payment, it\'s usually the better financial deal.' },
    { q: 'What is a down payment?', a: 'The down payment is the upfront amount you pay. A 20% down payment avoids Private Mortgage Insurance (PMI), which adds to your monthly cost.' },
    { q: 'What is amortization?', a: 'Amortization is the process of paying off a loan through regular payments. Early payments are mostly interest; later payments are mostly principal.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>Mortgage Calculator</h1>
        <p className="calc-subtitle">Calculate your monthly payment, total interest, and full amortization schedule</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Home Price ($)</label>
              <input type="number" value={home} onChange={e => setHome(e.target.value)} min="10000" />
            </div>
            <div className="form-group">
              <label>Down Payment ($)</label>
              <input type="number" value={down} onChange={e => setDown(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Annual Interest Rate (%)</label>
              <input type="number" value={rate} onChange={e => setRate(e.target.value)} step="0.1" min="0.1" />
            </div>
            <div className="form-group">
              <label>Loan Term (Years)</label>
              <select value={years} onChange={e => setYears(e.target.value)}>
                <option value="10">10 Years</option>
                <option value="15">15 Years</option>
                <option value="20">20 Years</option>
                <option value="25">25 Years</option>
                <option value="30">30 Years</option>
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
                <div className="result-label">Loan Amount</div>
                <div className="result-value small">{formatCurrencyUSD(results.P)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Interest</div>
                <div className="result-value danger">{formatCurrencyUSD(results.totalInterest)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Payment</div>
                <div className="result-value small">{formatCurrencyUSD(results.totalPayment)}</div>
              </div>
            </div>
            <div className="chart-grid">
              <div className="chart-wrap">
                <h3>Principal vs Interest</h3>
                <div style={{ maxWidth: 260, margin: '0 auto' }}>
                  <Doughnut data={{ labels: ['Principal', 'Total Interest'], datasets: [{ data: [results.P, results.totalInterest], backgroundColor: ['#6366f1', '#ef4444'], borderWidth: 0 }] }} options={{ plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="chart-wrap">
                <h3>Yearly Breakdown</h3>
                <div style={{ height: 240 }}>
                  <Bar data={{ labels: results.schedule.map(s => `Y${s.year}`), datasets: [{ label: 'Principal', data: results.schedule.map(s => s.principalPaid), backgroundColor: '#6366f1', stack: 'a' }, { label: 'Interest', data: results.schedule.map(s => s.interestPaid), backgroundColor: '#ef4444', stack: 'a' }] }} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true, ticks: { color: '#94a3b8' } }, y: { stacked: true, ticks: { color: '#94a3b8', callback: v => `$${(v / 1000).toFixed(0)}k` } } }, plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
            </div>
            <div className="table-wrap">
              <h3 style={{ margin: '1.5rem 0 1rem' }}>Amortization Schedule</h3>
              <table className="data-table">
                <thead><tr><th>Year</th><th>Principal Paid</th><th>Interest Paid</th><th>Balance</th></tr></thead>
                <tbody>{results.schedule.map(r => (<tr key={r.year}><td>Year {r.year}</td><td>{formatCurrencyUSD(r.principalPaid)}</td><td style={{ color: '#ef4444' }}>{formatCurrencyUSD(r.interestPaid)}</td><td>{formatCurrencyUSD(r.balance)}</td></tr>))}</tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <section className="seo-section">
        <div className="container">
          <h2>Mortgage Basics Every Buyer Should Know</h2>
          <p>A mortgage is a loan secured against real estate. Early payments are mostly interest; later payments are mostly principal — this is amortization.</p>
          <h3>Fixed vs Adjustable Rate</h3>
          <ul>
            <li><strong>Fixed-rate:</strong> Rate stays constant. Predictable payments. Best when rates are low.</li>
            <li><strong>ARM:</strong> Rate adjusts periodically. Can start lower but adds risk.</li>
          </ul>
          <h3>Ways to Pay Off Faster</h3>
          <ul>
            <li>One extra payment per year — cuts ~4 years off a 30-year mortgage</li>
            <li>Bi-weekly payments instead of monthly</li>
            <li>Refinance when rates drop (check break-even point)</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/mortgage-calculator" />
    </div>
  )
}
