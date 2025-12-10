const { useState, useEffect } = React;

const translations = {};

async function loadTranslations() {
  const cfg = document.getElementById('translations');
  const langs = { en: cfg.dataset.en, pt: cfg.dataset.pt, es: cfg.dataset.es };
  for (const [code, path] of Object.entries(langs)) {
    const res = await fetch(path);
    translations[code] = await res.json();
  }
}

function t(key, lang) {
  return translations[lang]?.[key] || key;
}

function Nav({ role, setView, view, lang }) {
  const links = [
    { key: 'dashboard', label: t('dashboard', lang) },
    { key: 'members', label: t('members', lang) },
    { key: 'finance', label: t('finance', lang) },
    { key: 'events', label: t('events', lang) },
    { key: 'groups', label: t('groups', lang) },
    { key: 'volunteers', label: t('volunteers', lang) },
    { key: 'communications', label: t('communications', lang) },
    { key: 'media', label: t('media', lang) },
    { key: 'billing', label: t('billing', lang) },
    { key: 'settings', label: t('settings', lang) }
  ];
  if (role === 'SUPER_ADMIN') links.unshift({ key: 'super', label: 'Super Admin' });
  return (
    <nav className="bg-white shadow-sm mb-4">
      <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto">
        {links.map((link) => (
          <button key={link.key} onClick={() => setView(link.key)} className={`px-3 py-2 rounded text-sm ${view === link.key ? 'bg-sky-600 text-white' : 'bg-slate-100'}`}>
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Dashboard({ lang }) {
  const cards = [
    { label: t('kpi.members', lang), value: '1280' },
    { label: t('kpi.attendance', lang), value: '82%' },
    { label: t('kpi.offers', lang), value: '$12,400' },
    { label: t('kpi.visitors', lang), value: '44' }
  ];
  return (
    <div className="grid md:grid-cols-4 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white p-4 rounded shadow">
          <div className="text-xs text-slate-500">{c.label}</div>
          <div className="text-2xl font-semibold">{c.value}</div>
        </div>
      ))}
    </div>
  );
}

function MembersView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between mb-2">
        <h2 className="font-semibold">{t('members', lang)}</h2>
        <button className="bg-sky-600 text-white px-3 py-1 rounded">{t('add', lang)}</button>
      </div>
      <p className="text-sm text-slate-600">CSV import/export, tagging, and history are supported via the backend API.</p>
    </div>
  );
}

function FinanceView({ lang }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">{t('tithes_offers', lang)}</h3>
        <p className="text-sm">Stripe, Pix, PayPal integrations with recurring donations.</p>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">{t('reports', lang)}</h3>
        <p className="text-sm">Downloadable CSV, trends for 7/30/90 days.</p>
      </div>
    </div>
  );
}

function EventsView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('events', lang)}</h3>
      <p className="text-sm">Create services, conferences, ticketing, volunteer assignment, reminders.</p>
    </div>
  );
}

function GroupsView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('groups', lang)}</h3>
      <p className="text-sm">Life groups with leaders, schedule, study material, attendance.</p>
    </div>
  );
}

function VolunteersView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('volunteers', lang)}</h3>
      <p className="text-sm">Rotation calendars and notifications.</p>
    </div>
  );
}

function CommunicationsView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('communications', lang)}</h3>
      <p className="text-sm">Email, WhatsApp, SMS, templates, and automation flows.</p>
    </div>
  );
}

function MediaView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('media', lang)}</h3>
      <p className="text-sm">Upload media with cloud storage, sermons, PDFs, tagging.</p>
    </div>
  );
}

function BillingView({ lang }) {
  const plans = [
    { id: 'basic', price: '$0', features: ['Members', 'Events'] },
    { id: 'standard', price: '$29', features: ['Finance', 'WhatsApp', 'Online donations'] },
    { id: 'premium', price: '$49', features: ['Automations', 'Marketplace', 'Advanced analytics'] }
  ];
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {plans.map((p) => (
        <div key={p.id} className="bg-white p-4 rounded shadow">
          <div className="text-lg font-semibold">{p.id}</div>
          <div className="text-2xl">{p.price}/mo</div>
          <ul className="text-sm list-disc ml-4">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <button className="mt-3 bg-sky-600 text-white px-3 py-1 rounded">{t('choose_plan', lang)}</button>
        </div>
      ))}
    </div>
  );
}

