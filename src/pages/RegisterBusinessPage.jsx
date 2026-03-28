import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'
import { defaultPathForPlatformRole, getStoredToken } from '../api/auth'
import { registerBusiness } from '../api/business'

export default function RegisterBusinessPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [enableRetail, setEnableRetail] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!getStoredToken()) {
      navigate('/login?redirect=/register-business', { replace: true })
    }
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const n = name.trim()
    if (!n) {
      setError('Business name is required.')
      return
    }
    setLoading(true)
    try {
      const data = await registerBusiness({
        name: n,
        contact_phone: contactPhone.trim() || undefined,
        contact_email: contactEmail.trim() || undefined,
        enable_retail: enableRetail,
      })
      const role = data?.user?.platformRole
      navigate(defaultPathForPlatformRole(role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  if (!getStoredToken()) {
    return null
  }

  return (
    <AuthPageLayout
      title="Register a business"
      subtitle="Creates your tenant, assigns you as owner, adds default roles (owner, staff), and can enable the Retail module."
      heroTitle="Put your shop on the map"
      heroSubtitle="One business can have multiple modules later. For the 6-month launch we enable Retail when you opt in below."
    >
      <Stack spacing={1.25} component="form" onSubmit={handleSubmit} noValidate>
        {error && (
          <Alert severity="error" sx={{ py: 0.25 }}>
            {error}
          </Alert>
        )}
        <TextField
          label="Business name"
          fullWidth
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My Shop"
        />
        <TextField
          label="Contact phone (optional)"
          fullWidth
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          placeholder="+95 …"
        />
        <TextField
          label="Contact email (optional)"
          type="email"
          fullWidth
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={enableRetail}
              onChange={(e) => setEnableRetail(e.target.checked)}
              color="primary"
            />
          }
          label="Enable Retail module (inventory, POS, receipts)"
        />
        <Button variant="contained" size="medium" fullWidth type="submit" disabled={loading}>
          {loading ? 'Creating…' : 'Create business'}
        </Button>
      </Stack>
      <Box sx={{ mt: 1.5, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          <Link component={RouterLink} to="/" fontWeight={600} underline="hover">
            Back to home
          </Link>
        </Typography>
      </Box>
    </AuthPageLayout>
  )
}
