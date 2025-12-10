import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const logs = [];

router.post('/email', authenticate, (req, res) => {
  logs.push({ channel: 'email', ...req.body, tenant: req.tenant.slug });
  res.json({ ok: true, provider: 'sendgrid' });
});

router.post('/whatsapp', authenticate, (req, res) => {
  logs.push({ channel: 'whatsapp', ...req.body, tenant: req.tenant.slug });
  res.json({ ok: true, provider: 'whatsapp_cloud' });
});

router.get('/logs', authenticate, (req, res) => {
  res.json(logs.filter(l => l.tenant === req.tenant.slug));
});

export default router;
