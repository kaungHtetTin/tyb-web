import HomeIcon from '@mui/icons-material/Home'
import StorefrontIcon from '@mui/icons-material/Storefront'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import BarChartIcon from '@mui/icons-material/BarChart'
import GroupIcon from '@mui/icons-material/Group'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import { Outlet, useLocation } from 'react-router-dom'
import AppShell from './AppShell'
import { titleForPath } from './routeTitle'

const navItems = [
  { to: '/business-owner', label: 'Home', icon: HomeIcon, exact: true },
  { to: '/business-owner/store', label: 'Storefront', icon: StorefrontIcon },
  { to: '/business-owner/orders', label: 'Orders', icon: ShoppingBagIcon },
  { to: '/business-owner/team', label: 'Team', icon: GroupIcon },
  { to: '/business-owner/analytics', label: 'Analytics', icon: BarChartIcon },
]

const routeTitles = {
  '/business-owner': 'Home',
  '/business-owner/store': 'Storefront',
  '/business-owner/orders': 'Orders',
  '/business-owner/team': 'Team',
  '/business-owner/analytics': 'Analytics',
}

export default function BusinessOwnerLayout() {
  const { pathname } = useLocation()
  const title = titleForPath(pathname, routeTitles)

  return (
    <AppShell
      title={title}
      navItems={navItems}
      drawerTitle="Business"
      appBarTitle="Business"
      brandIcon={BusinessCenterIcon}
      appBarColor="secondary"
    >
      <Outlet />
    </AppShell>
  )
}
