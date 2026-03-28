# API reference

All paths are relative to **`/api`**. Example: `POST /auth/login` → `POST {base}/api/auth/login`.

---

## Conventions

| Column | Meaning |
|--------|---------|
| **Auth** | **Public** = no `Authorization` header. **Bearer** = `Authorization: Bearer <token>`. |

User object in JSON responses (`user` / `GET /user`) uses these fields where applicable:

| Field | Type | Notes |
|-------|------|--------|
| `id` | string | User id |
| `name` | string | Display name |
| `email` | string | May be empty if phone-only |
| `phone` | string | Normalized digits where stored |
| `image` | string | URL or path |
| `emailVerified` | boolean | From `email_verified_at` |
| `platformRole` | string | `admin`, `business_owner`, or `customer` (in `login` / `register` / `me` payloads) |

The raw **`GET /user`** response uses the Eloquent model shape, including **`platform_role`** (snake_case) on the user record.

---

## Role-based API (Bearer + matching `platform_role`)

These routes require `Authorization: Bearer <token>` and a user whose `platform_role` matches the group. Otherwise the API returns **403** with `"error": "Forbidden"`.

| Prefix | Required `users.platform_role` |
|--------|--------------------------------|
| `/admin/v1/*` | `admin` |
| `/business-owner/v1/*` | `business_owner` |
| `/customer/v1/*` | `customer` |

### `GET /admin/v1/ping`

Smoke test for the admin API surface.

**Auth:** Bearer, role `admin`

**Success `200`**

```json
{
  "success": true,
  "data": { "group": "admin" }
}
```

### `GET /business-owner/v1/ping`

**Auth:** Bearer, role `business_owner`

**Success `200`:** `data.group` is `"business_owner"`.

### `GET /customer/v1/ping`

**Auth:** Bearer, role `customer`

**Success `200`:** `data.group` is `"customer"`.

---

## Public endpoints

### `GET /v1/health`

Liveness / version probe.

**Auth:** Public

**Response `200`**

```json
{
  "status": "ok",
  "service": "platform-api",
  "version": "1"
}
```

---

### `POST /auth/login`

Sign in with **email or phone** and password. Returns a Sanctum token.

**Auth:** Public

**Body (JSON)**

| Field | Required | Rules |
|-------|----------|--------|
| `password` | Yes | string |
| `email` | One of email / phone | nullable, email format |
| `phone` | One of email / phone | nullable, `[\d\s+\-]{6,32}` |
| `major` | No | string, max 64 (used in token name) |
| `deviceType` | No | string, max 32 (default `mobile` in token name) |
| `fcmToken` | No | string, max 500; if set, stored on user |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "token": "<sanctum-plain-text-token>",
    "user": { "id": "", "name": "", "email": "", "phone": "", "image": "", "emailVerified": false, "platformRole": "customer" }
  }
}
```

**Errors**

| Status | Typical `error` |
|--------|-----------------|
| 400 | Validation message; missing both email and phone |
| 401 | Incorrect password |
| 404 | Account not found |

---

### `POST /auth/register`

Create an account. At least one of **email** or **phone** is required.

**Auth:** Public

**Body (JSON)**

| Field | Required | Rules |
|-------|----------|--------|
| `name` | Yes | string, max 100, cannot be digits-only |
| `password` | Yes | string, 6–256 chars |
| `email` | One of email / phone | nullable, unique (case-insensitive) |
| `phone` | One of email / phone | nullable; normalized; min 6 digits if provided |
| `fcmToken` | No | string, max 500 |

If `email` is present, a verification OTP is emailed (see OTP TTL below).

**Success `200`**

Same shape as login: `token` + `user`.

**Errors**

| Status | Typical `error` |
|--------|-----------------|
| 400 | Validation; email/phone already taken; missing identifier |

---

### `POST /auth/check-account`

Check whether an email and/or phone is already registered.

**Auth:** Public

**Body (JSON)**

| Field | Required | Rules |
|-------|----------|--------|
| `email` | One of email / phone | nullable, email |
| `phone` | One of email / phone | nullable, phone pattern |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "email": {
      "value": "user@example.com",
      "isRegistered": false,
      "isAvailable": true
    },
    "phone": {
      "value": null,
      "isRegistered": false,
      "isAvailable": true
    }
  }
}
```

