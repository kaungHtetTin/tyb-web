import HomeIcon from '@mui/icons-material/Home'
import PaletteIcon from '@mui/icons-material/Palette'
import StorefrontIcon from '@mui/icons-material/Storefront'
import AppShell from './AppShell'

const platformNavItems = [
  { to: '/', label: 'Home', icon: HomeIcon, exact: true },
  { to: '/showcase', label: 'UI showcase', icon: PaletteIcon },
]

export default function AppLayout({ children, title = 'Dashboard' }) {
  return (
    <AppShell
      title={title}
      navItems={platformNavItems}
      drawerTitle="Business OS"
      appBarTitle="Business OS"
      brandIcon={StorefrontIcon}
      appBarColor="primary"
    >
      {children}
    </AppShell>
  )
}
