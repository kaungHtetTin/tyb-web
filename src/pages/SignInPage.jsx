import { useState } from 'react'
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
import { Link as RouterLink, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'
import { defaultPathForPlatformRole, login } from '../api/auth'

/** Dense checkbox row — minimal padding, tight label gap (login only). */
const compactCheckboxSx = {
  p: 0.375,
}

const compactLabelSx = {
  m: 0,
  ml: 0,
  mr: 0,
  py: 0,
  gap: 0.5,
  '& .MuiFormControlLabel-label': {
    fontSize: '0.75rem',
    lineHeight: 1.35,
  },
}

function safeInternalPath(path) {
  return path && path.startsWith('/') && !path.startsWith('//') ? path : null
}

function SignInForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const trimmed = email.trim()
    if (!trimmed || !password) {
      setError('Enter email and password.')
      return
    }
    setLoading(true)
    try {
      const data = await login({
        email: trimmed,
        password,
        rememberMe,
        deviceType: 'web',
      })
      const role = data?.user?.platformRole
      const next =
        safeInternalPath(searchParams.get('redirect')) ||
        safeInternalPath(searchParams.get('next')) ||
        defaultPathForPlatformRole(role)
      navigate(next, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack spacing={1.25} component="form" onSubmit={handleSubmit} noValidate>
      {error && (
        <Alert severity="error" sx={{ py: 0.25 }}>
          {error}
        </Alert>
      )}
      <TextField
        label="Email"
        type="email"
        fullWidth
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          columnGap: 1,
          rowGap: 0.5,
        }}
      >
        <FormControlLabel
          sx={compactLabelSx}
          control={
            <Checkbox
              size="small"
              sx={compactCheckboxSx}
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              color="primary"
            />
          }
          label="Remember me"
        />
        <Link component={RouterLink} to="/forgot-password" variant="body2" fontWeight={600} underline="hover">
          Forgot password?
        </Link>
      </Box>

      <Button variant="contained" size="medium" fullWidth type="submit" disabled={loading}>
        {loading ? 'Signing in…' : 'Sign in'}
      </Button>
    </Stack>
  )
}

export default function SignInPage() {
  const [searchParams] = useSearchParams()
  if (searchParams.get('mode') === 'signup') {
    return <Navigate to="/signup" replace />
  }

  return (
    <AuthPageLayout
      title="Sign in"
      subtitle="Use your email and password. The Platform API issues a Sanctum token (stored in the browser for this app)."
      heroTitle="Welcome back — pick up where you left off"
      heroSubtitle="Manage your storefront, review performance, and collaborate with your team from one place. Secure sign-in keeps your business data protected."
    >
      <SignInForm />
      <Box sx={{ mt: 1.5, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Don&apos;t have an account?{' '}
          <Link component={RouterLink} to="/signup" fontWeight={700} underline="hover">
            Sign up
          </Link>
        </Typography>
      </Box>
    </AuthPageLayout>
  )
}
