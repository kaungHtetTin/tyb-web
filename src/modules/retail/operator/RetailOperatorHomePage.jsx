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
import StorefrontIcon from '@mui/icons-material/Storefront'
import CategoryIcon from '@mui/icons-material/Category'
import LayersIcon from '@mui/icons-material/Layers'
import PointOfSaleIcon from '@mui/icons-material/PointOfSale'
import AssessmentIcon from '@mui/icons-material/Assessment'

const metrics = [
  { label: "Today's sales", value: '—', hint: 'Connect Retail API' },
  { label: 'Recent transactions', value: '—', hint: 'Last 24h' },
  { label: 'Low-stock alerts', value: '—', hint: 'Rules TBD' },
]

export default function RetailOperatorHomePage() {
  return (
    <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
          <StorefrontIcon color="primary" fontSize="small" />
          <Typography variant="body2" color="text.secondary">
            Retail operator workspace (owner & staff) — catalog, inventory, POS, and receipts. Metrics are placeholders
            until{' '}
            <Box component="code" sx={{ fontSize: '0.75rem' }}>
              /api/v1/retail
            </Box>{' '}
            is wired.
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
            title="Run the shop"
            subheader="Jump into common retail tasks"
            sx={{ py: 1, '& .MuiCardHeader-subheader': { mt: 0 } }}
            action={<Chip label="Placeholder" size="small" variant="outlined" />}
          />
          <CardContent sx={{ pt: 0 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="outlined" size="small" startIcon={<CategoryIcon />} disabled>
                Products
              </Button>
              <Button variant="outlined" size="small" startIcon={<LayersIcon />} disabled>
                Inventory
              </Button>
              <Button variant="outlined" size="small" startIcon={<PointOfSaleIcon />} disabled>
                New sale
              </Button>
              <Button variant="outlined" size="small" startIcon={<AssessmentIcon />} disabled>
                Reports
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
                    /retail
                  </Box>{' '}
                  for products, POS, stock, and receipts. This dashboard stays at the index route.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
    </Stack>
  )
}
