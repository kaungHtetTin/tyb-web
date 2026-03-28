/** Default profile / account route by platform role (API `platformRole` on user). */
export function profilePathForUser(user) {
  if (!user) return '/login'
  const role = user.platformRole ?? user.platform_role
  switch (role) {
    case 'admin':
      return '/admin/settings'
    case 'business_owner':
      return '/business/account'
    case 'customer':
      return '/customer/account'
    default:
      return '/customer/account'
  }
}

export function userInitials(name, email) {
  const s = (name || email || '?').trim()
  const parts = s.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  return s.slice(0, 2).toUpperCase()
}
