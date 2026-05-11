import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Calendar, Car, TrendingUp, LogOut, Home, Settings,
  Search, Filter, MoreVertical, Plus, Phone, Mail, CheckCircle,
  Clock, AlertCircle, DollarSign, Star
} from 'lucide-react';

const CLIENTS = [
  { id: 1, name: 'Jean Davis', address: 'Chatham', care: 'Personal Care', caregiver: 'Maria Thompson', status: 'active', next: 'May 12' },
  { id: 2, name: 'Robert Williams', address: 'South Shore', care: 'Transportation', caregiver: 'James Wilson', status: 'active', next: 'May 14' },
  { id: 3, name: 'Dorothy Johnson', address: 'Englewood', care: 'Companion Care', caregiver: 'Sarah Green', status: 'active', next: 'May 13' },
  { id: 4, name: 'Clarence Moore', address: 'Auburn Gresham', care: 'Post-Hospital', caregiver: 'Unassigned', status: 'pending', next: '—' },
  { id: 5, name: 'Evelyn Harris', address: 'Woodlawn', care: 'Personal Care', caregiver: 'Maria Thompson', status: 'active', next: 'May 15' },
];

const LEADS = [
  { id: 1, name: 'Marcus Thompson', source: 'Referral', date: 'May 10', status: 'new', phone: '(773) 555-0111' },
  { id: 2, name: 'Linda Jackson', source: 'Website', date: 'May 9', status: 'contacted', phone: '(773) 555-0122' },
  { id: 3, name: 'George Brown', source: 'Google', date: 'May 8', status: 'assessment', phone: '(773) 555-0133' },
  { id: 4, name: 'Betty Wilson', source: 'Referral', date: 'May 7', status: 'converted', phone: '(773) 555-0144' },
];

