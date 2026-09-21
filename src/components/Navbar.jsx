import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/emi-calculator', label: 'EMI' },
  { to: '/sip-calculator', label: 'SIP' },
  { to: '/income-tax-calculator', label: 'Tax' },
  { to: '/gst-calculator', label: 'GST' },
  { to: '/hra-calculator', label: 'HRA' },
  { to: '/mortgage-calculator', label: 'Mortgage' },
  { to: '/fire-calculator', label: 'FIRE' },
  { to: '/credit-card-payoff-calculator', label: 'Credit Card' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">Fin<span>Calc</span></Link>
        <div className="navbar-menu">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={pathname === l.to ? 'active' : ''}>{l.label}</Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
