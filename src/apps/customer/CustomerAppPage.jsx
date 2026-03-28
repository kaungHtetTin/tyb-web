import { Navigate, Route, Routes } from 'react-router-dom'
import CustomerLayout from '../../layout/CustomerLayout'
import CustomerHomePage from './CustomerHomePage'
import AppPlaceholderPage from '../shared/AppPlaceholderPage'

export default function CustomerAppPage() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<CustomerHomePage />} />
        <Route path="discover" element={<AppPlaceholderPage />} />
        <Route path="orders" element={<AppPlaceholderPage />} />
        <Route path="account" element={<AppPlaceholderPage />} />
        <Route path="help" element={<AppPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/customer" replace />} />
      </Route>
    </Routes>
  )
}
