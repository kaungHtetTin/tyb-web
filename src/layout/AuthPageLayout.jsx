import { Box, Container, Link, Typography } from '@mui/material'
import StorefrontIcon from '@mui/icons-material/Storefront'
import { Link as RouterLink } from 'react-router-dom'

/**
 * Split auth shell — compact padding; hero + form. No app drawer.
 */
export default function AuthPageLayout({ title, subtitle, heroTitle, heroSubtitle, children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          flex: { md: '1 1 50%' },
          minHeight: { xs: 160, sm: 200, md: 'auto' },
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2.5, md: 5 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: 'primary.contrastText',
          overflow: 'hidden',
          background: (theme) =>
            `linear-gradient(155deg, ${theme.palette.primary.dark} 0%, #0d3d82 42%, #006064 100%)`,
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.35,
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(255,255,255,0.25) 0%, transparent 45%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.12) 0%, transparent 40%)
            `,
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: '8%',
            right: '-8%',
            width: { xs: 140, md: 260 },
            height: { xs: 140, md: 260 },
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.06)',
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            bottom: '-12%',
            left: '-6%',
            width: { xs: 180, md: 300 },
            height: { xs: 180, md: 300 },
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 420 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              mb: { xs: 1.5, md: 2.5 },
              textDecoration: 'none',
              color: 'inherit',
              opacity: 0.95,
              '&:hover': { opacity: 1 },
            }}
          >
            <StorefrontIcon sx={{ fontSize: 22 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
              Business OS
            </Typography>
          </Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              mb: 1,
              fontSize: { xs: '1.15rem', sm: '1.25rem', md: '1.35rem' },
            }}
          >
            {heroTitle}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.92,
              lineHeight: 1.55,
              fontSize: { md: '0.8125rem' },
            }}
          >
            {heroSubtitle}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flex: { md: '1 1 50%' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          bgcolor: 'background.paper',
          minHeight: { md: '100vh' },
          borderLeft: { md: 1 },
          borderColor: { md: 'divider' },
        }}
      >
        <Container
          maxWidth="sm"
          sx={{
            py: { xs: 2.5, md: 4 },
            px: { xs: 2, sm: 3 },
          }}
        >
          <Typography variant="h5" component="h2" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.5 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
              {subtitle}
            </Typography>
          )}
          <Box sx={{ maxWidth: 380 }}>{children}</Box>

          <Box sx={{ mt: 2.5, pt: 1.5, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary" component="p" sx={{ lineHeight: 1.5 }}>
              By continuing, you agree to placeholder terms. Wire authentication to{' '}
              <Box component="code" sx={{ bgcolor: 'action.hover', px: 0.5, py: 0.125, borderRadius: 0.5 }}>
                /api/v1/...
              </Box>{' '}
              when your backend is ready.
            </Typography>
            <Link
              component={RouterLink}
              to="/"
              variant="body2"
              sx={{ mt: 1, display: 'inline-block', fontWeight: 600, fontSize: '0.8125rem' }}
            >
              ← Back to home
            </Link>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
