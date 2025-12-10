import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const events = [];

router.get('/', authenticate, (req, res) => {
  res.json(events.filter(e => e.tenant === req.tenant.slug));
});

router.post('/', authenticate, (req, res) => {
  const event = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  events.push(event);
  res.status(201).json(event);
});

router.post('/:id/remind', authenticate, (req, res) => {
  res.json({ ok: true, message: 'Reminders queued' });
});

export default router;
