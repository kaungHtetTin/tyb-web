import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import { Link as RouterLink } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'
import { getHealth } from '../api/client'

const code = (children) => (
  <Box
    component="code"
    sx={{
      bgcolor: 'action.hover',
      px: 0.5,
      py: 0.125,
      borderRadius: 0.5,
      fontSize: '0.75rem',
    }}
  >
    {children}
  </Box>
)

export default function HomePage() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    getHealth()
      .then((data) => {
        if (!cancelled) {
          setHealth(data)
          setError(null)
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e.message)
          setHealth(null)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <AppLayout title="Home">
      <Stack spacing={1.5}>
        <Typography variant="body2" color="text.secondary" component="div">
          Placeholder client for the Platform API. Start Laravel with {code('php artisan serve')} so{' '}
          {code('/api/v1/health')} resolves. After{' '}
          <Button component={RouterLink} to="/login" size="small" sx={{ mx: 0.5, verticalAlign: 'middle' }}>
            Sign in
          </Button>
          , you can{' '}
          <Button component={RouterLink} to="/register-business" size="small" sx={{ mx: 0.5, verticalAlign: 'middle' }}>
            register a business
          </Button>{' '}
          (requires an account). Business owners can open the{' '}
          <Button component={RouterLink} to="/business" size="small" sx={{ mx: 0.5, verticalAlign: 'middle' }}>
            business hub
          </Button>{' '}
          to manage all shops.
        </Typography>

        <Card variant="outlined">
          <CardContent sx={{ py: 1.25, '&:last-child': { pb: 1.25 } }}>
            <Stack direction="row" spacing={1.25} alignItems="flex-start">
              <BusinessCenterIcon color="primary" fontSize="small" sx={{ mt: 0.25 }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" gutterBottom>
                  For business owners
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Register your organization to unlock operator tools (requires a signed-in account).
                </Typography>
                <Button component={RouterLink} to="/register-business" variant="contained" size="small">
                  Register a business
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Typography variant="caption" color="text.secondary" fontWeight={600} gutterBottom component="p">
              API health
            </Typography>
            {loading && <CircularProgress size={20} sx={{ mt: 0.5 }} />}
            {error && (
              <Alert severity="warning" sx={{ mt: 0.75 }}>
                {error} — Is the Laravel server running on port 8000?
              </Alert>
            )}
            {health && (
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mt: 0.75 }}>
                <Chip label={health.status} color="success" size="small" />
                <Typography variant="body2" component="span">
                  {health.service} · v{health.version}
                </Typography>
              </Stack>
            )}
          </CardContent>
        </Card>
      </Stack>
    </AppLayout>
  )
}
