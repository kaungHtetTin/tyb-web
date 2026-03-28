import { useState } from 'react'
import { Alert, Box, Button, Link, Stack, TextField, Typography } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'
import { confirmForgotPassword, forgotPassword } from '../api/auth'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [info, setInfo] = useState(null)

  async function sendCode(e) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    const em = email.trim()
    if (!em) {
      setError('Enter your email.')
      return
    }
    setLoading(true)
    try {
      await forgotPassword({ email: em })
      setInfo('If an account exists for that email, we sent a reset code.')
      setStep(2)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.')
    } finally {
      setLoading(false)
    }
  }

  async function resetPassword(e) {
    e.preventDefault()
    setError(null)
    setInfo(null)
    const em = email.trim()
    if (!em || !code.trim() || !password) {
      setError('Email, code, and new password are required.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== passwordConfirmation) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      await confirmForgotPassword({
        email: em,
        code: code.trim(),
        password,
        passwordConfirmation: password,
      })
      setInfo('Password updated. You can sign in with your new password.')
      setTimeout(() => navigate('/login', { replace: true }), 1200)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthPageLayout
      title="Forgot password"
      subtitle="We email a one-time code. Configure SMTP in the server .env for delivery."
      heroTitle="Reset your password in a few steps"
      heroSubtitle="You’ll receive a one-time code by email to confirm it’s you — then choose a new password and get back to work."
    >
      <Stack spacing={1.25} component="form" onSubmit={step === 1 ? sendCode : resetPassword} noValidate>
        {error && (
          <Alert severity="error" sx={{ py: 0.25 }}>
            {error}
          </Alert>
        )}
        {info && (
          <Alert severity="success" sx={{ py: 0.25 }}>
            {info}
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
        {step === 2 && (
          <>
            <TextField
              label="Reset code"
              fullWidth
              autoComplete="one-time-code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code from email"
            />
            <TextField
              label="New password"
              type="password"
              fullWidth
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              label="Confirm new password"
              type="password"
              fullWidth
              autoComplete="new-password"
              required
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
            />
          </>
        )}
        <Button variant="contained" size="medium" fullWidth type="submit" disabled={loading}>
          {loading ? 'Please wait…' : step === 1 ? 'Send reset code' : 'Set new password'}
        </Button>
      </Stack>
      <Box sx={{ mt: 1.5, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Remember your password?{' '}
          <Link component={RouterLink} to="/login" fontWeight={700} underline="hover">
            Sign in
          </Link>
        </Typography>
      </Box>
    </AuthPageLayout>
  )
}
