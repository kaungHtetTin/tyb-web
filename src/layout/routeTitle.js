/** Normalize pathname for map lookup (no trailing slash, except root). */
export function normalizePathname(pathname) {
  if (!pathname) return '/'
  const t = pathname.replace(/\/$/, '')
  return t === '' ? '/' : t
}

/**
 * Resolve page title from a record keyed by normalized paths.
 * `BrowserRouter` does not support `useMatches().handle`; use this instead.
 */
export function titleForPath(pathname, titlesByPath) {
  return titlesByPath[normalizePathname(pathname)] ?? ''
}
