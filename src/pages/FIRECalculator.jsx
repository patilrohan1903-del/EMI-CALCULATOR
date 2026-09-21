import { useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function FIRECalculator() {
  const [currentAge, setCurrentAge] = useState(28)
  const [retireAge, setRetireAge] = useState(45)
  const [currentSavings, setCurrentSavings] = useState(50000)
  const [monthlyInvest, setMonthlyInvest] = useState(3000)
  const [annualExpenses, setAnnualExpenses] = useState(60000)
  const [returnRate, setReturnRate] = useState(8)
  const [withdrawalRate, setWithdrawalRate] = useState(4)
  const [results, setResults] = useState(null)

  function calculate() {
    const fireNumber = (parseFloat(annualExpenses) * 100) / parseFloat(withdrawalRate)
    const r = parseFloat(returnRate) / 100 / 12
    const years = parseFloat(retireAge) - parseFloat(currentAge)
    const n = years * 12
    const P = parseFloat(currentSavings)
    const PMT = parseFloat(monthlyInvest)
    const fv = P * Math.pow(1 + r, n) + PMT * ((Math.pow(1 + r, n) - 1) / r)
    const gap = fireNumber - fv
    const onTrack = fv >= fireNumber

    // year by year
    const labels = [], values = [], fireLines = []
    let bal = P
    for (let y = 0; y <= years; y++) {
      labels.push(`Age ${parseInt(currentAge) + y}`)
      values.push(bal)
      fireLines.push(fireNumber)
      for (let m = 0; m < 12; m++) bal = bal * (1 + r) + PMT
    }

    setResults({ fireNumber, fv, gap, onTrack, years, labels, values, fireLines })
  }

  const faqs = [
    { q: 'What is FIRE?', a: 'FIRE stands for Financial Independence, Retire Early. The goal is to save and invest aggressively so your portfolio generates enough passive income to cover all expenses.' },
    { q: 'What is the 4% rule?', a: 'The 4% rule says you can safely withdraw 4% of your portfolio annually without running out of money for 30+ years. So your FIRE number = Annual Expenses × 25.' },
    { q: 'What are the types of FIRE?', a: 'Lean FIRE (minimal lifestyle, small portfolio), Fat FIRE (comfortable lifestyle, larger portfolio), Barista FIRE (semi-retire with part-time work), and Coast FIRE (stop contributing, let investments grow).' },
    { q: 'What return rate should I assume?', a: 'Most planners use 7–8% for a diversified stock portfolio (inflation-adjusted ~5–6%). Be conservative — lower assumptions give you a safety buffer.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>FIRE Calculator</h1>
        <p className="calc-subtitle">Calculate your Financial Independence number and how long to reach it</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Current Age</label>
              <input type="number" value={currentAge} onChange={e => setCurrentAge(e.target.value)} min="18" max="70" />
            </div>
            <div className="form-group">
              <label>Target Retirement Age</label>
              <input type="number" value={retireAge} onChange={e => setRetireAge(e.target.value)} min="20" max="80" />
            </div>
            <div className="form-group">
              <label>Current Savings / Portfolio ($)</label>
              <input type="number" value={currentSavings} onChange={e => setCurrentSavings(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Monthly Investment ($)</label>
              <input type="number" value={monthlyInvest} onChange={e => setMonthlyInvest(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Annual Expenses in Retirement ($)</label>
              <input type="number" value={annualExpenses} onChange={e => setAnnualExpenses(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Expected Annual Return (%)</label>
              <input type="number" value={returnRate} onChange={e => setReturnRate(e.target.value)} step="0.5" min="1" max="20" />
            </div>
            <div className="form-group">
              <label>Safe Withdrawal Rate (%)</label>
              <select value={withdrawalRate} onChange={e => setWithdrawalRate(e.target.value)}>
                <option value="3">3% (Very Conservative)</option>
                <option value="3.5">3.5% (Conservative)</option>
                <option value="4">4% (Standard)</option>
                <option value="4.5">4.5% (Moderate)</option>
                <option value="5">5% (Aggressive)</option>
              </select>
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate FIRE →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div style={{ textAlign: 'center', padding: '1rem 0 1.5rem', borderBottom: '1px solid var(--border-primary)', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your FIRE Number</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{formatCurrencyUSD(results.fireNumber)}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Annual expenses ÷ {withdrawalRate}% withdrawal rate</div>
            </div>
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Projected Portfolio at {retireAge}</div>
                <div className="result-value small">{formatCurrencyUSD(results.fv)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Gap to FIRE</div>
                <div className={`result-value small ${results.onTrack ? 'highlight' : 'danger'}`}>
                  {results.onTrack ? '✅ On Track!' : formatCurrencyUSD(results.gap)}
                </div>
              </div>
              <div className="result-card">
                <div className="result-label">Years to Retire</div>
                <div className="result-value">{results.years} yrs</div>
              </div>
              <div className="result-card">
                <div className="result-label">Status</div>
                <div className={`result-value small ${results.onTrack ? 'highlight' : 'danger'}`}>{results.onTrack ? 'FIRE Ready 🔥' : 'Need More'}</div>
              </div>
            </div>
            <div className="chart-wrap" style={{ marginTop: '1.5rem' }}>
              <h3>Portfolio Growth vs FIRE Number</h3>
              <div style={{ height: 280 }}>
                <Line data={{
                  labels: results.labels,
                  datasets: [
                    { label: 'Portfolio Value', data: results.values, borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
                    { label: 'FIRE Number', data: results.fireLines, borderColor: '#10b981', borderDash: [6, 3], pointRadius: 0 },
                  ]
                }} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: '#94a3b8', maxTicksLimit: 10 } }, y: { ticks: { color: '#94a3b8', callback: v => `$${(v / 1000).toFixed(0)}k` } } }, plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>What is FIRE and How to Achieve It?</h2>
          <p>FIRE (Financial Independence, Retire Early) is a movement built on living below your means, investing aggressively, and building a portfolio large enough that investment returns cover all living expenses indefinitely.</p>
          <h3>The 4% Rule Explained</h3>
          <p>Research (the "Trinity Study") shows a diversified portfolio survives 30+ years of withdrawals at 4% annually. Your FIRE number = <strong>Annual Expenses × 25</strong>.</p>
          <h3>Key FIRE Strategies</h3>
          <ul>
            <li><strong>Increase savings rate:</strong> Every 1% increase in savings rate dramatically accelerates your timeline.</li>
            <li><strong>Low-cost index funds:</strong> Minimize expense ratios — fees compound against you.</li>
            <li><strong>Tax-advantaged accounts:</strong> Max out 401(k), IRA, HSA before taxable investing.</li>
            <li><strong>Reduce big expenses:</strong> Housing and transport are the biggest levers.</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/fire-calculator" />
    </div>
  )
}
