import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const volunteers = [];

router.get('/', authenticate, (req, res) => {
  res.json(volunteers.filter(v => v.tenant === req.tenant.slug));
});

router.post('/', authenticate, (req, res) => {
  const volunteer = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  volunteers.push(volunteer);
  res.status(201).json(volunteer);
});

router.post('/:id/notify', authenticate, (req, res) => {
  res.json({ ok: true, message: 'Notification sent' });
});

export default router;
