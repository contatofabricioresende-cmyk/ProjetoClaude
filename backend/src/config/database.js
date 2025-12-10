import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const query = (text, params) => pool.query(text, params);

export async function ensureDatabase() {
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL not set; skipping DB connect (demo mode)');
    return;
  }
  await pool.query('SELECT 1');
}

export async function ensureTenantSchema(slug) {
  if (!process.env.DATABASE_URL) return;
  const schemaName = slug.replace(/[^a-zA-Z0-9_]/g, '_');
  await pool.query(`CREATE SCHEMA IF NOT EXISTS ${schemaName}`);
  await pool.query(`CREATE TABLE IF NOT EXISTS ${schemaName}.members (id UUID PRIMARY KEY, full_name TEXT, email TEXT, phone TEXT, tags TEXT[], created_at TIMESTAMPTZ DEFAULT NOW())`);
  await pool.query(`CREATE TABLE IF NOT EXISTS ${schemaName}.donations (id UUID PRIMARY KEY, member_id UUID, amount_cents INTEGER, currency TEXT, method TEXT, occurred_at TIMESTAMPTZ DEFAULT NOW())`);
  await pool.query(`CREATE TABLE IF NOT EXISTS ${schemaName}.events (id UUID PRIMARY KEY, name TEXT, category TEXT, starts_at TIMESTAMPTZ, location TEXT)`);
  await pool.query(`CREATE TABLE IF NOT EXISTS ${schemaName}.attendance (id UUID PRIMARY KEY, member_id UUID, event_id UUID, attended_at TIMESTAMPTZ DEFAULT NOW())`);
  await pool.query(`CREATE TABLE IF NOT EXISTS ${schemaName}.settings (key TEXT PRIMARY KEY, value JSONB)`);
  await pool.query(`INSERT INTO ${schemaName}.settings(key, value) VALUES('branding', '{"color":"#0ea5e9"}') ON CONFLICT(key) DO NOTHING`);
}

export async function createTenantWithUser({ tenant, user }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tenantInsert = await client.query('INSERT INTO public.tenants(id, name, slug, locale) VALUES($1,$2,$3,$4) RETURNING *', [tenant.id, tenant.name, tenant.slug, tenant.locale || 'en']);
    await client.query('INSERT INTO public.users(id, email, password_hash, full_name, tenant_id) VALUES($1,$2,$3,$4,$5)', [user.id, user.email, user.password_hash, user.full_name, tenantInsert.rows[0].id]);
    await client.query('COMMIT');
    await ensureTenantSchema(tenant.slug);
    return tenantInsert.rows[0];
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}
