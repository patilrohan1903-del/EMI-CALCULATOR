import { useState } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function FourOhOneKCalculator() {
  const [salary, setSalary] = useState(75000)
  const [contribution, setContribution] = useState(10)
  const [employerMatch, setEmployerMatch] = useState(4)
  const [matchPct, setMatchPct] = useState(100)
  const [currentBalance, setCurrentBalance] = useState(10000)
  const [returnRate, setReturnRate] = useState(7)
  const [years, setYears] = useState(30)
  const [results, setResults] = useState(null)

  function calculate() {
    const annualSalary = parseFloat(salary)
    const empContribRate = parseFloat(contribution) / 100
    const empMatchRate = parseFloat(employerMatch) / 100
    const matchPercent = parseFloat(matchPct) / 100
    const r = parseFloat(returnRate) / 100 / 12
    const n = parseFloat(years) * 12
    const P = parseFloat(currentBalance)

    const monthlyEmp = (annualSalary * empContribRate) / 12
    const monthlyMatch = Math.min(empContribRate, empMatchRate) * matchPercent * annualSalary / 12
    const totalMonthly = monthlyEmp + monthlyMatch

    const fv = P * Math.pow(1 + r, n) + totalMonthly * ((Math.pow(1 + r, n) - 1) / r)
    const totalContributed = (monthlyEmp + monthlyMatch) * n + P
    const gains = fv - totalContributed

    const labels = [], values = [], contribLine = []
    let bal = P, contrib = P
    for (let y = 0; y <= parseInt(years); y++) {
      labels.push(`Year ${y}`)
      values.push(bal)
      contribLine.push(contrib)
      for (let m = 0; m < 12; m++) { bal = bal * (1 + r) + totalMonthly; contrib += totalMonthly }
    }

    setResults({ fv, totalContributed, gains, monthlyEmp, monthlyMatch, totalMonthly, labels, values, contribLine })
  }

  const faqs = [
    { q: 'What is a 401(k)?', a: 'A 401(k) is an employer-sponsored retirement savings plan. Contributions are made pre-tax (traditional) or after-tax (Roth), reducing current taxable income. Investments grow tax-deferred.' },
    { q: 'What is employer match?', a: 'Many employers match a portion of your contributions — e.g., "100% match up to 4% of salary" means they contribute dollar-for-dollar up to 4%. Always contribute at least enough to get the full match — it\'s free money.' },
    { q: 'What is the 401(k) contribution limit?', a: 'For 2024, the employee contribution limit is $23,000. Employees 50+ can add a $7,500 catch-up contribution for a total of $30,500.' },
    { q: 'Traditional vs Roth 401(k)?', a: 'Traditional: contributions are pre-tax, withdrawals taxed in retirement. Roth: contributions are after-tax, withdrawals tax-free. Roth is better if you expect higher taxes in retirement.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>401(k) Calculator</h1>
        <p className="calc-subtitle">Project your retirement savings with employer match and compound growth</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Annual Salary ($)</label>
              <input type="number" value={salary} onChange={e => setSalary(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Your Contribution (%)</label>
              <input type="number" value={contribution} onChange={e => setContribution(e.target.value)} min="0" max="100" step="0.5" />
            </div>
            <div className="form-group">
              <label>Employer Match Up To (%)</label>
              <input type="number" value={employerMatch} onChange={e => setEmployerMatch(e.target.value)} min="0" max="100" step="0.5" />
            </div>
            <div className="form-group">
              <label>Employer Match Percent (%)</label>
              <select value={matchPct} onChange={e => setMatchPct(e.target.value)}>
                <option value="100">100% (Dollar-for-dollar)</option>
                <option value="50">50% (50 cents per dollar)</option>
                <option value="0">No Match</option>
              </select>
            </div>
            <div className="form-group">
              <label>Current Balance ($)</label>
              <input type="number" value={currentBalance} onChange={e => setCurrentBalance(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Expected Annual Return (%)</label>
              <input type="number" value={returnRate} onChange={e => setReturnRate(e.target.value)} step="0.5" min="0" />
            </div>
            <div className="form-group">
              <label>Years Until Retirement</label>
              <input type="number" value={years} onChange={e => setYears(e.target.value)} min="1" max="50" />
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Projected Balance</div>
                <div className="result-value highlight">{formatCurrencyUSD(results.fv)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Investment Gains</div>
                <div className="result-value highlight">{formatCurrencyUSD(results.gains)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Your Monthly</div>
                <div className="result-value small">{formatCurrencyUSD(results.monthlyEmp)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Employer Monthly</div>
                <div className="result-value small">{formatCurrencyUSD(results.monthlyMatch)}</div>
              </div>
            </div>
            <div className="chart-wrap" style={{ marginTop: '1.5rem' }}>
              <h3>Balance Growth Over Time</h3>
              <div style={{ height: 260 }}>
                <Line data={{
                  labels: results.labels,
                  datasets: [
                    { label: 'Total Balance', data: results.values, borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
                    { label: 'Total Contributed', data: results.contribLine, borderColor: '#94a3b8', borderDash: [5, 3], pointRadius: 0 },
                  ]
                }} options={{ responsive: true, maintainAspectRatio: false, scales: { x: { ticks: { color: '#94a3b8', maxTicksLimit: 8 } }, y: { ticks: { color: '#94a3b8', callback: v => `$${(v / 1000).toFixed(0)}k` } } }, plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>Maximizing Your 401(k)</h2>
          <p>The 401(k) is the cornerstone of American retirement savings. Tax-deferred growth means every dollar works harder — you pay taxes later (traditional) or not at all on growth (Roth).</p>
          <h3>Priority Order for Retirement Savings</h3>
          <ul>
            <li>Contribute enough to get the full employer match (free money)</li>
            <li>Max out HSA if you have a High Deductible Health Plan</li>
            <li>Max out IRA ($7,000 limit in 2024)</li>
            <li>Max out 401(k) ($23,000 limit in 2024)</li>
            <li>Invest in taxable brokerage for additional savings</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/401k-calculator" />
    </div>
  )
}
