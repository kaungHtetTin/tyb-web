import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../../layout/AdminLayout'
import AdminHomePage from './AdminHomePage'
import AppPlaceholderPage from '../../shared/AppPlaceholderPage'

export default function AdminAppPage() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminHomePage />} />
        <Route path="users" element={<AppPlaceholderPage />} />
        <Route path="security" element={<AppPlaceholderPage />} />
        <Route path="reports" element={<AppPlaceholderPage />} />
        <Route path="settings" element={<AppPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}
