import { useCallback, useEffect, useState } from 'react'
import {
  Avatar,
  Box,
  CircularProgress,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import LogoutIcon from '@mui/icons-material/Logout'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { getStoredToken, logout, me } from '../api/auth'
import { profilePathForUser, userInitials } from './profilePaths'

/**
 * Account menu for every app bar: Sign in / Sign up when logged out; profile + Sign out when logged in.
 */
export default function AppBarUserMenu({ appBarColor = 'primary' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(async () => {
    if (!getStoredToken()) {
      setUser(null)
      setLoading(false)
      return
    }
    setLoading(true)
    try {
      const u = await me()
      setUser(u)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUser()
  }, [loadUser, location.pathname])

  const open = Boolean(anchorEl)
  const handleOpen = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleSignOut = async () => {
    handleClose()
    await logout()
    setUser(null)
    navigate('/')
  }

  const iconColor = appBarColor === 'default' ? 'primary.main' : 'inherit'

  const showSpinner = loading && getStoredToken()

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 'auto' }}>
      <IconButton
        color="inherit"
        size="small"
        aria-label="Account menu"
        aria-controls={open ? 'appbar-account-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleOpen}
        disabled={showSpinner}
        sx={{
          color: iconColor,
          border: 1,
          borderColor: appBarColor === 'default' ? 'divider' : 'rgba(255,255,255,0.35)',
        }}
      >
        {showSpinner ? (
          <CircularProgress size={20} sx={{ color: iconColor }} />
        ) : user ? (
          <Avatar
            sx={{
              width: 28,
              height: 28,
              fontSize: '0.7rem',
              bgcolor: appBarColor === 'default' ? 'primary.main' : 'rgba(255,255,255,0.22)',
            }}
          >
            {userInitials(user.name, user.email)}
          </Avatar>
        ) : (
          <AccountCircleOutlinedIcon sx={{ fontSize: 22 }} />
        )}
      </IconButton>

      <Menu
        id="appbar-account-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { minWidth: 200, mt: 0.5 } } }}
      >
        {user ? (
          <>
            <Box sx={{ px: 1.5, py: 1, maxWidth: 260 }}>
              <Typography variant="caption" color="text.secondary" display="block" noWrap>
                Signed in
              </Typography>
              <Typography variant="body2" fontWeight={600} noWrap title={user.name || user.email}>
                {user.name || user.email || 'User'}
              </Typography>
              {user.email && user.name ? (
                <Typography variant="caption" color="text.secondary" noWrap display="block">
                  {user.email}
                </Typography>
              ) : null}
            </Box>
            <Divider />
            <MenuItem component={RouterLink} to={profilePathForUser(user)} onClick={handleClose}>
              <ListItemIcon>
                <PersonOutlineIcon fontSize="small" />
              </ListItemIcon>
              Profile
            </MenuItem>
            <MenuItem onClick={handleSignOut}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem component={RouterLink} to="/login" state={{ from: location }} onClick={handleClose}>
              <ListItemIcon>
                <LoginIcon fontSize="small" />
              </ListItemIcon>
              Sign in
            </MenuItem>
            <MenuItem component={RouterLink} to="/signup" onClick={handleClose}>
              <ListItemIcon>
                <PersonAddOutlinedIcon fontSize="small" />
              </ListItemIcon>
              Sign up
            </MenuItem>
          </>
        )}
      </Menu>
    </Box>
  )
}
