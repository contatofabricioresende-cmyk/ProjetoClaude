# API Documentation

Base URL: `https://api.churchsaas.example.com`
Authentication: Bearer JWT (`Authorization: Bearer <token>`), tenant via subdomain or `X-Tenant` header.

## Auth
- `POST /api/auth/register` – create user + tenant (onboarding step 1)
- `POST /api/auth/login` – email/password, returns access + refresh tokens
- `POST /api/auth/refresh` – refresh token
- `POST /api/auth/forgot` – send reset email
- `POST /api/auth/reset` – reset password

## Members
- `GET /api/members` – list members
- `POST /api/members` – create member
- `GET /api/members/:id`
- `PUT /api/members/:id`
- `DELETE /api/members/:id`
- `POST /api/members/import` – CSV/Excel upload
- `GET /api/members/export` – CSV

## Attendance
- `POST /api/attendance/checkin` – QR/manual check-in
- `GET /api/attendance/report` – date range summary

## Finance
- `GET /api/finance/summary` – KPIs (tithes, offerings)
- `POST /api/finance/donations` – record donation
- `POST /api/finance/recurring` – create recurring donation
- `GET /api/finance/transactions` – paginated list

## Events
- `GET /api/events`
- `POST /api/events`
- `PUT /api/events/:id`
- `DELETE /api/events/:id`
- `POST /api/events/:id/assign-volunteer`
- `POST /api/events/:id/remind`

## Volunteers
- `GET /api/volunteers`
- `POST /api/volunteers`
- `POST /api/volunteers/:id/notify`

## Life Groups
- `GET /api/groups`
- `POST /api/groups`
- `POST /api/groups/:id/attendance`

## Communications
- `POST /api/communications/email`
- `POST /api/communications/whatsapp`
- `POST /api/communications/sms`
- `GET /api/communications/logs`

## Media Library
- `GET /api/media`
- `POST /api/media`

## Billing
- `GET /api/billing/plans`
- `POST /api/billing/checkout` – Stripe session or Pix intent
- `POST /api/billing/webhook` – Stripe webhook

## Super Admin
- `GET /api/super/tenants`
- `POST /api/super/tenants`
- `GET /api/super/metrics`

## Webhooks
- `POST /api/webhooks/stripe`
- `POST /api/webhooks/whatsapp`

Refer to inline JSDoc in route files for request/response examples.
