import { Navigate, Route, Routes } from 'react-router-dom'
import RetailOperatorLayout from '../../../layout/RetailOperatorLayout'
import RetailOperatorHomePage from './RetailOperatorHomePage'
import AppPlaceholderPage from '../../../shared/AppPlaceholderPage'

export default function RetailOperatorAppPage() {
  return (
    <Routes>
      <Route element={<RetailOperatorLayout />}>
        <Route index element={<RetailOperatorHomePage />} />
        <Route path="products" element={<AppPlaceholderPage />} />
        <Route path="inventory" element={<AppPlaceholderPage />} />
        <Route path="pos" element={<AppPlaceholderPage />} />
        <Route path="customers" element={<AppPlaceholderPage />} />
        <Route path="reports" element={<AppPlaceholderPage />} />
        <Route path="sessions" element={<AppPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/retail" replace />} />
      </Route>
    </Routes>
  )
}
