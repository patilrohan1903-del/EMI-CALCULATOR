import { useState } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js'
import { Doughnut, Line } from 'react-chartjs-2'
import { FAQSection, TryNextCalculator, formatCurrency } from '../components/Shared'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement)

export default function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)
  const [results, setResults] = useState(null)

  function calculate() {
    const P = parseFloat(monthly)
    const r = parseFloat(rate) / 100 / 12
    const n = parseFloat(years) * 12
    const fv = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
    const invested = P * n
    const gains = fv - invested

    const yearLabels = [], investedArr = [], valueArr = []
    for (let y = 1; y <= years; y++) {
      const months = y * 12
      const v = P * ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
      yearLabels.push(`Year ${y}`)
      investedArr.push(P * months)
      valueArr.push(v)
    }
    setResults({ fv, invested, gains, yearLabels, investedArr, valueArr })
  }

  const faqs = [
    { q: 'What is SIP?', a: 'SIP (Systematic Investment Plan) lets you invest a fixed amount in mutual funds every month, averaging your purchase cost over time.' },
    { q: 'What returns should I expect from SIP?', a: 'Equity mutual funds have historically delivered 10–14% annually over long periods. Debt funds give 6–8%. Past returns are not guaranteed.' },
    { q: 'Is SIP better than lump sum?', a: 'SIP reduces timing risk through rupee-cost averaging. Lump sum can outperform in steadily rising markets. Most retail investors benefit more from SIP.' },
    { q: 'Can I stop a SIP anytime?', a: 'Yes, SIPs can be paused or stopped at any time without penalty. The invested units remain in your account.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>SIP Calculator</h1>
        <p className="calc-subtitle">See how your monthly SIP investment grows into wealth over time</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Monthly Investment (₹)</label>
              <input type="number" value={monthly} onChange={e => setMonthly(e.target.value)} min="100" />
            </div>
            <div className="form-group">
              <label>Expected Annual Return (%)</label>
              <input type="number" value={rate} onChange={e => setRate(e.target.value)} min="1" max="40" step="0.5" />
            </div>
            <div className="form-group">
              <label>Investment Period (Years)</label>
              <input type="number" value={years} onChange={e => setYears(e.target.value)} min="1" max="40" />
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate Returns →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Total Value</div>
                <div className="result-value highlight">{formatCurrency(results.fv)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Amount Invested</div>
                <div className="result-value small">{formatCurrency(results.invested)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Estimated Gains</div>
                <div className="result-value highlight">{formatCurrency(results.gains)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Return Multiple</div>
                <div className="result-value">{(results.fv / results.invested).toFixed(2)}x</div>
              </div>
            </div>

            <div className="chart-grid">
              <div className="chart-wrap">
                <h3>Invested vs Gains</h3>
                <div style={{ maxWidth: 260, margin: '0 auto' }}>
                  <Doughnut data={{
                    labels: ['Invested', 'Gains'],
                    datasets: [{ data: [results.invested, results.gains], backgroundColor: ['#6366f1', '#10b981'], borderWidth: 0 }]
                  }} options={{ plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
              <div className="chart-wrap">
                <h3>Growth Over Time</h3>
                <div style={{ height: 240 }}>
                  <Line data={{
                    labels: results.yearLabels,
                    datasets: [
                      { label: 'Invested', data: results.investedArr, borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
                      { label: 'Total Value', data: results.valueArr, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.4 },
                    ]
                  }} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8', callback: v => `₹${(v/100000).toFixed(0)}L` } } }, plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>How SIP Works & Why It's Powerful</h2>
          <p>SIP leverages the power of <strong>compounding</strong> and <strong>rupee-cost averaging</strong>. By investing a fixed amount monthly, you buy more units when markets are low and fewer when high — smoothing out volatility over time.</p>
          <h3>The Power of Starting Early</h3>
          <p>A person investing ₹5,000/month from age 25 will accumulate significantly more than someone investing ₹10,000/month from age 35, even though the second person invests more total money. Time in the market beats timing the market.</p>
          <h3>Choosing the Right Fund</h3>
          <ul>
            <li><strong>Large Cap Funds:</strong> Lower risk, ~10–12% historical returns</li>
            <li><strong>Mid/Small Cap Funds:</strong> Higher risk, ~12–16% historical returns</li>
            <li><strong>Index Funds:</strong> Low cost, tracks Nifty 50 or Sensex</li>
            <li><strong>ELSS Funds:</strong> Tax saving under Section 80C, 3-year lock-in</li>
          </ul>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/sip-calculator" />
    </div>
  )
}
