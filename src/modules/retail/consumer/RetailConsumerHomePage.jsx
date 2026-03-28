import { Box, Button, Stack, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { Link as RouterLink } from 'react-router-dom'

export default function RetailConsumerHomePage() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
        <ShoppingBagOutlinedIcon color="primary" fontSize="small" />
        <Typography variant="body2" color="text.secondary">
          Browse catalog and track orders (consumer-facing Retail). Placeholder until Retail consumer APIs ship; default
          scope is post-GA per project spec.
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" component="div">
        Use the drawer for Discover, Orders, Account, and Help. Routes live under{' '}
        <Box component="code" sx={{ bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5, fontSize: '0.75rem' }}>
          /customer
        </Box>
        .
      </Typography>
      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
          Run a business on the platform? Sign in, then complete business registration.
        </Typography>
        <Button component={RouterLink} to="/register-business" variant="outlined" size="small">
          Register a business
        </Button>
      </Box>
    </Stack>
  )
}
