import { Stack, Typography } from '@mui/material'

/** Generic stub body for app sub-routes before real screens exist. */
export default function AppPlaceholderPage({ title, subtitle }) {
  return (
    <Stack spacing={1}>
      {title ? (
        <Typography variant="subtitle2" fontWeight={700}>
          {title}
        </Typography>
      ) : null}
      {subtitle ? (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      ) : null}
      <Typography variant="body2" color="text.secondary">
        This screen is a placeholder. Wire data and actions when the feature is ready.
      </Typography>
    </Stack>
  )
}
