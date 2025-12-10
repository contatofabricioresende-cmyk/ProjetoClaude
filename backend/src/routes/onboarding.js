import { Router } from 'express';
import { ensureTenantSchema } from '../config/database.js';

const router = Router();

router.post('/tenant', async (req, res) => {
  const { slug } = req.body;
  await ensureTenantSchema(slug || 'demo');
  res.json({ ok: true, slug });
});

export default router;