function SettingsView({ lang }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{t('settings', lang)}</h3>
      <p className="text-sm">Branding, domain, leaders, permissions, communication templates, billing plan.</p>
    </div>
  );
}

function SuperAdminDashboard() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Super Admin</h3>
      <p className="text-sm">Manage tenants, plans, marketplace add-ons, affiliates.</p>
    </div>
  );
}

function Onboarding({ onComplete, lang }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ church: '', admin: '', email: '', plan: 'standard' });
  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);
  const finish = () => onComplete({ role: 'CHURCH_ADMIN', lang: 'en' });
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex justify-between mb-4 text-sm text-slate-500">
        <span>1. {t('church', lang)}</span>
        <span>2. {t('admin', lang)}</span>
        <span>3. {t('plan', lang)}</span>
      </div>
      {step === 1 && (
        <div>
          <label className="block text-sm mb-1">{t('church_name', lang)}</label>
          <input className="w-full border rounded px-3 py-2" value={data.church} onChange={(e) => setData({ ...data, church: e.target.value })} />
          <div className="mt-4 flex justify-end"><button className="bg-sky-600 text-white px-4 py-2 rounded" onClick={next}>{t('next', lang)}</button></div>
        </div>
      )}
      {step === 2 && (
        <div>
          <label className="block text-sm mb-1">{t('admin_email', lang)}</label>
          <input className="w-full border rounded px-3 py-2" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
          <div className="mt-4 flex justify-between"><button className="px-4 py-2" onClick={back}>{t('back', lang)}</button><button className="bg-sky-600 text-white px-4 py-2 rounded" onClick={next}>{t('next', lang)}</button></div>
        </div>
      )}
      {step === 3 && (
        <div>
          <label className="block text-sm mb-1">{t('plan', lang)}</label>
          <select className="w-full border rounded px-3 py-2" value={data.plan} onChange={(e) => setData({ ...data, plan: e.target.value })}>
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>
          <div className="mt-4 flex justify-between"><button className="px-4 py-2" onClick={back}>{t('back', lang)}</button><button className="bg-emerald-600 text-white px-4 py-2 rounded" onClick={finish}>{t('finish', lang)}</button></div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [lang, setLang] = useState('en');
  const [role, setRole] = useState(null);
  const [view, setView] = useState('dashboard');

  useEffect(() => {
    loadTranslations().then(() => setLang('en'));
  }, []);

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Onboarding lang={lang} onComplete={({ role: r }) => setRole(r)} />
      </div>
    );
  }

  return (
    <div>
      <header className="bg-sky-700 text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <div className="text-xl font-semibold">Church SaaS</div>
            <div className="text-sm text-sky-100">Multi-tenant, multilingual platform</div>
          </div>
          <select className="text-slate-800 px-2 py-1 rounded" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">EN</option>
            <option value="pt">PT</option>
            <option value="es">ES</option>
          </select>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-4">
        <Nav role={role} view={view} setView={setView} lang={lang} />
        {view === 'dashboard' && <Dashboard lang={lang} />}
        {view === 'members' && <MembersView lang={lang} />}
        {view === 'finance' && <FinanceView lang={lang} />}
        {view === 'events' && <EventsView lang={lang} />}
        {view === 'groups' && <GroupsView lang={lang} />}
        {view === 'volunteers' && <VolunteersView lang={lang} />}
        {view === 'communications' && <CommunicationsView lang={lang} />}
        {view === 'media' && <MediaView lang={lang} />}
        {view === 'billing' && <BillingView lang={lang} />}
        {view === 'settings' && <SettingsView lang={lang} />}
        {view === 'super' && <SuperAdminDashboard />}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
