import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const plans = [
  { id: 'basic', price_cents: 0, currency: 'USD', interval: 'month', name: 'Basic' },
  { id: 'standard', price_cents: 2900, currency: 'USD', interval: 'month', name: 'Standard' },
  { id: 'premium', price_cents: 4900, currency: 'USD', interval: 'month', name: 'Premium' }
];

router.get('/plans', (_req, res) => res.json(plans));

router.post('/checkout', authenticate, (req, res) => {
  const { planId, method } = req.body;
  const paymentIntent = { id: `pi_${Date.now()}`, planId, method, status: 'requires_payment', tenant: req.tenant.slug };
  res.json(paymentIntent);
});

router.post('/webhook', (_req, res) => {
  res.json({ received: true });
});

export default router;
