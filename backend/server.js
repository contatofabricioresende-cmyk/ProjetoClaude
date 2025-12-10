import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import authRoutes from './src/routes/auth.js';
import memberRoutes from './src/routes/members.js';
import financeRoutes from './src/routes/finance.js';
import eventRoutes from './src/routes/events.js';
import groupRoutes from './src/routes/groups.js';
import volunteerRoutes from './src/routes/volunteers.js';
import communicationsRoutes from './src/routes/communications.js';
import mediaRoutes from './src/routes/media.js';
import billingRoutes from './src/routes/billing.js';
import superAdminRoutes from './src/routes/superAdmin.js';
import onboardingRoutes from './src/routes/onboarding.js';
import { tenantResolver } from './src/middleware/tenant.js';
import { ensureDatabase } from './src/config/database.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(tenantResolver);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/onboarding', onboardingRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/communications', communicationsRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/super', superAdminRoutes);

app.post('/api/webhooks/stripe', (req, res) => {
  // Handle Stripe webhook with signature verification placeholder
  res.status(200).json({ received: true });
});

app.post('/api/webhooks/whatsapp', (req, res) => {
  res.status(200).json({ ok: true });
});

const port = process.env.PORT || 4000;
ensureDatabase().then(() => {
  app.listen(port, () => console.log(`API running on ${port}`));
});
