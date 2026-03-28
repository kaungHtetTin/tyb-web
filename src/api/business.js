/**
 * Platform businesses API (memberships, registration).
 * @see server/api-documentations/API-REFERENCE.md
 */

import { apiUrl } from './client'
import { getStoredToken } from './auth'

async function parseJsonResponse(res) {
  const text = await res.text()
  if (!text) return {}
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}

function authHeaders() {
  const token = getStoredToken()
  if (!token) {
    throw new Error('Not signed in.')
  }
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

/** List businesses the current user belongs to. */
export async function listBusinesses() {
  const res = await fetch(apiUrl('/api/v1/businesses'), {
    headers: authHeaders(),
  })
  const json = await parseJsonResponse(res)
  if (!res.ok || json.success === false) {
    throw new Error(json.error || `Request failed (${res.status})`)
  }
  return json.data
}

/**
 * Register a new business; caller becomes owner. Enables Retail by default.
 * @param {object} body — { name, contact_phone?, contact_email?, enable_retail? }
 */
export async function registerBusiness(body) {
  const res = await fetch(apiUrl('/api/v1/businesses'), {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(body),
  })
  const json = await parseJsonResponse(res)
  if (!res.ok || json.success === false) {
    throw new Error(json.error || `Request failed (${res.status})`)
  }
  return json.data
}
