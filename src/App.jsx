import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import EMICalculator from './pages/EMICalculator'
import SIPCalculator from './pages/SIPCalculator'
import IndiaTaxCalculator from './pages/IndiaTaxCalculator'
import GSTCalculator from './pages/GSTCalculator'
import HRACalculator from './pages/HRACalculator'
import MortgageCalculator from './pages/MortgageCalculator'
import FIRECalculator from './pages/FIRECalculator'
import CreditCardPayoffCalculator from './pages/CreditCardPayoffCalculator'
import DebtAvalancheCalculator from './pages/DebtAvalancheCalculator'
import StudentLoanCalculator from './pages/StudentLoanCalculator'
import FourOhOneKCalculator from './pages/FourOhOneKCalculator'
import HowToPayOffDebt from './pages/HowToPayOffDebt'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/emi-calculator" element={<EMICalculator />} />
            <Route path="/sip-calculator" element={<SIPCalculator />} />
            <Route path="/income-tax-calculator" element={<IndiaTaxCalculator />} />
            <Route path="/gst-calculator" element={<GSTCalculator />} />
            <Route path="/hra-calculator" element={<HRACalculator />} />
            <Route path="/mortgage-calculator" element={<MortgageCalculator />} />
            <Route path="/fire-calculator" element={<FIRECalculator />} />
            <Route path="/credit-card-payoff-calculator" element={<CreditCardPayoffCalculator />} />
            <Route path="/debt-avalanche-calculator" element={<DebtAvalancheCalculator />} />
            <Route path="/student-loan-calculator" element={<StudentLoanCalculator />} />
            <Route path="/401k-calculator" element={<FourOhOneKCalculator />} />
            <Route path="/how-to-pay-off-debt" element={<HowToPayOffDebt />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
