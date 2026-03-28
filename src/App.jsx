import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import RegisterBusinessPage from './pages/RegisterBusinessPage'
import BusinessHubAppPage from './modules/business-hub/BusinessHubAppPage'
import ShowcasePage from './pages/ShowcasePage'
import AdminAppPage from './platform/admin/AdminAppPage'
import RetailOperatorAppPage from './modules/retail/operator/RetailOperatorAppPage'
import RetailConsumerAppPage from './modules/retail/consumer/RetailConsumerAppPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/*" element={<AdminAppPage />} />
        <Route path="/business-owner/*" element={<Navigate to="/business" replace />} />
        <Route path="/business/*" element={<BusinessHubAppPage />} />
        <Route path="/retail/*" element={<RetailOperatorAppPage />} />
        <Route path="/customer/*" element={<RetailConsumerAppPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/login" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/register-business" element={<RegisterBusinessPage />} />
      </Routes>
    </BrowserRouter>
  )
}
