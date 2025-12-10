-- Public schema for SaaS-wide data
CREATE TABLE IF NOT EXISTS public.tenants (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    domain TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    locale TEXT DEFAULT 'en',
    plan_id UUID REFERENCES public.plans(id)
);

CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY,
    email CITEXT UNIQUE NOT NULL,
    password_hash TEXT,
    full_name TEXT,
    tenant_id UUID REFERENCES public.tenants(id),
    status TEXT DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.plans (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    currency TEXT NOT NULL,
    interval TEXT NOT NULL,
    features JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES public.tenants(id),
    plan_id UUID REFERENCES public.plans(id),
    status TEXT,
    trial_ends_at TIMESTAMPTZ,
    current_period_end TIMESTAMPTZ,
    stripe_customer_id TEXT,
    pix_customer_ref TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.addons (
    id UUID PRIMARY KEY,
    code TEXT UNIQUE,
    name TEXT,
    description TEXT,
    price_cents INTEGER,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
    id BIGSERIAL PRIMARY KEY,
    tenant_id UUID,
    actor_id UUID,
    action TEXT,
    payload JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Template for tenant-scoped schema (one per tenant)
-- Replace {schema} with tenant slug when provisioning
CREATE SCHEMA IF NOT EXISTS {schema};

CREATE TABLE IF NOT EXISTS {schema}.roles (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS {schema}.permissions (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS {schema}.role_permissions (
    role_id INT REFERENCES {schema}.roles(id),
    permission_id INT REFERENCES {schema}.permissions(id),
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS {schema}.user_roles (
    user_id UUID REFERENCES public.users(id),
    role_id INT REFERENCES {schema}.roles(id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE IF NOT EXISTS {schema}.members (
    id UUID PRIMARY KEY,
    full_name TEXT NOT NULL,
    email CITEXT,
    phone TEXT,
    address JSONB,
    tags TEXT[],
    photo_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS {schema}.attendance (
    id UUID PRIMARY KEY,
    member_id UUID REFERENCES {schema}.members(id),
    event_id UUID,
    attended_at TIMESTAMPTZ DEFAULT NOW(),
    method TEXT
);

CREATE TABLE IF NOT EXISTS {schema}.events (
    id UUID PRIMARY KEY,
    name TEXT,
    category TEXT,
    starts_at TIMESTAMPTZ,
    ends_at TIMESTAMPTZ,
    location TEXT,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS {schema}.groups (
    id UUID PRIMARY KEY,
    name TEXT,
    leader_id UUID REFERENCES {schema}.members(id),
    meets_on TEXT,
    address TEXT,
    resources JSONB
);

CREATE TABLE IF NOT EXISTS {schema}.volunteers (
    id UUID PRIMARY KEY,
    member_id UUID REFERENCES {schema}.members(id),
    team TEXT,
    role TEXT,
    rotation JSONB
);

CREATE TABLE IF NOT EXISTS {schema}.donations (
    id UUID PRIMARY KEY,
    member_id UUID REFERENCES {schema}.members(id),
    category TEXT,
    amount_cents INTEGER,
    currency TEXT,
    method TEXT,
    reference TEXT,
    occurred_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS {schema}.transactions (
    id UUID PRIMARY KEY,
    type TEXT,
    description TEXT,
    amount_cents INTEGER,
    currency TEXT,
    metadata JSONB,
    occurred_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS {schema}.communications (
    id UUID PRIMARY KEY,
    channel TEXT,
    subject TEXT,
    body TEXT,
    audience JSONB,
    status TEXT,
    sent_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS {schema}.media_assets (
    id UUID PRIMARY KEY,
    title TEXT,
    url TEXT,
    type TEXT,
    tags TEXT[],
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS {schema}.settings (
    key TEXT PRIMARY KEY,
    value JSONB
);
