/**
 * Platform auth — Sanctum personal access tokens (Bearer).
 * @see server/api-documentations/API-REFERENCE.md
 */

import { apiUrl } from './client'

const TOKEN_KEY = 'tyb_platform_token'

async function parseJsonResponse(res) {
  const text = await res.text()
  if (!text) return {}
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY)
}

export function setStoredToken(token, rememberMe) {
  clearStoredToken()
  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem(TOKEN_KEY, token)
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(TOKEN_KEY)
}

/** Where to send the user after login/register based on `users.platform_role`. */
export function defaultPathForPlatformRole(platformRole) {
  switch (platformRole) {
    case 'admin':
      return '/admin'
    case 'business_owner':
      return '/business'
    case 'customer':
      return '/customer'
    default:
      return '/'
  }
}

async function postAuth(path, body) {
  const res = await fetch(apiUrl(path), {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  const json = await parseJsonResponse(res)
  if (!res.ok || json.success === false) {
    throw new Error(json.error || `Request failed (${res.status})`)
  }
  return json.data
}

export function login({ email, phone, password, rememberMe, major, deviceType, fcmToken }) {
  const body = { password }
  if (email) body.email = email
  if (phone) body.phone = phone
  if (major) body.major = major
  if (deviceType) body.deviceType = deviceType
  if (fcmToken) body.fcmToken = fcmToken
  return postAuth('/api/v1/auth/login', body).then((data) => {
    if (data?.token) {
      setStoredToken(data.token, !!rememberMe)
    }
    return data
  })
}

export function register({ name, email, phone, password, fcmToken }) {
  const body = { name, password }
  if (email) body.email = email
  if (phone) body.phone = phone
  if (fcmToken) body.fcmToken = fcmToken
  return postAuth('/api/v1/auth/register', body).then((data) => {
    if (data?.token) {
      setStoredToken(data.token, true)
    }
    return data
  })
}

export async function logout() {
  const token = getStoredToken()
  if (!token) return
  try {
    await fetch(apiUrl('/api/v1/auth/logout'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
  } finally {
    clearStoredToken()
  }
}

export async function me() {
  const token = getStoredToken()
  if (!token) return null
  const res = await fetch(apiUrl('/api/v1/auth/me'), {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
  const json = await parseJsonResponse(res)
  if (!res.ok || json.success === false) {
    clearStoredToken()
    return null
  }
  return json.data?.user ?? null
}

export function forgotPassword({ email }) {
  return postAuth('/api/v1/auth/forgot-password', { email })
}

export function confirmForgotPassword({ email, code, otp, password, passwordConfirmation }) {
  const body = { email, password }
  if (code != null && code !== '') body.code = code
  if (otp != null && otp !== '') body.otp = otp
  if (passwordConfirmation != null) body.passwordConfirmation = passwordConfirmation
  return postAuth('/api/v1/auth/confirm-forgot-password', body)
}
