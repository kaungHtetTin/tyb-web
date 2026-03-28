# Platform API — Documentation

HTTP API for the platform backend. All routes are served under the **`/api`** prefix (see `RouteServiceProvider`).

## Contents

| Document | Description |
|----------|-------------|
| [API-REFERENCE.md](./API-REFERENCE.md) | Endpoints, request/response bodies, and status codes |

## Base URL

Use your app URL plus `/api`. Examples:

- Local: `http://localhost:8000/api`
- Production: `https://your-domain.com/api`

## Requests

- **Content-Type:** `application/json` for JSON bodies.
- **Accept:** `application/json` recommended.

## Authentication

Protected routes use **Laravel Sanctum** personal access tokens.

1. Obtain a token via `POST /api/auth/login` or `POST /api/auth/register`.
2. Send the token on every protected request:

```http
Authorization: Bearer <plain-text-token>
```

Email/password is supported today. Social login may be added later; new flows should issue the **same** kind of Sanctum token so clients keep using the same header.

## Platform roles

Each user has a **`platform_role`** on the `users` table: `admin`, `business_owner`, or `customer`. New registrations default to **`customer`**.

Role-specific APIs live under separate URL prefixes (all require a valid Bearer token **and** a matching role):

| Prefix | Role value | Example |
|--------|------------|---------|
| `/api/admin/v1/...` | `admin` | `GET /api/admin/v1/ping` |
| `/api/business-owner/v1/...` | `business_owner` | `GET /api/business-owner/v1/ping` |
| `/api/customer/v1/...` | `customer` | `GET /api/customer/v1/ping` |

Calling a role prefix with the wrong role returns **403** with `{ "success": false, "error": "Forbidden" }`.

Shared account routes (`/api/auth/me`, `/api/user`, etc.) stay available to any authenticated user regardless of role.

## Response shapes

### Success (most auth endpoints)

```json
{
  "success": true,
  "data": { }
}
```

### Error

```json
{
  "success": false,
  "error": "Human-readable message"
}
```

### Unauthenticated (protected route without valid token)

```json
{
  "success": false,
  "error": "Missing or invalid token"
}
```

HTTP status is typically **401** (see `App\Exceptions\Handler` for API requests).

### Forbidden (wrong platform role for a role-prefixed route)

```json
{
  "success": false,
  "error": "Forbidden"
}
```

HTTP status **403**.

### Logout

Logout returns a slightly different success envelope (includes `meta`):

```json
{
  "success": true,
  "data": [],
  "meta": { "status": "success" }
}
```

## Rate limiting

- **API group:** 60 requests per minute per IP or authenticated user (`throttle:api` in `app/Http/Kernel.php`).
- **`/api/auth/*`:** additional `throttle:60,1` on the auth route group (60 per minute per that group).

## Health check

`GET /api/v1/health` is public and requires no token. Use it for load balancers and uptime checks.

## OpenAPI

Machine-readable OpenAPI is not generated in this repo yet; [API-REFERENCE.md](./API-REFERENCE.md) is the source of truth until a spec is added.
