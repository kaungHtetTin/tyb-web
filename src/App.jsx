import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ShowcasePage from './pages/ShowcasePage'
import AdminAppPage from './apps/admin/AdminAppPage'
import BusinessOwnerAppPage from './apps/business-owner/BusinessOwnerAppPage'
import CustomerAppPage from './apps/customer/CustomerAppPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/*" element={<AdminAppPage />} />
        <Route path="/business-owner/*" element={<BusinessOwnerAppPage />} />
        <Route path="/customer/*" element={<CustomerAppPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/login" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </BrowserRouter>
  )
}
