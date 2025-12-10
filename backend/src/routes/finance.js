import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const donations = [];

router.get('/summary', authenticate, (req, res) => {
  const tenantDonations = donations.filter(d => d.tenant === req.tenant.slug);
  const total = tenantDonations.reduce((sum, d) => sum + d.amount_cents, 0);
  res.json({ total_cents: total, count: tenantDonations.length });
});

router.post('/donations', authenticate, (req, res) => {
  const donation = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  donations.push(donation);
  res.status(201).json(donation);
});

router.get('/transactions', authenticate, (req, res) => {
  res.json(donations.filter(d => d.tenant === req.tenant.slug));
});

export default router;
