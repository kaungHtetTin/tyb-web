import { Navigate, Route, Routes } from 'react-router-dom'
import RetailConsumerLayout from '../../../layout/RetailConsumerLayout'
import RetailConsumerHomePage from './RetailConsumerHomePage'
import AppPlaceholderPage from '../../../shared/AppPlaceholderPage'

/** Consumer-facing retail UI — post-GA default per PROJECT_SPECIFICATION §3.3. */
export default function RetailConsumerAppPage() {
  return (
    <Routes>
      <Route element={<RetailConsumerLayout />}>
        <Route index element={<RetailConsumerHomePage />} />
        <Route path="discover" element={<AppPlaceholderPage />} />
        <Route path="orders" element={<AppPlaceholderPage />} />
        <Route path="account" element={<AppPlaceholderPage />} />
        <Route path="help" element={<AppPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/customer" replace />} />
      </Route>
    </Routes>
  )
}
