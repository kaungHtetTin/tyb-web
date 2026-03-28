import HomeIcon from '@mui/icons-material/Home'
import PeopleIcon from '@mui/icons-material/People'
import SecurityIcon from '@mui/icons-material/Security'
import AssessmentIcon from '@mui/icons-material/Assessment'
import SettingsIcon from '@mui/icons-material/Settings'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import { Outlet, useLocation } from 'react-router-dom'
import AppShell from './AppShell'
import { titleForPath } from './routeTitle'

const adminNavItems = [
  { to: '/admin', label: 'Home', icon: HomeIcon, exact: true },
  { to: '/admin/users', label: 'Users', icon: PeopleIcon },
  { to: '/admin/security', label: 'Security', icon: SecurityIcon },
  { to: '/admin/reports', label: 'Reports', icon: AssessmentIcon },
  { to: '/admin/settings', label: 'Settings', icon: SettingsIcon },
]

const adminTitles = {
  '/admin': 'Home',
  '/admin/users': 'Users',
  '/admin/security': 'Security',
  '/admin/reports': 'Reports',
  '/admin/settings': 'Settings',
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const title = titleForPath(pathname, adminTitles)

  return (
    <AppShell
      title={title}
      navItems={adminNavItems}
      drawerTitle="Admin console"
      appBarTitle="Admin"
      brandIcon={AdminPanelSettingsIcon}
      appBarColor="primary"
    >
      <Outlet />
    </AppShell>
  )
}
