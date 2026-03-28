import { Box, Button, Link, Stack, TextField, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'

export default function ForgotPasswordPage() {
  return (
    <AuthPageLayout
      title="Forgot password"
      subtitle="Enter the email for your account. We’ll send a reset code when the API is wired to POST /auth/forgot-password."
      heroTitle="Reset your password in a few steps"
      heroSubtitle="You’ll receive a one-time code by email to confirm it’s you — then choose a new password and get back to work."
    >
      <Stack spacing={1.25} component="form" onSubmit={(e) => e.preventDefault()} noValidate>
        <TextField
          label="Email"
          type="email"
          fullWidth
          autoComplete="email"
          disabled
          placeholder="you@company.com"
        />
        <Button variant="contained" size="medium" fullWidth disabled>
          Send reset code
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
