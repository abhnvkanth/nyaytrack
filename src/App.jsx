import { Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginRegistrationPage from './pages/LoginRegistrationPage'
import CitizenDashboardPage from './pages/CitizenDashboardPage'
import LawyerDashboardPage from './pages/LawyerDashboardPage'
import TrackNewCasePage from './pages/TrackNewCasePage'
import CaseDetailsPage from './pages/CaseDetailsPage'
import HearingRemindersPage from './pages/HearingRemindersPage'

export default function App() { return <Routes><Route path="/" element={<LandingPage />} /><Route path="/auth" element={<LoginRegistrationPage />} /><Route path="/login" element={<Navigate to="/auth" replace />} /><Route path="/register" element={<Navigate to="/auth" replace />} /><Route path="/citizen/dashboard" element={<CitizenDashboardPage />} /><Route path="/lawyer/dashboard" element={<LawyerDashboardPage />} /><Route path="/cases/new" element={<TrackNewCasePage />} /><Route path="/cases/:id" element={<CaseDetailsPage />} /><Route path="/reminders" element={<HearingRemindersPage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes> }
