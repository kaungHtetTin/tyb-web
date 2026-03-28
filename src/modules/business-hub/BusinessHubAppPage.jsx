import { Navigate, Route, Routes } from 'react-router-dom'
import BusinessHubLayout from '../../layout/BusinessHubLayout'
import BusinessDashboardPage from '../../pages/BusinessDashboardPage'
import AppPlaceholderPage from '../../shared/AppPlaceholderPage'

export default function BusinessHubAppPage() {
  return (
    <Routes>
      <Route element={<BusinessHubLayout />}>
        <Route index element={<BusinessDashboardPage />} />
        <Route
          path="account"
          element={
            <AppPlaceholderPage
              title="Account & security"
              subtitle="Password, sessions, and identity settings shared across all businesses."
            />
          }
        />
        <Route
          path="notifications"
          element={
            <AppPlaceholderPage
              title="Notifications"
              subtitle="Email and push preferences for all businesses you belong to."
            />
          }
        />
        <Route path="*" element={<Navigate to="/business" replace />} />
      </Route>
    </Routes>
  )
}
