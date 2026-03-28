import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import StorefrontIcon from '@mui/icons-material/Storefront'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import GroupIcon from '@mui/icons-material/Group'
import BarChartIcon from '@mui/icons-material/BarChart'
const metrics = [
  { label: 'Open orders', value: '—', hint: 'Today' },
  { label: 'Revenue (period)', value: '—', hint: 'Placeholder' },
  { label: 'Active customers', value: '—', hint: 'Last 30 days' },
]

export default function BusinessOwnerHomePage() {
  return (
    <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
          <BusinessCenterIcon color="primary" fontSize="small" />
          <Typography variant="body2" color="text.secondary">
            Your merchant workspace — offers, storefront, and team. Metrics are placeholders until business APIs are
            connected.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 1.5,
          }}
        >
          {metrics.map((m) => (
            <Card key={m.label} variant="outlined">
              <CardContent sx={{ py: 1.25, '&:last-child': { pb: 1.25 } }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" gutterBottom>
                  {m.label}
                </Typography>
                <Typography variant="h6" component="p" sx={{ fontWeight: 700, mb: 0.25 }}>
                  {m.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {m.hint}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Card variant="outlined">
          <CardHeader
            title="Run your business"
            subheader="Jump into common tasks"
            sx={{ py: 1, '& .MuiCardHeader-subheader': { mt: 0 } }}
            action={<Chip label="Placeholder" size="small" variant="outlined" />}
          />
          <CardContent sx={{ pt: 0 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="outlined" size="small" startIcon={<StorefrontIcon />} disabled>
                Storefront
              </Button>
              <Button variant="outlined" size="small" startIcon={<LocalOfferIcon />} disabled>
                Offers
              </Button>
              <Button variant="outlined" size="small" startIcon={<GroupIcon />} disabled>
                Staff
              </Button>
              <Button variant="outlined" size="small" startIcon={<BarChartIcon />} disabled>
                Analytics
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent sx={{ py: 1.25, '&:last-child': { pb: 1.25 } }}>
            <Stack direction="row" spacing={1} alignItems="flex-start">
              <StorefrontIcon color="action" fontSize="small" sx={{ mt: 0.25 }} />
              <Box>
                <Typography variant="caption" fontWeight={600} color="text.secondary" display="block" gutterBottom>
                  Next steps
                </Typography>
                <Typography variant="body2" color="text.secondary" component="div">
                  Add nested routes under{' '}
                  <Box component="code" sx={{ bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5, fontSize: '0.75rem' }}>
                    /business-owner
                  </Box>{' '}
                  for catalog, orders, and payouts. This home view stays at the index route.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
    </Stack>
  )
}
