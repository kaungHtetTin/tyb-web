import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material'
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
        <Typography variant="body2" color="text.secondary">
          Placeholder client for the Platform API. Start Laravel with {code('php artisan serve')} in{' '}
          {code('platform-api')} so {code('/api/v1/health')} resolves.
        </Typography>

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
