import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const members = [];

router.get('/', authenticate, (req, res) => {
  res.json(members.filter(m => m.tenant === req.tenant.slug));
});

router.post('/', authenticate, (req, res) => {
  const member = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  members.push(member);
  res.status(201).json(member);
});

router.put('/:id', authenticate, (req, res) => {
  const idx = members.findIndex(m => m.id === req.params.id && m.tenant === req.tenant.slug);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  members[idx] = { ...members[idx], ...req.body };
  res.json(members[idx]);
});

router.delete('/:id', authenticate, (req, res) => {
  const idx = members.findIndex(m => m.id === req.params.id && m.tenant === req.tenant.slug);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  members.splice(idx, 1);
  res.status(204).end();
});

export default router;
