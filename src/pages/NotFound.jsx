import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>This page doesn't exist. Try one of our calculators below.</p>
      <Link to="/" className="calc-btn" style={{ display: 'inline-flex', textDecoration: 'none' }}>← Back to Home</Link>
    </div>
  )
}
