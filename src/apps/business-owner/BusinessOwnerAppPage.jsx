import { Navigate, Route, Routes } from 'react-router-dom'
import BusinessOwnerLayout from '../../layout/BusinessOwnerLayout'
import BusinessOwnerHomePage from './BusinessOwnerHomePage'
import AppPlaceholderPage from '../shared/AppPlaceholderPage'

export default function BusinessOwnerAppPage() {
  return (
    <Routes>
      <Route element={<BusinessOwnerLayout />}>
        <Route index element={<BusinessOwnerHomePage />} />
        <Route path="store" element={<AppPlaceholderPage />} />
        <Route path="orders" element={<AppPlaceholderPage />} />
        <Route path="team" element={<AppPlaceholderPage />} />
        <Route path="analytics" element={<AppPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/business-owner" replace />} />
      </Route>
    </Routes>
  )
}
