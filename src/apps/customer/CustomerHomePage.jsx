import { Box, Stack, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'

export default function CustomerHomePage() {
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
        <ShoppingBagOutlinedIcon color="primary" fontSize="small" />
        <Typography variant="body2" color="text.secondary">
          Browse offers, track orders, and manage your profile. Content here is placeholder until customer APIs are
          connected.
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" component="div">
        Use the drawer to open Discover, Orders, Account, and Help. Routes live under{' '}
        <Box component="code" sx={{ bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5, fontSize: '0.75rem' }}>
          /customer
        </Box>
        .
      </Typography>
    </Stack>
  )
}
