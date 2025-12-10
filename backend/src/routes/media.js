import { Router } from 'express';
import crypto from 'crypto';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const assets = [];

router.get('/', authenticate, (req, res) => {
  res.json(assets.filter(a => a.tenant === req.tenant.slug));
});

router.post('/', authenticate, (req, res) => {
  const asset = { id: crypto.randomUUID(), ...req.body, tenant: req.tenant.slug };
  assets.push(asset);
  res.status(201).json(asset);
});

export default router;
