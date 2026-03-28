# Business OS — UI documentation

This client uses **Material UI (MUI)** with a **compact, dense** visual system. All defaults lean toward smaller type, tighter padding, and `small`-sized controls unless you opt out.

---

## Source of truth

| Item | Location |
|------|----------|
| Theme (density, typography, component defaults) | `src/theme.js` |
| Global baseline | `src/main.jsx` (`CssBaseline`) |
| Shared shell (drawer + app bar + main) | `src/layout/AppShell.jsx` |
| Platform shell (Home, UI showcase) | `src/layout/AppLayout.jsx` → uses `AppShell` |
| **Platform admin** shell + nav | `src/layout/AdminLayout.jsx` → routes under `src/platform/admin/` |
| **Business hub** (all businesses + shared tools) | `src/layout/BusinessHubLayout.jsx` → `src/modules/business-hub/` (`/business/*`) |
| **Retail operator** (owner / staff) shell + nav | `src/layout/RetailOperatorLayout.jsx` → `src/modules/retail/operator/` |
| **Retail consumer** (Phase 2) shell + nav | `src/layout/RetailConsumerLayout.jsx` → `src/modules/retail/consumer/` |
| Shared placeholders | `src/shared/` |
| Auth split layout (login / signup / forgot password) | `src/layout/AuthPageLayout.jsx` |
| Component gallery / reference | `/showcase` → `src/pages/ShowcasePage.jsx` |

Folder layout matches **`specifications/PROJECT_SPECIFICATION.md`**: **Platform** UI (`platform/admin`), **Business hub** (`modules/business-hub`) for multi-business + shared features, and **Retail module** UI (`modules/retail/...`). **`/retail/*`** is day-to-day POS; **`/customer/*`** is the consumer shell (post-GA). **`/business-owner/*`** redirects to **`/business`**.

---

## Design principles

1. **Dense by default** — Prefer theme defaults (`size="small"` buttons and fields, tight card padding). Use `size="medium"` only when a control needs emphasis (e.g. primary auth submit).
2. **Single theme** — Avoid one-off font sizes; extend `appTheme` or use MUI `variant` (`body2`, `caption`, `subtitle2`, etc.).
3. **Consistent spacing** — Spacing unit is **6px** (`theme.spacing(1)` → 6px). Use `Stack spacing` with fractional steps (`1`, `1.25`, `1.5`) for rhythm.
4. **No extra chrome** — Cards use flat `variant="outlined"`; buttons use `disableElevation: true` by default.

---

## Theme tokens

### Spacing

- `spacing` factor: **6** (each unit = 6px). Example: `spacing(2)` = 12px, `spacing(3)` = 18px.

### Typography (summary)

| Variant | Typical use |
|---------|-------------|
| `h4`–`h6` | Page titles inside layouts, section headings |
| `subtitle1` / `subtitle2` | Card titles, nav brand |
| `body1` / `body2` | Body copy, descriptions |
| `caption` | Meta, labels, fine print |
| `overline` | Drawer / section labels (if used) |

Base body size is **~13px** (`0.8125rem`). Headings are scaled down versus Material’s default for a denser UI.

### Shape

- **Border radius:** 8px (`theme.shape.borderRadius`).

### Palette

- **Primary:** `#1565c0`
- **Secondary:** `#00838f`
- **Background default:** `#f0f3f7`

---

## Component defaults (high level)

These are set in `theme.js` `components` overrides. Override locally only when necessary.

| Area | Default behavior |
|------|------------------|
| **Button** | `size="small"`, no elevation, compact min-heights; `textTransform: none` via `typography.button` |
| **TextField / Select / FormControl** | `size="small"`, `margin="dense"` where applicable |
| **IconButton** | `size="small"` |
| **Card / CardHeader / CardContent** | Reduced padding; header uses `subtitle1` + `caption` subheader |
| **List / ListItemButton** | Dense lists; narrow list icon column (32px) |
| **Chip** | `size="small"`, height ~22px |
| **Alert** | Tighter padding, smaller text |
| **Tabs / Tab** | Shorter tab bar, smaller tab labels |
| **Dialog** | Tighter title/content/actions padding |
| **Table** | `TableCell` padding reduced; use `size="small"` on `Table` where relevant |
| **Avatar** | Default 28×28 in theme (hero-specific avatars can override `sx`) |
| **LinearProgress** | Thinner track (4px) |
| **Container** | Slightly reduced horizontal padding on small screens |

**Outlined `TextField`:** `MuiOutlinedInput` keeps **MUI’s default small padding** (`8.5px 14px`). Do not shrink horizontal padding to arbitrary values — the floating label and notch assume **14px** side padding; changing it makes the label look vertically off-center.

---

## Layout patterns

### Platform app layout (`AppLayout`)

- Same chrome as other apps via **`AppShell`** (drawer **220px**, dense toolbars).
- **Nav:** Home (`/`), UI showcase (`/showcase`).
- **App bar / drawer brand:** “Business OS” + storefront icon; **`color="primary"`** app bar.

### App layouts (`AdminLayout`, `RetailOperatorLayout`, `RetailConsumerLayout`)

- Each app has its **own drawer links** and **app bar title**.
- **Platform admin:** primary-colored app bar; nav → Home, Users, Security, Reports, Settings (under `/admin/...`).
- **Business hub:** secondary-colored app bar; nav — Overview, Account & security, Notifications, Retail (POS), Add business (`/business/...`).
- **Retail operator:** same secondary styling; nav includes **Business hub** + Retail dashboard, Products, Inventory, POS, etc. (`/retail/...`).
- **Retail consumer:** neutral (`default`) app bar; nav → Home, Discover, Orders, Account, Help (under `/customer/...`; Phase 2 / post-GA).
- Nested routes use **`useLocation()`** + **`routeTitle.js`** (pathname → heading). Layouts render **`Outlet`** and pass the title into `AppShell`.

### Auth layout (`AuthPageLayout`)

- Full viewport **split**: gradient hero (~50%) + form column (~50%).
- On small screens, hero stacks **above** the form with a shorter hero min-height.
- Form column max content width **~380px** for fields.
- Footer block: legal placeholder + “Back to home”.

### New screens

1. Use **`AppLayout`** for global platform pages; use **`AdminLayout` / `BusinessHubLayout` / `RetailOperatorLayout` / `RetailConsumerLayout`** (via `src/platform/admin/`, `src/modules/business-hub/`, `src/modules/retail/*/`); **`AuthPageLayout`** only for unauthenticated auth flows.
2. Prefer **`Stack`** with `spacing={1}`–`1.5` between blocks.
3. Use **`Card variant="outlined"`** for grouped content; avoid extra `boxShadow` unless necessary.

---

## When to break density

- **Marketing / landing** pages that need larger type (override `Typography` `fontSize` locally).
- **Touch-first** contexts: temporarily set `size="medium"` or `size="large"` on primary actions.
- **Accessibility**: if text fails contrast or WCAG size guidelines, increase variant or spacing **in the theme** so fixes stay global.

---

## Reference

- **Live gallery:** open **`/showcase`** in the app after `npm run dev`.
- **API contracts** (auth, roles): `api-documentations/API-REFERENCE.md`

---

## Changing the system later

1. Adjust **`src/theme.js`** first (spacing unit, typography, or component overrides).
2. Re-check **`/showcase`** and auth pages.
3. Avoid scattering `fontSize` / `px` padding across pages unless necessary.
