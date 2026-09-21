import { useState } from 'react'
import { FAQSection, TryNextCalculator, formatCurrencyUSD } from '../components/Shared'

export default function DebtAvalancheCalculator() {
  const [debts, setDebts] = useState([
    { name: 'Credit Card', balance: 5000, rate: 22, minPayment: 100 },
    { name: 'Personal Loan', balance: 8000, rate: 12, minPayment: 150 },
    { name: 'Car Loan', balance: 12000, rate: 7, minPayment: 220 },
  ])
  const [extraPayment, setExtraPayment] = useState(300)
  const [results, setResults] = useState(null)

  function addDebt() {
    setDebts([...debts, { name: '', balance: 0, rate: 0, minPayment: 0 }])
  }
  function updateDebt(i, field, val) {
    const d = [...debts]; d[i][field] = val; setDebts(d)
  }
  function removeDebt(i) {
    setDebts(debts.filter((_, idx) => idx !== i))
  }

  function simulate(debtList, extra) {
    let debtsState = debtList.map(d => ({ ...d, balance: parseFloat(d.balance), rate: parseFloat(d.rate) / 100 / 12, minPayment: parseFloat(d.minPayment) }))
    let months = 0, totalInterest = 0
    while (debtsState.some(d => d.balance > 0) && months < 1200) {
      months++
      let extraLeft = parseFloat(extra)
      debtsState = debtsState.map(d => {
        if (d.balance <= 0) return d
        const interest = d.balance * d.rate
        totalInterest += interest
        d.balance = d.balance + interest - d.minPayment
        if (d.balance < 0) d.balance = 0
        return d
      })
      // Sort by highest rate (avalanche)
      const sorted = [...debtsState].filter(d => d.balance > 0).sort((a, b) => b.rate - a.rate)
      for (const d of sorted) {
        const pay = Math.min(extraLeft, d.balance)
        const idx = debtsState.findIndex(x => x.name === d.name)
        debtsState[idx].balance -= pay
        extraLeft -= pay
        if (extraLeft <= 0) break
      }
    }
    return { months, totalInterest }
  }

  function calculate() {
    const avalanche = simulate(debts, extraPayment)
    const noExtra = simulate(debts, 0)
    setResults({ avalanche, noExtra, savedInterest: noExtra.totalInterest - avalanche.totalInterest, savedMonths: noExtra.months - avalanche.months, totalDebt: debts.reduce((s, d) => s + parseFloat(d.balance || 0), 0) })
  }

  const faqs = [
    { q: 'What is the debt avalanche method?', a: 'Pay minimums on all debts, then put all extra money toward the debt with the highest interest rate. Once that\'s paid off, roll the payment to the next highest rate. This minimizes total interest paid.' },
    { q: 'Avalanche vs Snowball — which is better?', a: 'Mathematically, avalanche saves more money. Snowball (paying smallest balance first) gives faster psychological wins. Both work — the best one is the one you\'ll stick to.' },
    { q: 'How much extra should I pay?', a: 'Even $50–100 extra per month makes a significant difference. Try to pay as much as your budget allows while maintaining an emergency fund.' },
    { q: 'Should I save or pay off debt first?', a: 'Build a small emergency fund (1–3 months expenses) first, then aggressively pay high-interest debt (above 7–8%). For low-interest debt (under 5%), investing may give better returns.' },
  ]

  return (
    <div>
      <div className="calc-page">
        <h1>Debt Avalanche Calculator</h1>
        <p className="calc-subtitle">Pay off multiple debts in the optimal order and see how much interest you save</p>

        <div className="calc-card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Your Debts</h3>
          {debts.map((d, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'end' }}>
              <div className="form-group">
                {i === 0 && <label>Name</label>}
                <input type="text" placeholder="Debt name" value={d.name} onChange={e => updateDebt(i, 'name', e.target.value)} />
              </div>
              <div className="form-group">
                {i === 0 && <label>Balance ($)</label>}
                <input type="number" placeholder="0" value={d.balance} onChange={e => updateDebt(i, 'balance', e.target.value)} min="0" />
              </div>
              <div className="form-group">
                {i === 0 && <label>APR (%)</label>}
                <input type="number" placeholder="0" value={d.rate} onChange={e => updateDebt(i, 'rate', e.target.value)} step="0.1" min="0" />
              </div>
              <div className="form-group">
                {i === 0 && <label>Min Pay ($)</label>}
                <input type="number" placeholder="0" value={d.minPayment} onChange={e => updateDebt(i, 'minPayment', e.target.value)} min="0" />
              </div>
              <button onClick={() => removeDebt(i)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', borderRadius: 'var(--radius-sm)', padding: '0.5rem 0.75rem', cursor: 'pointer', marginTop: i === 0 ? '1.4rem' : 0 }}>✕</button>
            </div>
          ))}
          <button onClick={addDebt} style={{ background: 'transparent', border: '1px dashed var(--border-primary)', color: 'var(--text-secondary)', borderRadius: 'var(--radius-sm)', padding: '0.5rem 1rem', cursor: 'pointer', marginBottom: '1.25rem', fontSize: '0.88rem' }}>+ Add Debt</button>

          <div className="form-group" style={{ maxWidth: 260 }}>
            <label>Extra Monthly Payment ($)</label>
            <input type="number" value={extraPayment} onChange={e => setExtraPayment(e.target.value)} min="0" />
          </div>
          <button className="calc-btn" onClick={calculate}>Calculate Avalanche →</button>
        </div>

        {results && (
          <div className="calc-card">
            <div className="results-grid">
              <div className="result-card">
                <div className="result-label">Total Debt</div>
                <div className="result-value">{formatCurrencyUSD(results.totalDebt)}</div>
              </div>
              <div className="result-card">
                <div className="result-label">Payoff Time (Avalanche)</div>
                <div className="result-value highlight">{Math.floor(results.avalanche.months / 12)}y {results.avalanche.months % 12}m</div>
              </div>
              <div className="result-card">
                <div className="result-label">Total Interest (Avalanche)</div>
                <div className="result-value danger">{formatCurrencyUSD(results.avalanche.totalInterest)}</div>
              </div>
            </div>
            {results.savedInterest > 0 && (
              <div style={{ marginTop: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'center' }}>
                <strong>By using Avalanche + extra payments, you save </strong>
                <span style={{ color: '#10b981', fontWeight: 700 }}>{formatCurrencyUSD(results.savedInterest)}</span>
                <strong> and </strong>
                <span style={{ color: '#10b981', fontWeight: 700 }}>{results.savedMonths} months</span>
                <strong> vs minimums only</strong>
              </div>
            )}
          </div>
        )}
      </div>

      <section className="seo-section">
        <div className="container">
          <h2>The Debt Avalanche Method — Mathematically Optimal</h2>
          <p>The debt avalanche method focuses your extra payment power on the highest-interest debt first. Once it's paid off, that payment rolls to the next highest — creating a snowball of increasing payments.</p>
          <h3>Step-by-Step</h3>
          <ul>
            <li>List all debts with their balances, APRs, and minimum payments</li>
            <li>Pay minimums on every debt every month</li>
            <li>Put all extra money toward the highest APR debt</li>
            <li>When that debt is gone, roll the full payment to the next highest APR</li>
            <li>Repeat until debt-free</li>
          </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <TryNextCalculator currentPath="/debt-avalanche-calculator" />
    </div>
  )
}
