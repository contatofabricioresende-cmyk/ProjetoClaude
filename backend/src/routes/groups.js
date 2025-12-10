import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const groups = [];

router.get('/', authenticate, (req, res) => {
  res.json(groups.filter(g => g.tenant === req.tenant.slug));
});

router.post('/', authenticate, (req, res) => {
  const group = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  groups.push(group);
  res.status(201).json(group);
});

router.post('/:id/attendance', authenticate, (req, res) => {
  res.json({ ok: true, message: 'Attendance stored' });
});

export default router;
