# ChurchSaaS (Multilingual SaaS for Churches)

## System architecture overview
- **Frontend:** React + Tailwind (CDN build) served as static files; PWA-ready layout with modular views per role (Super Admin, Church Admin, Member).
- **Backend:** Node.js + Express API-first design with JWT auth, RBAC middleware, multi-tenant resolution via subdomain or `X-Tenant` header; modular routers for auth, members, attendance, finance, events, communications, media, billing, and settings.
- **Database:** PostgreSQL using schema-per-tenant provisioning; background job to create schema, seed roles, and attach tenant metadata. Shared `public` schema for global SaaS tables (plans, subscriptions, tenants, users, marketplace add-ons).
- **Integrations:** Stripe for cards/subscriptions, Pix for local payments, SendGrid for email, WhatsApp Cloud API for messaging. Webhooks handled at `/api/webhooks` with tenant resolution.
- **Deployment:** Hostinger Horizons with CI/CD. Environment variables managed via `.env`. Reverse proxy provides TLS and subdomain routing.

## Database schema (SQL)
See `docs/schema.sql` for full DDL including:
- `public.tenants`, `public.users`, `public.plans`, `public.subscriptions`, `public.addons`
- Tenant schema tables (`members`, `attendance`, `events`, `groups`, `donations`, `transactions`, `volunteers`, `communications`, `media_assets`, `settings`)
- RBAC tables (`roles`, `permissions`, `role_permissions`, `user_roles`)
- Billing & audit (`invoices`, `payment_intents`, `audit_logs`)

## Backend code (Node.js)
Key files:
- `backend/server.js` – Express app wiring routes, docs, health, webhooks.
- `backend/src/config/database.js` – PostgreSQL pool and helper to create tenant schema.
- `backend/src/middleware/auth.js` – JWT verification and role guard.
- `backend/src/middleware/tenant.js` – tenant resolver from host/header and schema setter.
- `backend/src/routes/*.js` – Modular routers for auth, members, finance, events, groups, volunteers, communications, media, billing, onboarding, and admin.

## Frontend code (React + Tailwind)
- `frontend/index.html` – React SPA with Tailwind CDN, role-aware navigation, KPI dashboard, onboarding wizard, and module views (members, finance, events, groups, volunteers, communications, media, billing, settings, super admin).
- `frontend/js/app.js` – Components, router-like state machine, translation loader, forms, dashboards.
- `frontend/css/tailwind.css` – Placeholder for custom styles (using CDN base utilities).

## API documentation
- `docs/api.md` – Endpoint reference, auth flow, examples, and webhook contracts.

## All translation JSONs
- `translations/en.json`, `translations/pt.json`, `translations/es.json`.

## Onboarding flow HTML/CSS/JS
Implemented in `frontend/js/app.js` with a multi-step wizard for tenant provisioning, plan selection, and initial members import; rendered in `frontend/index.html`.

## Admin panel code
- Church admin views inside `frontend/js/app.js` (members, attendance, finance, events, groups, volunteers, communications, media, settings, billing).
- Backend routes under `backend/src/routes` enforce RBAC for church-level roles.

## Super admin panel code
- Super admin dashboard components (`SuperAdminDashboard` in `frontend/js/app.js`) and routes (`backend/src/routes/superAdmin.js`) for tenant management, plans, and marketplace add-ons.

## Billing system code
- Stripe + Pix integrations in `backend/src/routes/billing.js`; subscription lifecycle and invoices tables described in `docs/schema.sql`.

## WhatsApp, email, Pix, Stripe integrations
- `backend/src/routes/communications.js` uses WhatsApp Cloud and SendGrid.
- `backend/src/routes/billing.js` handles Stripe and Pix payment intents.

## Deployment guide
- `docs/deployment.md` details Hostinger setup, environment variables, database provisioning script (`backend/src/config/database.js`), SSL, and CDN configuration.
