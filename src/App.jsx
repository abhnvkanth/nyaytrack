import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import LandingPage from './pages/LandingPage'
import LoginRegistrationPage from './pages/LoginRegistrationPage'
import CitizenDashboardPage from './pages/CitizenDashboardPage'
import LawyerDashboardPage from './pages/LawyerDashboardPage'
import TrackNewCasePage from './pages/TrackNewCasePage'
import CaseDetailsPage from './pages/CaseDetailsPage'
import HearingRemindersPage from './pages/HearingRemindersPage'
function Guard({ children }) { const { user, loading } = useAuth(); if (loading) return <main className="p-10 text-center text-muted">Loading your account…</main>; return user ? children : <Navigate to="/auth" replace /> }
export default function App() {
  const { error } = useAuth()
  return <>{error && <div role="alert" className="bg-warning-container px-5 py-3 text-center text-warning">{error}</div>}<Routes>
    <Route path="/" element={<LandingPage />} /><Route path="/auth" element={<LoginRegistrationPage />} />
    <Route path="/login" element={<Navigate to="/auth" replace />} /><Route path="/register" element={<Navigate to="/auth" replace />} />
    <Route path="/citizen/dashboard" element={<Guard><CitizenDashboardPage /></Guard>} /><Route path="/lawyer/dashboard" element={<Guard><LawyerDashboardPage /></Guard>} />
    <Route path="/cases/new" element={<Guard><TrackNewCasePage /></Guard>} /><Route path="/cases/:id" element={<Guard><CaseDetailsPage /></Guard>} />
    <Route path="/reminders" element={<Guard><HearingRemindersPage /></Guard>} /><Route path="*" element={<Navigate to="/" replace />} />
  </Routes></>
}