const statusColors = {
  active: 'badge-green', pending: 'badge-gold',
  new: 'badge-navy', contacted: 'badge-gold', assessment: 'badge-gold', converted: 'badge-green',
};

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');

  const filteredClients = CLIENTS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <div className="portal-logo">
          <div className="logo-mark">REC</div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', color: 'var(--white)', fontSize: '0.9rem' }}>Reliable Elderly Care</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>Admin Portal</div>
          </div>
        </div>

        <nav className="portal-nav">
          {[
            { id: 'overview', icon: Home, label: 'Dashboard' },
            { id: 'clients', icon: Users, label: 'Clients' },
            { id: 'caregivers', icon: Star, label: 'Caregivers' },
            { id: 'schedule', icon: Calendar, label: 'Schedule' },
            { id: 'leads', icon: TrendingUp, label: 'CRM / Leads' },
            { id: 'transport', icon: Car, label: 'Transportation' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map(({ id, icon: Icon, label }) => (
            <button key={id} className={`portal-nav-item${tab === id ? ' active' : ''}`} onClick={() => setTab(id)}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>

        <div className="portal-user">
          <div className="portal-user-avatar" style={{ background: 'var(--gold)', color: 'var(--charcoal)' }}>AD</div>
          <div>
            <div style={{ fontSize: '0.88rem', color: 'var(--white)', fontWeight: 600 }}>Admin</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Administrator</div>
          </div>
          <Link to="/portal/login" style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.4)' }}>
            <LogOut size={16} />
          </Link>
        </div>
      </aside>

      <main className="portal-main">
        <div className="portal-topbar">
          <div>
            <h2>{tab === 'overview' ? 'Admin Dashboard' : tab === 'clients' ? 'Clients' : tab === 'leads' ? 'CRM & Lead Tracking' : tab.charAt(0).toUpperCase() + tab.slice(1)}</h2>
            <p>Reliable Elderly Care · Greater Chicago</p>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={15} /> Add New</button>
        </div>

        {tab === 'overview' && (
          <>
            <div className="dash-stats" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
              {[
                { icon: Users, label: 'Active Clients', value: '47', delta: '+3 this month', color: 'var(--charcoal)' },
                { icon: Star, label: 'Caregivers', value: '82', delta: '76 active', color: 'var(--gold)' },
                { icon: Calendar, label: "Today's Visits", value: '12', delta: '2 pending', color: 'var(--green)' },
                { icon: DollarSign, label: 'Monthly Revenue', value: '$38.4K', delta: '+12% MoM', color: '#7c3aed' },
              ].map(({ icon: Icon, label, value, delta, color }) => (
                <div key={label} className="dash-stat">
                  <div className="dash-stat-icon" style={{ background: color + '18', color }}><Icon size={20} /></div>
                  <div>
                    <div className="dash-stat-value">{value}</div>
                    <div className="dash-stat-label">{label}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--green)', marginTop: 2 }}>{delta}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: '0 32px 32px' }}>
              <div className="dash-section">
                <div className="dash-section-header">
                  <h3>Recent Clients</h3>
                  <button className="btn btn-sm btn-outline" onClick={() => setTab('clients')}>View All</button>
                </div>
                <ClientTable clients={CLIENTS.slice(0,4)} />
              </div>

              <div className="dash-section" style={{ marginTop: 20 }}>
                <div className="dash-section-header">
                  <h3>New Leads</h3>
                  <button className="btn btn-sm btn-outline" onClick={() => setTab('leads')}>View CRM</button>
                </div>
                <LeadTable leads={LEADS} />
              </div>
            </div>
          </>
        )}

        {tab === 'clients' && (
          <div style={{ padding: '24px 32px' }}>
            <div className="table-toolbar">
              <div className="search-bar">
                <Search size={16} />
                <input
                  placeholder="Search clients…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <button className="btn btn-sm btn-outline"><Filter size={14} /> Filter</button>
            </div>
            <div className="dash-section">
              <ClientTable clients={filteredClients} />
            </div>
          </div>
        )}

        {tab === 'leads' && (
          <div style={{ padding: '24px 32px' }}>
            <div className="crm-header">
              <div className="crm-stages">
                {[
                  { label: 'New', count: 3, color: 'var(--charcoal)' },
                  { label: 'Contacted', count: 5, color: 'var(--gold)' },
                  { label: 'Assessment', count: 2, color: '#7c3aed' },
                  { label: 'Converted', count: 8, color: 'var(--green)' },
                ].map(({ label, count, color }) => (
                  <div key={label} className="crm-stage" style={{ borderTop: `3px solid ${color}` }}>
                    <div className="crm-stage-count" style={{ color }}>{count}</div>
                    <div className="crm-stage-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dash-section" style={{ marginTop: 20 }}>
              <div className="dash-section-header">
                <h3>All Leads</h3>
                <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Lead</button>
              </div>
              <LeadTable leads={LEADS} full />
            </div>
          </div>
        )}

        {(tab === 'schedule' || tab === 'caregivers' || tab === 'transport' || tab === 'settings') && (
          <div className="empty-section">
            <div className="empty-icon">
              {tab === 'schedule' ? <Calendar size={48} /> : tab === 'caregivers' ? <Star size={48} /> : tab === 'transport' ? <Car size={48} /> : <Settings size={48} />}
            </div>
            <h3>{tab.charAt(0).toUpperCase() + tab.slice(1)} Module</h3>
            <p>This section is ready for Supabase integration. Connect your backend to populate live data here.</p>
          </div>
        )}
      </main>

      <style>{`
        .portal-layout { display: flex; min-height: 100vh; }
        .portal-sidebar { width: 240px; flex-shrink: 0; background: var(--charcoal); display: flex; flex-direction: column; padding: 24px 16px; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
        .portal-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 32px; }
        .portal-logo .logo-mark { width: 36px; height: 36px; background: var(--sage); color: var(--charcoal); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; font-family: var(--font-sans); }
        .portal-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .portal-nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius); font-size: 0.88rem; font-weight: 500; color: rgba(255,255,255,0.6); transition: all 0.15s; font-family: var(--font-sans); text-align: left; }
        .portal-nav-item:hover { background: rgba(255,255,255,0.06); color: var(--white); }
        .portal-nav-item.active { background: rgba(255,255,255,0.1); color: var(--white); }
        .portal-user { display: flex; align-items: center; gap: 10px; padding: 12px; border-top: 1px solid rgba(255,255,255,0.08); margin-top: auto; }
        .portal-user-avatar { width: 32px; height: 32px; background: var(--sage); color: var(--charcoal); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700; }
        .portal-main { flex: 1; background: var(--gray-50); min-height: 100vh; overflow-y: auto; }
        .portal-topbar { display: flex; align-items: center; justify-content: space-between; padding: 24px 32px; background: var(--white); border-bottom: 1px solid var(--gray-200); }
        .portal-topbar h2 { font-size: 1.3rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .portal-topbar p { font-size: 0.85rem; color: var(--gray-500); margin-top: 2px; }
        .dash-stats { display: grid; gap: 16px; padding: 24px 32px; }
        .dash-stat { background: var(--white); border-radius: var(--radius-lg); padding: 20px; display: flex; align-items: center; gap: 14px; box-shadow: var(--shadow-sm); border: 1px solid var(--gray-100); }
        .dash-stat-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .dash-stat-value { font-size: 1.4rem; font-weight: 700; color: var(--charcoal); font-family: var(--font-sans); }
        .dash-stat-label { font-size: 0.78rem; color: var(--gray-500); margin-top: 2px; }
        .dash-section { background: var(--white); border-radius: var(--radius-lg); padding: 24px; border: 1px solid var(--gray-100); }
        .dash-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .dash-section-header h3 { font-size: 0.95rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .table-toolbar { display: flex; gap: 12px; margin-bottom: 16px; }
        .search-bar { flex: 1; display: flex; align-items: center; gap: 10px; background: var(--white); border: 1.5px solid var(--gray-200); border-radius: var(--radius); padding: 0 14px; }
        .search-bar svg { color: var(--gray-400); flex-shrink: 0; }
        .search-bar input { border: none; outline: none; flex: 1; font-family: var(--font-sans); font-size: 0.9rem; color: var(--gray-800); padding: 10px 0; background: transparent; }
        table { width: 100%; border-collapse: collapse; }
        thead th { text-align: left; font-size: 0.75rem; font-weight: 600; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.08em; padding: 0 12px 10px; border-bottom: 1.5px solid var(--gray-100); }
        tbody td { padding: 12px; font-size: 0.88rem; color: var(--gray-700); border-bottom: 1px solid var(--gray-100); }
        tbody tr:last-child td { border-bottom: none; }
        tbody tr:hover td { background: var(--gray-50); }
        .crm-stages { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
        .crm-stage { background: var(--white); padding: 20px; border-radius: var(--radius-lg); text-align: center; border: 1px solid var(--gray-100); }
        .crm-stage-count { font-size: 2rem; font-weight: 700; font-family: var(--font-sans); }
        .crm-stage-label { font-size: 0.82rem; color: var(--gray-500); margin-top: 4px; }
        .empty-section { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px 32px; text-align: center; color: var(--gray-400); }
        .empty-icon { margin-bottom: 16px; opacity: 0.4; }
        .empty-section h3 { font-size: 1.2rem; color: var(--gray-600); margin-bottom: 8px; font-family: var(--font-sans); }
        .empty-section p { font-size: 0.9rem; max-width: 400px; }
        @media (max-width: 1100px) {
          .dash-stats { grid-template-columns: repeat(2,1fr) !important; }
          .crm-stages { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 860px) {
          .portal-sidebar { display: none; }
          .portal-topbar, .dash-stats { padding: 16px; }
          [style*="padding: '0 32px 32px'"] { padding: 0 16px 24px !important; }
        }
      `}</style>
    </div>
  );
}

function ClientTable({ clients }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Client</th>
          <th>Neighborhood</th>
          <th>Care Type</th>
          <th>Caregiver</th>
          <th>Next Visit</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {clients.map((c) => (
          <tr key={c.id}>
            <td><strong style={{ color: 'var(--charcoal)' }}>{c.name}</strong></td>
            <td>{c.address}</td>
            <td>{c.care}</td>
            <td style={{ color: c.caregiver === 'Unassigned' ? 'var(--red)' : undefined }}>{c.caregiver}</td>
            <td>{c.next}</td>
            <td><span className={`badge ${statusColors[c.status]}`}>{c.status}</span></td>
            <td><button style={{ color: 'var(--gray-400)', padding: 4 }}><MoreVertical size={16} /></button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LeadTable({ leads, full }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Source</th>
          {full && <th>Phone</th>}
          <th>Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((l) => (
          <tr key={l.id}>
            <td><strong style={{ color: 'var(--charcoal)' }}>{l.name}</strong></td>
            <td>{l.source}</td>
            {full && <td>{l.phone}</td>}
            <td>{l.date}</td>
            <td><span className={`badge ${statusColors[l.status]}`}>{l.status}</span></td>
            <td>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ color: 'var(--charcoal)', padding: 4 }} title="Call"><Phone size={15} /></button>
                <button style={{ color: 'var(--charcoal)', padding: 4 }} title="Email"><Mail size={15} /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