Only the identifiers you send are populated; the other side may stay at default null/false.

---

### `POST /auth/forgot-password`

Request a password reset **OTP** sent to email.

**Auth:** Public

**Body (JSON)**

| Field | Required |
|-------|----------|
| `email` | Yes, email |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "message": "If an account exists for that email, we sent a password reset code."
  }
}
```

**Errors**

| Status | When |
|--------|------|
| 500 | Mail could not be sent (SMTP misconfiguration) — only when user exists and sending fails |

OTP TTL: `MAIL_PASSWORD_RESET_OTP_TTL` minutes (default **15**), see `config/auth_otp.php`.

---

### `POST /auth/confirm-forgot-password`

Complete password reset with OTP and new password.

**Auth:** Public

**Body (JSON)**

| Field | Required | Rules |
|-------|----------|--------|
| `email` | Yes | email |
| `code` or `otp` | Yes (one of) | OTP from email |
| `password` | Yes | 6–256 chars |
| `passwordConfirmation` or `password_confirmation` | Must match `password` | |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "message": "Your password has been reset. You can sign in with your new password."
  }
}
```

**Note:** All existing Sanctum tokens for that user are **revoked** on success.

**Errors**

| Status | Typical `error` |
|--------|-----------------|
| 400 | Invalid or expired code; password confirmation mismatch |

---

### `POST /auth/verify-email`

Verify email with OTP (e.g. after registration).

**Auth:** Public

**Body (JSON)**

| Field | Required |
|-------|----------|
| `email` | Yes |
| `code` or `otp` | Yes (one of) |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "message": "Your email has been verified."
  }
}
```

OTP TTL: `MAIL_EMAIL_VERIFICATION_OTP_TTL` minutes (default **15**).

---

## Protected endpoints (Bearer token)

Send header: `Authorization: Bearer <token>`.

---

### `GET /auth/me`

Current user profile (wrapped in `data.user`).

**Auth:** Bearer

**Success `200`**

```json
{
  "success": true,
  "data": {
    "user": { "id": "", "name": "", "email": "", "phone": "", "image": "", "emailVerified": false, "platformRole": "customer" }
  }
}
```

---

### `POST /auth/logout`

Revokes the **current** access token only.

**Auth:** Bearer (required)

**Success `200`**

```json
{
  "success": true,
  "data": [],
  "meta": { "status": "success" }
}
```

---

### `POST /auth/reset-password`

Change password while authenticated.

**Auth:** Bearer

**Body (JSON)**

| Field | Required | Rules |
|-------|----------|--------|
| `password` | Yes | 6–256 chars |
| `oldPassword` or `currentPassword` | Yes (one of) | Must match current password |
| `passwordConfirmation` or `password_confirmation` | Must match `password` | |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "message": "Your password has been updated."
  }
}
```

---

### `POST /auth/email/resend-verification`

Send a new email verification OTP to the logged-in user’s email.

**Auth:** Bearer

**Errors**

| Status | `error` |
|--------|---------|
| 400 | No email on account |
| 400 | Already verified |
| 500 | Mail could not be sent |

**Success `200`**

```json
{
  "success": true,
  "data": {
    "message": "We sent a new verification code to your email address."
  }
}
```

---

### `GET /user`

Returns the authenticated **`User`** model as JSON (Laravel default serialization). Sensitive fields such as `password` remain hidden per `App\Models\User::$hidden`.

**Auth:** Bearer

**Success `200`:** User object (not wrapped in `success`/`data`).

---

## Authenticated `/api/v1/*` (placeholder)

Additional versioned routes may be registered under `GET/POST /api/v1/...` with the same Bearer requirement. See `routes/api.php` for the current route list.

---

## Quick test (cURL)

```bash
# Health
curl -s https://example.com/api/v1/health

# Login
curl -s -X POST https://example.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"you@example.com\",\"password\":\"secret\"}"

# Me (replace TOKEN)
curl -s https://example.com/api/auth/me \
  -H "Authorization: Bearer TOKEN" \
  -H "Accept: application/json"
```
