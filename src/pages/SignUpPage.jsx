import { useState } from 'react'
import { Alert, Box, Button, Link, Stack, TextField, Typography } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'
import { defaultPathForPlatformRole, register } from '../api/auth'

function SignUpForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const n = name.trim()
    const em = email.trim()
    if (!n || !em || !password) {
      setError('Name, email, and password are required.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      const data = await register({
        name: n,
        email: em,
        password,
      })
      const role = data?.user?.platformRole
      navigate(defaultPathForPlatformRole(role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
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
        label="Full name"
        fullWidth
        autoComplete="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Jane Doe"
      />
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
        autoComplete="new-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />
      <TextField
        label="Confirm password"
        type="password"
        fullWidth
        autoComplete="new-password"
        required
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        placeholder="••••••••"
      />
      <Button variant="contained" size="medium" fullWidth type="submit" disabled={loading}>
        {loading ? 'Creating account…' : 'Create account'}
      </Button>
    </Stack>
  )
}

export default function SignUpPage() {
  return (
    <AuthPageLayout
      title="Create your account"
      subtitle="You’ll receive a verification code by email when an address is provided (SMTP must be configured on the server)."
      heroTitle="Join thousands growing with Business OS"
      heroSubtitle="Onboard your team, list offers, and give customers a smooth experience — without juggling five different tools."
    >
      <SignUpForm />
      <Box sx={{ mt: 1.5, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" fontWeight={700} underline="hover">
            Sign in
          </Link>
        </Typography>
      </Box>
    </AuthPageLayout>
  )
}
