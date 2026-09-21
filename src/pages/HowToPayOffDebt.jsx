import { TryNextCalculator } from '../components/Shared'

export default function HowToPayOffDebt() {
  return (
    <div>
      <div className="calc-page">
        <h1>How to Pay Off Debt — Complete Guide</h1>
        <p className="calc-subtitle">Two proven strategies to become debt-free faster: Avalanche vs Snowball</p>

        <div className="calc-card">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'var(--bg-primary)', border: '2px solid var(--accent-primary)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌊</div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--accent-secondary)' }}>Debt Avalanche</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Pay off debts in order of <strong style={{ color: 'var(--text-primary)' }}>highest interest rate first</strong>.</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', paddingLeft: '1.25rem' }}>
                <li>Saves the most money in interest</li>
                <li>Mathematically optimal</li>
                <li>Requires discipline — first payoff may take longer</li>
                <li>Best for: people motivated by numbers</li>
              </ul>
            </div>
            <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>❄️</div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', color: 'var(--accent-secondary)' }}>Debt Snowball</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Pay off debts in order of <strong style={{ color: 'var(--text-primary)' }}>smallest balance first</strong>.</p>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', paddingLeft: '1.25rem' }}>
                <li>Faster early wins boost motivation</li>
                <li>Psychologically satisfying</li>
                <li>May pay more total interest</li>
                <li>Best for: people who need momentum</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="calc-card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Step-by-Step Debt Payoff Plan</h2>
          {[
            { step: '1', title: 'List all your debts', desc: 'Write down every debt: balance, interest rate, and minimum payment. Credit cards, personal loans, car loans, student loans — everything.' },
            { step: '2', title: 'Build a small emergency fund', desc: 'Save $1,000–$2,000 first. Without this buffer, unexpected expenses force you back into debt.' },
            { step: '3', title: 'Pay minimums on everything', desc: 'Never miss a minimum payment — late fees and penalty APRs will cost you more than the debt itself.' },
            { step: '4', title: 'Find extra money', desc: 'Cut subscriptions, pause investing temporarily, sell unused items, or take on extra income. Every extra dollar attacks your debt.' },
            { step: '5', title: 'Attack with avalanche or snowball', desc: 'Throw all extra money at your target debt (highest rate or smallest balance). When it\'s gone, roll that payment to the next one.' },
            { step: '6', title: 'Celebrate and redirect', desc: 'When a debt is cleared, celebrate briefly — then immediately redirect all those payments to the next debt and to building wealth.' },
          ].map(s => (
            <div key={s.step} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
              <div style={{ minWidth: 36, height: 36, background: 'var(--accent-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>{s.step}</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{s.title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="calc-card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Interest Rate Decision Framework</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead><tr><th>Interest Rate</th><th>Recommendation</th><th>Reason</th></tr></thead>
              <tbody>
                <tr><td style={{ color: '#ef4444' }}>Above 10%</td><td>Pay off aggressively ASAP</td><td>Hard to beat with investments; guaranteed return</td></tr>
                <tr><td style={{ color: '#f97316' }}>7–10%</td><td>Pay down while investing</td><td>Balance between debt payoff and market returns</td></tr>
                <tr><td style={{ color: '#10b981' }}>Below 5%</td><td>Consider investing instead</td><td>Stock market historically returns 7–10% long-term</td></tr>
                <tr><td style={{ color: '#6366f1' }}>0% promo rate</td><td>Minimum until promo ends</td><td>Free money — invest the difference if disciplined</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <TryNextCalculator currentPath="/how-to-pay-off-debt" />
    </div>
  )
}
