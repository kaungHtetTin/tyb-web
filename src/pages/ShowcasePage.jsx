import { useState } from 'react'
import {
  Alert,
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Fab,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  InputLabel,
  LinearProgress,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Slider,
  Snackbar,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import FavoriteIcon from '@mui/icons-material/Favorite'
import NavigationIcon from '@mui/icons-material/Navigation'
import PaletteIcon from '@mui/icons-material/Palette'
import { Link as RouterLink } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index} id={`showcase-tabpanel-${index}`}>
      {value === index && <Box sx={{ py: 1 }}>{children}</Box>}
    </div>
  )
}

export default function ShowcasePage() {
  const [tab, setTab] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [alignment, setAlignment] = useState('left')
  const [slider, setSlider] = useState(40)
  const [select, setSelect] = useState('one')

  return (
    <AppLayout title="UI showcase">
      <Stack spacing={1.5}>
        <Typography variant="body2" color="text.secondary" maxWidth="md">
          A living gallery of Material UI primitives used in Business OS — typography, actions, forms, feedback, and
          surfaces. Use it to align new screens with existing patterns.
        </Typography>

        <Card variant="outlined">
          <CardHeader
            avatar={
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                <PaletteIcon sx={{ fontSize: 18 }} />
              </Avatar>
            }
            title="Typography"
            subheader="Scale and hierarchy"
          />
          <CardContent>
            <Stack spacing={1}>
              <Typography variant="h3" component="h2" sx={{ fontWeight: 700 }}>
                Display heading
              </Typography>
              <Typography variant="h5" component="h3">
                Section title
              </Typography>
              <Typography variant="body1">
                Body copy for paragraphs and descriptions. Keep line length comfortable for reading.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Secondary text for hints, captions, and de-emphasized content.
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Caption · metadata · timestamps
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Buttons & toggles" subheader="Actions and toolbars" />
          <CardContent>
            <Stack spacing={1.25} alignItems="flex-start">
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Button variant="contained">Primary</Button>
                <Button variant="outlined" color="secondary">
                  Secondary
                </Button>
                <Button variant="text">Text</Button>
                <Button variant="contained" disabled>
                  Disabled
                </Button>
                <Button variant="contained" startIcon={<AddIcon />}>
                  With icon
                </Button>
              </Stack>
              <ButtonGroup variant="outlined" aria-label="segmented control">
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>
              <Stack direction="row" spacing={1} alignItems="center">
                <ToggleButtonGroup
                  value={alignment}
                  exclusive
                  onChange={(_, v) => v != null && setAlignment(v)}
                  size="small"
                >
                  <ToggleButton value="left">Left</ToggleButton>
                  <ToggleButton value="center">Center</ToggleButton>
                  <ToggleButton value="right">Right</ToggleButton>
                </ToggleButtonGroup>
                <Tooltip title="Delete">
                  <IconButton aria-label="delete" color="error">
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Fab color="secondary" size="small" aria-label="fab example">
                <NavigationIcon />
              </Fab>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Forms" subheader="Inputs and selection" />
          <CardContent>
            <Stack spacing={1.25} maxWidth={480}>
              <TextField label="Outlined" placeholder="Type something" fullWidth />
              <TextField label="Filled" variant="filled" fullWidth />
              <TextField label="With helper" helperText="Supporting text below the field" fullWidth />
              <FormControl fullWidth>
                <InputLabel id="showcase-select-label">Select</InputLabel>
                <Select
                  labelId="showcase-select-label"
                  value={select}
                  label="Select"
                  onChange={(e) => setSelect(e.target.value)}
                >
                  <MenuItem value="one">Option one</MenuItem>
                  <MenuItem value="two">Option two</MenuItem>
                  <MenuItem value="three">Option three</MenuItem>
                </Select>
              </FormControl>
              <FormControlLabel control={<Checkbox defaultChecked />} label="Checkbox" />
              <FormControlLabel control={<Switch defaultChecked />} label="Switch" />
              <FormControl>
                <FormLabel id="showcase-radio-group">Radio group</FormLabel>
                <RadioGroup row aria-labelledby="showcase-radio-group" defaultValue="a" name="radio-buttons-group">
                  <FormControlLabel value="a" control={<Radio />} label="A" />
                  <FormControlLabel value="b" control={<Radio />} label="B" />
                </RadioGroup>
              </FormControl>
              <Box>
                <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                  Slider · {slider}
                </Typography>
                <Slider value={slider} onChange={(_, v) => setSlider(v)} valueLabelDisplay="auto" />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Feedback" subheader="Status and progress" />
          <CardContent>
            <Stack spacing={1.25}>
              <Stack spacing={0.75}>
                <Alert severity="success">Operation completed successfully.</Alert>
                <Alert severity="info">Here is some contextual information.</Alert>
                <Alert severity="warning">Please review before continuing.</Alert>
                <Alert severity="error">Something went wrong — try again.</Alert>
              </Stack>
              <Box sx={{ width: '100%' }}>
                <LinearProgress sx={{ mb: 1 }} />
                <LinearProgress variant="determinate" value={62} />
              </Box>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <CircularProgress size={22} />
                <CircularProgress size={22} color="secondary" />
              </Stack>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
                <Button variant="outlined" onClick={() => setDialogOpen(true)}>
                  Open dialog
                </Button>
                <Button variant="outlined" onClick={() => setSnackbarOpen(true)}>
                  Show snackbar
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Data & chips" subheader="Tags, avatars, and tables" />
          <CardContent>
            <Stack spacing={1.25}>
              <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                <Chip label="Default" />
                <Chip label="Primary" color="primary" />
                <Chip label="Success" color="success" />
                <Chip label="Deletable" onDelete={() => {}} />
                <Chip icon={<FavoriteIcon />} label="With icon" variant="outlined" />
              </Stack>
              <List dense sx={{ bgcolor: 'background.paper', borderRadius: 1, border: 1, borderColor: 'divider' }}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'secondary.main' }}>A</Avatar>
                  </ListItemAvatar>
                  <ListItemText primary="Alex Morgan" secondary="Product · Online" />
                </ListItem>
                <Divider component="li" variant="inset" />
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.light' }}>B</Avatar>
                  </ListItemAvatar>
                  <ListItemText primary="Bailey Chen" secondary="Engineering" />
                </ListItem>
              </List>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell align="right">Role</TableCell>
                      <TableCell align="right">Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Northwind LLC</TableCell>
                      <TableCell align="right">Partner</TableCell>
                      <TableCell align="right">
                        <Chip label="Active" size="small" color="success" />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Contoso Ltd</TableCell>
                      <TableCell align="right">Customer</TableCell>
                      <TableCell align="right">
                        <Chip label="Pending" size="small" color="warning" />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Box>
                <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                  Skeleton loaders
                </Typography>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <Skeleton variant="circular" width={32} height={32} />
                  <Stack spacing={0.25} flex={1}>
                    <Skeleton variant="text" sx={{ fontSize: '0.875rem' }} width="60%" />
                    <Skeleton variant="text" sx={{ fontSize: '0.75rem' }} width="40%" />
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardHeader title="Navigation" subheader="Tabs and breadcrumbs" />
          <CardContent>
            <Stack spacing={1.25}>
              <Breadcrumbs aria-label="breadcrumb">
                <Link component={RouterLink} to="/" underline="hover" color="inherit">
                  Home
                </Link>
                <Typography color="text.primary">UI showcase</Typography>
              </Breadcrumbs>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="showcase tabs">
                  <Tab label="Overview" />
                  <Tab label="Details" />
                  <Tab label="Activity" />
                </Tabs>
              </Box>
              <TabPanel value={tab} index={0}>
                <Typography variant="body2" color="text.secondary">
                  First panel — high-level summary and KPIs.
                </Typography>
              </TabPanel>
              <TabPanel value={tab} index={1}>
                <Typography variant="body2" color="text.secondary">
                  Second panel — extended metadata and settings.
                </Typography>
              </TabPanel>
              <TabPanel value={tab} index={2}>
                <Typography variant="body2" color="text.secondary">
                  Third panel — recent events and audit trail.
                </Typography>
              </TabPanel>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Example dialog</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Dialogs work well for confirmations, short forms, and focused tasks without leaving the page.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setDialogOpen(false)}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        message="Snackbar — lightweight transient feedback"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </AppLayout>
  )
}
