import { useState } from 'react'
import {
  AppBar,
  Box,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link, useLocation } from 'react-router-dom'
import AppBarUserMenu from './AppBarUserMenu'

const defaultDrawerWidth = 220

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.title] — page heading under the app bar (optional if children include their own)
 * @param {{ to: string, label: string, icon: React.ElementType, exact?: boolean }[]} props.navItems
 * @param {string} props.drawerTitle — brand line in the drawer header
 * @param {string} props.appBarTitle — short title in the top app bar
 * @param {React.ElementType} props.brandIcon — icon next to drawer + app bar titles
 * @param {'primary'|'secondary'|'inherit'|'transparent'|'default'} [props.appBarColor='primary']
 * @param {object} [props.appBarSx] — merged into AppBar `sx`
 * @param {number} [props.drawerWidth=220]
 */
export default function AppShell({
  children,
  title,
  navItems,
  drawerTitle,
  appBarTitle,
  brandIcon: BrandIcon,
  appBarColor = 'primary',
  appBarSx,
  drawerWidth = defaultDrawerWidth,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen((open) => !open)
  }

  const closeMobile = () => {
    setMobileOpen(false)
  }

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar variant="dense" sx={{ px: 1.5, gap: 1, minHeight: 44 }}>
        {BrandIcon && <BrandIcon color="primary" sx={{ fontSize: 22 }} />}
        <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {drawerTitle}
        </Typography>
      </Toolbar>
      <Divider />
      <NavList items={navItems} onNavigate={closeMobile} />
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        color={appBarColor}
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          borderBottom: 1,
          borderColor: 'divider',
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          ...(appBarColor === 'default' && {
            bgcolor: 'background.paper',
            color: 'text.primary',
            borderColor: 'divider',
          }),
          ...appBarSx,
        }}
      >
        <Toolbar variant="dense" sx={{ minHeight: 44 }}>
          <IconButton
            color="inherit"
            aria-label="open navigation"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 1, display: { md: 'none' } }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
          {BrandIcon && (
            <BrandIcon
              sx={{
                mr: 0.75,
                display: { xs: 'none', sm: 'block' },
                fontSize: 22,
                color: appBarColor === 'default' ? 'primary.main' : 'inherit',
              }}
            />
          )}
          <Typography variant="subtitle1" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            {appBarTitle}
          </Typography>
          <AppBarUserMenu appBarColor={appBarColor} />
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Toolbar variant="dense" sx={{ minHeight: 44 }} />
        <Container maxWidth="lg" sx={{ py: 1.5 }}>
          {title != null && title !== '' && (
            <Typography variant="h6" component="h1" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.02em' }}>
              {title}
            </Typography>
          )}
          {children}
        </Container>
      </Box>
    </Box>
  )
}

function pathMatches(pathname, to, exact) {
  const p = pathname.replace(/\/$/, '') || '/'
  const t = to.replace(/\/$/, '') || '/'
  if (exact) return p === t
  return p === t || p.startsWith(`${t}/`)
}

function NavList({ items, onNavigate }) {
  const { pathname } = useLocation()

  return (
    <List component="nav" sx={{ px: 0.5, py: 1 }}>
      {items.map((item) => {
        const { to, label, icon: NavIcon, exact } = item
        const selected = pathMatches(pathname, to, !!exact)
        return (
          <ListItem key={to + label} disablePadding sx={{ mb: 0.25 }}>
            <ListItemButton
              component={Link}
              to={to}
              selected={selected}
              onClick={onNavigate}
              sx={{ borderRadius: 1 }}
            >
              <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>
                <NavIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={label} primaryTypographyProps={{ fontWeight: selected ? 600 : 500 }} />
            </ListItemButton>
          </ListItem>
        )
      })}
    </List>
  )
}
