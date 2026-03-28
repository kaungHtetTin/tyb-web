import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import HomeIcon from '@mui/icons-material/Home'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import StorefrontIcon from '@mui/icons-material/Storefront'
import AddBusinessIcon from '@mui/icons-material/AddBusiness'
import { Outlet, useLocation } from 'react-router-dom'
import AppShell from './AppShell'
import { titleForPath } from './routeTitle'

/** Owner & staff: manage all businesses + shared account features; Retail POS lives under `/retail`. */
const navItems = [
  { to: '/business', label: 'Overview', icon: HomeIcon, exact: true },
  { to: '/business/account', label: 'Account & security', icon: PersonOutlineIcon },
  { to: '/business/notifications', label: 'Notifications', icon: NotificationsNoneIcon },
  { to: '/retail', label: 'Retail (POS)', icon: StorefrontIcon },
  { to: '/register-business', label: 'Add business', icon: AddBusinessIcon },
]

const routeTitles = {
  '/business': 'Business hub',
  '/business/account': 'Account & security',
  '/business/notifications': 'Notifications',
}

export default function BusinessHubLayout() {
  const { pathname } = useLocation()
  const title = titleForPath(pathname, routeTitles)

  return (
    <AppShell
      title={title}
      navItems={navItems}
      drawerTitle="Your businesses"
      appBarTitle="Business hub"
      brandIcon={BusinessCenterIcon}
      appBarColor="secondary"
    >
      <Outlet />
    </AppShell>
  )
}
