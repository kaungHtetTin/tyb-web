import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import HomeIcon from '@mui/icons-material/Home'
import CategoryIcon from '@mui/icons-material/Category'
import LayersIcon from '@mui/icons-material/Layers'
import PointOfSaleIcon from '@mui/icons-material/PointOfSale'
import PeopleIcon from '@mui/icons-material/People'
import AssessmentIcon from '@mui/icons-material/Assessment'
import ScheduleIcon from '@mui/icons-material/Schedule'
import StorefrontIcon from '@mui/icons-material/Storefront'
import { Outlet, useLocation } from 'react-router-dom'
import AppShell from './AppShell'
import { titleForPath } from './routeTitle'

/** Nav aligned with PROJECT_SPECIFICATION §3.2 (Retail operator — owner & staff). */
const navItems = [
  { to: '/business', label: 'Business hub', icon: BusinessCenterIcon, exact: true },
  { to: '/retail', label: 'Retail dashboard', icon: HomeIcon, exact: true },
  { to: '/retail/products', label: 'Products', icon: CategoryIcon },
  { to: '/retail/inventory', label: 'Inventory', icon: LayersIcon },
  { to: '/retail/pos', label: 'POS', icon: PointOfSaleIcon },
  { to: '/retail/customers', label: 'Customers', icon: PeopleIcon },
  { to: '/retail/reports', label: 'Reports', icon: AssessmentIcon },
  { to: '/retail/sessions', label: 'Sessions', icon: ScheduleIcon },
]

const routeTitles = {
  '/retail': 'Retail dashboard',
  '/retail/products': 'Products',
  '/retail/inventory': 'Inventory',
  '/retail/pos': 'POS',
  '/retail/customers': 'Customers',
  '/retail/reports': 'Reports',
  '/retail/sessions': 'Sessions',
}

export default function RetailOperatorLayout() {
  const { pathname } = useLocation()
  const title = titleForPath(pathname, routeTitles)

  return (
    <AppShell
      title={title}
      navItems={navItems}
      drawerTitle="Retail"
      appBarTitle="Retail"
      brandIcon={StorefrontIcon}
      appBarColor="secondary"
    >
      <Outlet />
    </AppShell>
  )
}
