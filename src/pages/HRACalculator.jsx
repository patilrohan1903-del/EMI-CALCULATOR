import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrency } from '../components/Shared'

export default function HRACalculator() {
  const [basic, setBasic] = useState(50000)
  const [hra, setHra] = useState(20000)
  const [rent, setRent] = useState(18000)
  const [metro, setMetro] = useState(true)
  const [results, setResults] = useState(null)

  function calculate() {
    const B = parseFloat(basic), H = parseFloat(hra), R = parseFloat(rent)
    if (!B || !H || !R) return
    const annualBasic = B * 12, annualHRA = H * 12, annualRent = R * 12

    const exemption1 = annualHRA
    const exemption2 = annualRent - 0.1 * annualBasic
    const exemption3 = metro ? 0.5 * annualBasic : 0.4 * annualBasic

    const exempt = Math.min(exemption1, Math.max(0, exemption2), exemption3)
    const taxable = annualHRA - exempt

    setResults({ annualHRA, exempt, taxable, exemption1, exemption2: Math.max(0, exemption2), exemption3 })
  }

  const faqs = [
    { q: 'What is HRA exemption?', a: 'HRA (House Rent Allowance) is a component of your salary. You can claim tax exemption on HRA if you live in a rented house and are not claiming home loan deductions.' },
    { q: 'What is the HRA exemption formula?', a: 'Exemption = Minimum of: (1) Actual HRA received, (2) Rent paid − 10% of basic salary, (3) 50% of basic salary for metros or 40% for non-metros.' },
    { q: 'Can I claim HRA if I live with parents?', a: 'Yes! You can pay rent to your parents and claim HRA, as long as you have a rent agreement and they declare it as income in their ITR.' },
    { q: 'What if I live in my own house?', a: 'If you live in a house you own, you cannot claim HRA exemption for that property.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>HRA Calculator</h1>
        <p className="calc-subtitle">Calculate your HRA tax exemption for metro and non-metro cities</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Basic Salary / Month (₹)</label>
              <input type="number" value={basic} onChange={e => setBasic(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>HRA Received / Month (₹)</label>
              <input type="number" value={hra} onChange={e => setHra(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>Rent Paid / Month (₹)</label>
              <input type="number" value={rent} onChange={e => setRent(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>City Type</label>
              <select value={metro ? 'metro' : 'non-metro'} onChange={e => setMetro(e.target.value === 'metro')}>
                <option value="metro">Metro (Delhi, Mumbai, Chennai, Kolkata)</option>
                <option value="non-metro">Non-Metro</option>
              </select>
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate Exemption →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Annual HRA Received</div>
                <div className="result-value">{formatCurrency(results.annualHRA)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Tax Exempt HRA</div>
                <div className="result-value highlight">{formatCurrency(results.exempt)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Taxable HRA</div>
                <div className="result-value danger">{formatCurrency(results.taxable)}</div>
              </div>
            </div>
            <div style={{ marginTop: '1.25rem', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', padding: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <p style={{ marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>Exemption is the minimum of:</p>
              <p>① Actual HRA: <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(results.exemption1)}</strong></p>
              <p>② Rent − 10% of Basic: <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(results.exemption2)}</strong></p>
              <p>③ {metro ? '50%' : '40%'} of Basic ({metro ? 'Metro' : 'Non-Metro'}): <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(results.exemption3)}</strong></p>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>HRA Exemption — Everything You Need to Know</h2>
          <p>HRA (House Rent Allowance) is one of the most commonly used tax-saving components for salaried employees in India. The exemption is calculated under Section 10(13A) of the Income Tax Act.</p>
          <h3>Metro vs Non-Metro</h3>
          <p>Metros (Delhi, Mumbai, Kolkata, Chennai) get 50% of basic salary as the third condition. All other cities get 40%. This makes HRA exemption higher for metro residents.</p>
          <h3>Documents Required</h3>
          <ul>
            <li>Rent receipts (above ₹1 lakh annual rent needs landlord PAN)</li>
            <li>Rent agreement</li>
            <li>Landlord PAN card (if annual rent exceeds ₹1 lakh)</li>
          </ul>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/hra-calculator" />
    </div>
  )
}
