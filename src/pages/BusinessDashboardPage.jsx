import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import AddBusinessIcon from '@mui/icons-material/AddBusiness'
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { getStoredToken } from '../api/auth'
import { listBusinesses } from '../api/business'

export default function BusinessDashboardPage() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    if (!getStoredToken()) {
      navigate('/login?redirect=/business', { replace: true })
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await listBusinesses()
      setData(res)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load businesses.')
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [navigate])

  useEffect(() => {
    load()
  }, [load])

  const businesses = data?.businesses ?? []
  const activeId = data?.lastActiveBusinessId

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
        <BusinessCenterIcon color="primary" fontSize="small" />
        <Typography variant="body2" color="text.secondary">
          Manage every business you belong to, then jump into Retail for day-to-day POS and inventory.
        </Typography>
      </Stack>

      {error && (
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {loading ? (
        <CircularProgress size={24} />
      ) : (
        <>
          <Typography variant="subtitle2" fontWeight={700}>
            Your businesses
          </Typography>
          {businesses.length === 0 ? (
            <Card variant="outlined">
              <CardContent sx={{ py: 1.5 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  No businesses yet. Create one to enable Retail and invite staff.
                </Typography>
                <Button
                  component={RouterLink}
                  to="/register-business"
                  size="small"
                  variant="contained"
                  startIcon={<AddBusinessIcon />}
                >
                  Register a business
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: 1.5,
              }}
            >
              {businesses.map((b) => (
                <Card key={b.id} variant="outlined">
                  <CardContent sx={{ py: 1.25, '&:last-child': { pb: 1.25 } }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" gap={1} flexWrap="wrap">
                      <Typography variant="subtitle2" fontWeight={700}>
                        {b.name}
                      </Typography>
                      {activeId === b.id ? (
                        <Chip label="Active context" size="small" color="secondary" variant="outlined" />
                      ) : null}
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      Status: {b.status}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ pt: 0, px: 1.25, pb: 1.25 }}>
                    <Button component={RouterLink} to="/retail" size="small" variant="outlined">
                      Open Retail
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Box>
          )}

          <Button
            component={RouterLink}
            to="/register-business"
            size="small"
            startIcon={<AddBusinessIcon />}
            sx={{ alignSelf: 'flex-start' }}
          >
            Add another business
          </Button>

          <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 1 }}>
            Shared across businesses
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5 }}>
            Account-level tools (not tied to a single shop).
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
              gap: 1.25,
            }}
          >
            <Card variant="outlined">
              <CardContent sx={{ py: 1.25 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                  <SettingsSuggestIcon fontSize="small" color="action" />
                  <Typography variant="subtitle2" fontWeight={700}>
                    Account & security
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                  Password, devices, sign-in methods.
                </Typography>
                <Button component={RouterLink} to="/business/account" size="small">
                  Open
                </Button>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent sx={{ py: 1.25 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                  <NotificationsNoneIcon fontSize="small" color="action" />
                  <Typography variant="subtitle2" fontWeight={700}>
                    Notifications
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                  How we reach you for all businesses.
                </Typography>
                <Button component={RouterLink} to="/business/notifications" size="small">
                  Open
                </Button>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent sx={{ py: 1.25 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                  <ReceiptLongIcon fontSize="small" color="action" />
                  <Typography variant="subtitle2" fontWeight={700}>
                    Billing (soon)
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                  Plans and invoices per organization.
                </Typography>
                <Button size="small" disabled>
                  Coming soon
                </Button>
              </CardContent>
            </Card>
          </Box>
        </>
      )}
    </Stack>
  )
}
