import { Box, Button, Link, Stack, TextField, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'

function SignUpForm() {
  return (
    <Stack spacing={1.25} component="form" onSubmit={(e) => e.preventDefault()} noValidate>
      <TextField label="Full name" fullWidth autoComplete="name" disabled placeholder="Jane Doe" />
      <TextField label="Email" type="email" fullWidth autoComplete="email" disabled placeholder="you@company.com" />
      <TextField
        label="Password"
        type="password"
        fullWidth
        autoComplete="new-password"
        disabled
        placeholder="••••••••"
      />
      <TextField
        label="Confirm password"
        type="password"
        fullWidth
        autoComplete="new-password"
        disabled
        placeholder="••••••••"
      />
      <Button variant="contained" size="medium" fullWidth disabled>
        Create account
      </Button>
    </Stack>
  )
}

export default function SignUpPage() {
  return (
    <AuthPageLayout
      title="Create your account"
      subtitle="Start with a few details. You’ll connect real authentication when the API is ready."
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
