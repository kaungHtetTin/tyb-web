import { useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Link as RouterLink, Navigate, useSearchParams } from 'react-router-dom'
import AuthPageLayout from '../layout/AuthPageLayout'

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

function SignInForm() {
  const [rememberMe, setRememberMe] = useState(false)
  const [signInAsBusinessOwner, setSignInAsBusinessOwner] = useState(false)

  return (
    <Stack spacing={1.25} component="form" onSubmit={(e) => e.preventDefault()} noValidate>
      <TextField label="Email" type="email" fullWidth autoComplete="email" disabled placeholder="you@company.com" />
      <TextField
        label="Password"
        type="password"
        fullWidth
        autoComplete="current-password"
        disabled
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

      <FormControlLabel
        sx={{
          ...compactLabelSx,
          alignItems: 'flex-start',
          mt: -0.25,
        }}
        control={
          <Checkbox
            size="small"
            sx={{ ...compactCheckboxSx, alignSelf: 'flex-start', mt: 0.125 }}
            checked={signInAsBusinessOwner}
            onChange={(e) => setSignInAsBusinessOwner(e.target.checked)}
            color="primary"
          />
        }
        label="Sign in as business owner"
      />

      <Button variant="contained" size="medium" fullWidth disabled>
        Sign in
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
      subtitle="Use your work email and password. Fields stay disabled until Platform auth is connected."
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
