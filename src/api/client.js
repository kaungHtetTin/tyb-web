/**
 * Platform API — uses Vite dev proxy `/api` → Laravel (see vite.config.js).
 * Production: set VITE_API_BASE_URL to your API origin, or serve SPA behind same host.
 */

const base =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || ''

export function apiUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}

export async function getHealth() {
  const res = await fetch(apiUrl('/api/v1/health'))
  if (!res.ok) {
    throw new Error(`Health check failed (${res.status})`)
  }
  return res.json()
}
