import HomeIcon from '@mui/icons-material/Home'
import ExploreIcon from '@mui/icons-material/Explore'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import PersonIcon from '@mui/icons-material/Person'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { Outlet, useLocation } from 'react-router-dom'
import AppShell from './AppShell'
import { titleForPath } from './routeTitle'

/** Retail consumer-facing shell (Phase 2 / post-GA per PROJECT_SPECIFICATION §3.3). */
const navItems = [
  { to: '/customer', label: 'Home', icon: HomeIcon, exact: true },
  { to: '/customer/discover', label: 'Discover', icon: ExploreIcon },
  { to: '/customer/orders', label: 'Orders', icon: ReceiptLongIcon },
  { to: '/customer/account', label: 'Account', icon: PersonIcon },
  { to: '/customer/help', label: 'Help', icon: HelpOutlineIcon },
]

const routeTitles = {
  '/customer': 'Home',
  '/customer/discover': 'Discover',
  '/customer/orders': 'Orders',
  '/customer/account': 'Account',
  '/customer/help': 'Help',
}

export default function RetailConsumerLayout() {
  const { pathname } = useLocation()
  const title = titleForPath(pathname, routeTitles)

  return (
    <AppShell
      title={title}
      navItems={navItems}
      drawerTitle="Shop"
      appBarTitle="Shop"
      brandIcon={ShoppingBagOutlinedIcon}
      appBarColor="default"
    >
      <Outlet />
    </AppShell>
  )
}
