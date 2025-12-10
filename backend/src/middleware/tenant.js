export function tenantResolver(req, _res, next) {
  const host = req.headers.host || '';
  const headerTenant = req.headers['x-tenant'];
  const slug = headerTenant || host.split('.')[0] || 'demo';
  req.tenant = { slug };
  next();
}
