import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import PeopleIcon from '@mui/icons-material/People'
import SecurityIcon from '@mui/icons-material/Security'
import AssessmentIcon from '@mui/icons-material/Assessment'
import GavelIcon from '@mui/icons-material/Gavel'
import SettingsIcon from '@mui/icons-material/Settings'
const metrics = [
  { label: 'Active users', value: '—', hint: 'Connect API' },
  { label: 'Pending reviews', value: '—', hint: 'Moderation queue' },
  { label: 'System events (24h)', value: '—', hint: 'Audit stream' },
]

const quickActions = [
  { icon: PeopleIcon, primary: 'Users & roles', secondary: 'Search, invite, assign platform roles' },
  { icon: SecurityIcon, primary: 'Security & sessions', secondary: 'Tokens, devices, lockouts' },
  { icon: GavelIcon, primary: 'Compliance & audit', secondary: 'Exports, activity logs' },
  { icon: SettingsIcon, primary: 'Platform settings', secondary: 'Feature flags, integrations' },
]

export default function AdminHomePage() {
  return (
    <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
          <AdminPanelSettingsIcon color="primary" fontSize="small" />
          <Typography variant="body2" color="text.secondary">
            Platform administration — monitor usage, manage access, and review activity. Data below is placeholder until
            admin APIs are wired.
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
            title="Quick actions"
            subheader="Shortcuts for common admin workflows"
            sx={{ py: 1, '& .MuiCardHeader-subheader': { mt: 0 } }}
            action={<Chip label="Placeholder" size="small" variant="outlined" />}
          />
          <CardContent sx={{ pt: 0 }}>
            <List dense disablePadding>
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                <ListItem key={action.primary} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton disabled sx={{ borderRadius: 1, py: 0.75 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary={action.primary}
                      secondary={action.secondary}
                      primaryTypographyProps={{ fontWeight: 600 }}
                    />
                  </ListItemButton>
                </ListItem>
                )
              })}
            </List>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent sx={{ py: 1.25, '&:last-child': { pb: 1.25 } }}>
            <Stack direction="row" spacing={1} alignItems="flex-start">
              <AssessmentIcon color="action" fontSize="small" sx={{ mt: 0.25 }} />
              <Box>
                <Typography variant="caption" fontWeight={600} color="text.secondary" display="block" gutterBottom>
                  Reports
                </Typography>
                <Typography variant="body2" color="text.secondary" component="div">
                  Usage dashboards and exports will live here. Route under{' '}
                  <Box component="code" sx={{ bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5, fontSize: '0.75rem' }}>
                    /admin
                  </Box>{' '}
                  as modules are added.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
    </Stack>
  )
}
