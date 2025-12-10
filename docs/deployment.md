# Deployment Guide (Hostinger Horizons)

1. **Prerequisites**
   - Hostinger VPS or Horizons project with Node.js runtime
   - PostgreSQL 14+
   - Domain with DNS to Hostinger
   - Environment variables (.env) set for API and frontend

2. **Environment variables**
```
PORT=4000
DATABASE_URL=postgres://user:pass@host:5432/saas
JWT_SECRET=supersecret
REFRESH_SECRET=supersecretrefresh
STRIPE_SECRET=sk_test
STRIPE_WEBHOOK_SECRET=whsec_x
PIX_PROVIDER_URL=https://pix.example.com
SENDGRID_API_KEY=SG.x
WHATSAPP_TOKEN=EAAB...
APP_URL=https://app.churchsaas.example.com
```

3. **Provision database**
   - Run `psql -f docs/schema.sql` to create public tables.
   - Use the provisioning helper inside `backend/src/config/database.js` to generate tenant schemas when onboarding.

4. **Install backend**
```
cd backend
npm install
npm run start
```

5. **Install frontend**
Static build served from `frontend/`. Configure Nginx to serve `/frontend` and proxy `/api` to backend.

6. **Hostinger setup**
   - Create Node.js app pointing to `backend/server.js` with environment variables.
   - Upload `frontend` directory to public folder.
   - Enable HTTPS via Hostinger SSL.
   - Configure wildcard subdomain `*.churchsaas.example.com` to the app.

7. **CI/CD**
   - Add GitHub Actions or GitLab CI to deploy to Hostinger using SSH/FTP.

8. **Multi-tenant provisioning script**
   - Trigger `/api/onboarding/tenant` after signup; backend uses `ensureTenantSchema` to create schema, seed roles, and default settings.

9. **Monitoring**
   - Enable logs and uptime monitoring. Configure Stripe and WhatsApp webhooks to point to `/api/webhooks/*`.
