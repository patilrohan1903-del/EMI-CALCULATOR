import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrency } from '../components/Shared'

export default function GSTCalculator() {
  const [amount, setAmount] = useState(10000)
  const [rate, setRate] = useState(18)
  const [mode, setMode] = useState('add') // add or remove
  const [results, setResults] = useState(null)

  function calculate() {
    const A = parseFloat(amount)
    const R = parseFloat(rate) / 100
    if (!A || isNaN(R)) return
    if (mode === 'add') {
      const gst = A * R
      const total = A + gst
      const cgst = gst / 2, sgst = gst / 2
      setResults({ original: A, gst, cgst, sgst, total, mode })
    } else {
      const original = A / (1 + R)
      const gst = A - original
      const cgst = gst / 2, sgst = gst / 2
      setResults({ original, gst, cgst, sgst, total: A, mode })
    }
  }

  const faqs = [
    { q: 'What are the GST rates in India?', a: 'GST has 4 main rates: 5% (essentials), 12% (standard goods), 18% (most services), and 28% (luxury/sin goods). Some items are exempt (0%).' },
    { q: 'What is CGST and SGST?', a: 'GST is split equally between Central GST (CGST) and State GST (SGST) for intra-state transactions. For inter-state transactions, IGST applies.' },
    { q: 'How do I remove GST from an amount?', a: 'If you have the GST-inclusive price and want the base price: Base = Total ÷ (1 + GST rate). Use the "Remove GST" option above.' },
    { q: 'Who needs to register for GST?', a: 'Businesses with annual turnover above ₹40 lakh (₹20 lakh for some states/services) must register for GST.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>GST Calculator</h1>
        <p className="calc-subtitle">Add GST to a base price or remove GST from an inclusive price — instantly</p>

        <div className="calc-card">
          <div className="form-grid">
            <div className="form-group">
              <label>Amount (₹)</label>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min="0" />
            </div>
            <div className="form-group">
              <label>GST Rate (%)</label>
              <select value={rate} onChange={e => setRate(e.target.value)}>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
                <option value="3">3%</option>
              </select>
            </div>
            <div className="form-group">
              <label>Mode</label>
              <select value={mode} onChange={e => setMode(e.target.value)}>
                <option value="add">Add GST (exclusive → inclusive)</option>
                <option value="remove">Remove GST (inclusive → exclusive)</option>
              </select>
            </div>
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Base Amount</div>
                <div className="result-value">{formatCurrency(results.original)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">GST ({rate}%)</div>
                <div className="result-value danger">{formatCurrency(results.gst)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">CGST ({rate/2}%)</div>
                <div className="result-value small">{formatCurrency(results.cgst)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">SGST ({rate/2}%)</div>
                <div className="result-value small">{formatCurrency(results.sgst)}</div>
              </div>
              <div className="result-card" style={{ gridColumn: 'span 2' }}>
                <div className="result-label">Total (GST Inclusive)</div>
                <div className="result-value highlight" style={{ fontSize: '1.8rem' }}>{formatCurrency(results.total)}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>Understanding GST in India</h2>
          <p>Goods and Services Tax (GST) replaced a complex web of indirect taxes in India in 2017. It is a comprehensive, multi-stage, destination-based tax that is levied on every value addition.</p>
          <h3>GST Rate Structure</h3>
          <ul>
            <li><strong>0%:</strong> Milk, eggs, fresh vegetables, education services</li>
            <li><strong>5%:</strong> Packaged food, transport services, life-saving drugs</li>
            <li><strong>12%:</strong> Processed food, computers, mobile phones</li>
            <li><strong>18%:</strong> Most services, restaurants (AC), financial services</li>
            <li><strong>28%:</strong> Luxury cars, tobacco, aerated drinks, casinos</li>
          </ul>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/gst-calculator" />
    </div>
  )
}
