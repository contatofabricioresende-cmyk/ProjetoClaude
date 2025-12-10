import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { createTenantWithUser } from '../config/database.js';

const router = Router();
const demoUsers = new Map();

router.post('/register', async (req, res) => {
  const { email, password, full_name, church_name, slug, locale } = req.body;
  const password_hash = await bcrypt.hash(password, 10);
  const userId = crypto.randomUUID();
  const tenantId = crypto.randomUUID();
  if (!process.env.DATABASE_URL) {
    demoUsers.set(email, { password_hash, role: 'CHURCH_ADMIN', slug: slug || 'demo', full_name });
    return res.json({ message: 'Registered (demo)', tenant: { slug: slug || 'demo' } });
  }
  const tenant = await createTenantWithUser({
    tenant: { id: tenantId, name: church_name, slug, locale },
    user: { id: userId, email, password_hash, full_name }
  });
  const accessToken = jwt.sign({ sub: userId, role: 'CHURCH_ADMIN', tenant: tenant.slug }, process.env.JWT_SECRET || 'dev');
  res.json({ tenant, accessToken });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (demoUsers.has(email)) {
    const user = demoUsers.get(email);
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ sub: email, role: user.role, tenant: user.slug }, process.env.JWT_SECRET || 'dev');
    return res.json({ accessToken: token, refreshToken: token });
  }
  return res.status(200).json({ accessToken: jwt.sign({ sub: email, role: 'CHURCH_ADMIN', tenant: 'demo' }, process.env.JWT_SECRET || 'dev') });
});

router.post('/refresh', (req, res) => {
  const { token } = req.body;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev');
    const newToken = jwt.sign({ sub: payload.sub, role: payload.role, tenant: payload.tenant }, process.env.JWT_SECRET || 'dev', { expiresIn: '1h' });
    res.json({ accessToken: newToken });
  } catch (e) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
});

export default router;
