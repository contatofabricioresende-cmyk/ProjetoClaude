import { Router } from 'express';
import crypto from 'crypto';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();
const tenants = [];

router.get('/tenants', authenticate, authorize(['SUPER_ADMIN']), (req, res) => {
  res.json(tenants);
});

router.post('/tenants', authenticate, authorize(['SUPER_ADMIN']), (req, res) => {
  const tenant = { id: crypto.randomUUID(), ...req.body };
  tenants.push(tenant);
  res.status(201).json(tenant);
});

router.get('/metrics', authenticate, authorize(['SUPER_ADMIN']), (_req, res) => {
  res.json({ tenants: tenants.length, revenue: tenants.length * 29 });
});

export default router;
