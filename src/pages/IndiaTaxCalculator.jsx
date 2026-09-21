import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrency } from '../components/Shared'

function calcOldRegime(income) {
  const std = 50000
  const taxable = Math.max(0, income - std)
  let tax = 0
  if (taxable <= 250000) tax = 0
  else if (taxable <= 500000) tax = (taxable - 250000) * 0.05
  else if (taxable <= 1000000) tax = 12500 + (taxable - 500000) * 0.20
  else tax = 112500 + (taxable - 1000000) * 0.30
  // 87A rebate
  if (taxable <= 500000) tax = 0
  const cess = tax * 0.04
  return { tax, cess, total: tax + cess, taxable }
}

function calcNewRegime(income) {
  let tax = 0
  if (income <= 300000) tax = 0
  else if (income <= 700000) tax = (income - 300000) * 0.05
  else if (income <= 1000000) tax = 20000 + (income - 700000) * 0.10
  else if (income <= 1200000) tax = 50000 + (income - 1000000) * 0.15
  else if (income <= 1500000) tax = 80000 + (income - 1200000) * 0.20
  else tax = 140000 + (income - 1500000) * 0.30
  // 87A rebate new regime (income ≤ 7L)
  if (income <= 700000) tax = 0
  const cess = tax * 0.04
  return { tax, cess, total: tax + cess, taxable: income }
}

export default function IndiaTaxCalculator() {
  const [income, setIncome] = useState(1200000)
  const [results, setResults] = useState(null)

  function calculate() {
    const inc = parseFloat(income)
    if (!inc) return
    const old = calcOldRegime(inc)
    const newR = calcNewRegime(inc)
    setResults({ income: inc, old, newR, better: old.total <= newR.total ? 'old' : 'new' })
  }

  const faqs = [
    { q: 'Which regime is better — old or new?', a: 'It depends on your deductions. If you claim 80C, HRA, home loan interest etc., the old regime often wins. If you have few deductions, the new regime is simpler and can save more.' },
    { q: 'What is the standard deduction?', a: 'Salaried employees get a flat ₹50,000 standard deduction under the old regime. Under the new regime (FY 2024-25), ₹75,000 standard deduction is available.' },
    { q: 'What is Section 87A rebate?', a: 'If your net taxable income is ≤ ₹5 lakh (old regime) or ≤ ₹7 lakh (new regime), you pay zero tax due to the 87A rebate.' },
    { q: 'Is health and education cess included?', a: 'Yes. A 4% Health & Education Cess is applied on the total income tax payable.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>India Income Tax Calculator</h1>
        <p className="calc-subtitle">Compare old vs new tax regime for FY 2024-25 — see which saves you more</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Annual Gross Income (₹)</label>
              <input type="number" value={income} onChange={e => setIncome(e.target.value)} min="0" step="10000" />
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>Old regime assumes ₹50,000 standard deduction. New regime uses FY 2024-25 slabs with ₹75,000 standard deduction.</p>
          <button className="calc-btn" onClick={calculate}>Calculate Tax →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { label: 'Old Regime', data: results.old, key: 'old' },
                { label: 'New Regime (FY 2024-25)', data: results.newR, key: 'new' },
              ].map(({ label, data, key }) => (
                <div key={key} style={{ background: 'var(--bg-primary)', border: `2px solid ${results.better === key ? 'var(--accent-green)' : 'var(--border-primary)'}`, borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1rem' }}>{label}</h3>
                    {results.better === key && <span style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', fontSize: '0.72rem', padding: '0.2rem 0.6rem', borderRadius: '20px', fontWeight: 700 }}>BETTER</span>}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Taxable Income</span>
                      <span>{formatCurrency(data.taxable)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Income Tax</span>
                      <span>{formatCurrency(data.tax)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Cess (4%)</span>
                      <span>{formatCurrency(data.cess)}</span>
                    </div>
                    <hr style={{ borderColor: 'var(--border-primary)', margin: '0.25rem 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                      <span>Total Tax</span>
                      <span style={{ color: data.total === 0 ? '#10b981' : '#ef4444', fontSize: '1.1rem' }}>{formatCurrency(data.total)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <span>Effective Rate</span>
                      <span>{((data.total / results.income) * 100).toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {results.old.total !== results.newR.total && (
              <div style={{ marginTop: '1rem', background: 'rgba(99,102,241,0.08)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'center' }}>
                <strong>{results.better === 'old' ? 'Old' : 'New'} Regime saves you </strong>
                <span style={{ color: '#10b981', fontWeight: 700 }}>{formatCurrency(Math.abs(results.old.total - results.newR.total))}</span>
                <strong> per year</strong>
              </div>
            )}
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>Old Regime vs New Regime — Which to Choose?</h2>
          <p>The Indian government offers two tax regimes. The <strong>old regime</strong> has higher slab rates but allows deductions (80C, HRA, home loan interest, medical insurance etc.). The <strong>new regime</strong> has lower slab rates but almost no deductions.</p>
          <h3>Old Regime Tax Slabs (FY 2024-25)</h3>
          <ul>
            <li>Up to ₹2.5 lakh — 0%</li>
            <li>₹2.5L – ₹5L — 5%</li>
            <li>₹5L – ₹10L — 20%</li>
            <li>Above ₹10L — 30%</li>
          </ul>
          <h3>New Regime Tax Slabs (FY 2024-25)</h3>
          <ul>
            <li>Up to ₹3 lakh — 0%</li>
            <li>₹3L – ₹7L — 5%</li>
            <li>₹7L – ₹10L — 10%</li>
            <li>₹10L – ₹12L — 15%</li>
            <li>₹12L – ₹15L — 20%</li>
            <li>Above ₹15L — 30%</li>
          </ul>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/income-tax-calculator" />
    </div>
  )
}
