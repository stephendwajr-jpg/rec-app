import { useState, Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Calendar, Car, TrendingUp, LogOut, Home, Settings,
  Search, Filter, MoreVertical, Plus, Phone, Mail, CheckCircle,
  Star, DollarSign, ChevronDown, ChevronUp, X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const CLIENTS_SEED = [
  { id: 'c1', name: 'Jean Davis', address: 'Chatham', care: 'Personal Care', caregiver: 'Maria Thompson', status: 'active', phone: '(773) 555-0101' },
  { id: 'c2', name: 'Robert Williams', address: 'South Shore', care: 'Transportation', caregiver: 'James Wilson', status: 'active', phone: '(773) 555-0102' },
  { id: 'c3', name: 'Dorothy Johnson', address: 'Englewood', care: 'Companion Care', caregiver: 'Sarah Green', status: 'active', phone: '(773) 555-0103' },
  { id: 'c4', name: 'Clarence Moore', address: 'Auburn Gresham', care: 'Post-Hospital', caregiver: 'Unassigned', status: 'pending', phone: '(773) 555-0104' },
  { id: 'c5', name: 'Evelyn Harris', address: 'Woodlawn', care: 'Personal Care', caregiver: 'Maria Thompson', status: 'active', phone: '(773) 555-0105' },
];

const LEADS = [
  { id: 'l1', name: 'Marcus Thompson', source: 'Referral', date: 'May 10', status: 'new', phone: '(773) 555-0111' },
  { id: 'l2', name: 'Linda Jackson', source: 'Website', date: 'May 9', status: 'contacted', phone: '(773) 555-0122' },
  { id: 'l3', name: 'George Brown', source: 'Google', date: 'May 8', status: 'assessment', phone: '(773) 555-0133' },
  { id: 'l4', name: 'Betty Wilson', source: 'Referral', date: 'May 7', status: 'converted', phone: '(773) 555-0144' },
];

const STATUS_BADGE = { active: 'badge-green', pending: 'badge-gold', new: 'badge-navy', contacted: 'badge-gold', assessment: 'badge-gold', converted: 'badge-green', confirmed: 'badge-green', completed: 'badge-navy', cancelled: 'badge-red' };

function fmt(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function AdminDashboard() {
  const { logout } = useAuth();
  const { allBookings, updateBooking, caregivers } = useData();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [expandedBooking, setExpandedBooking] = useState(null);
  const [assignCg, setAssignCg] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const pending = allBookings.filter(b => b.status === 'pending');
  const todayBookings = allBookings.filter(b => b.date === today);
  const upcoming = allBookings.filter(b => b.date >= today && b.status !== 'cancelled');

  const filteredClients = CLIENTS_SEED.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.address.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => { logout(); navigate('/portal/login'); };

  const confirmBooking = (id) => {
    updateBooking(id, { status: 'confirmed', caregiver: assignCg || 'Maria Thompson' });
    setExpandedBooking(null);
    setAssignCg('');
  };

  const cancelBooking = (id) => {
    updateBooking(id, { status: 'cancelled' });
    setExpandedBooking(null);
  };

  const NAV = [
    { id: 'overview', icon: Home, label: 'Dashboard' },
    { id: 'clients', icon: Users, label: 'Clients' },
    { id: 'caregivers', icon: Star, label: 'Caregivers' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'leads', icon: TrendingUp, label: 'CRM / Leads' },
    { id: 'transport', icon: Car, label: 'Transportation' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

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
          {NAV.map(({ id, icon: Icon, label }) => (
            <button key={id} className={`portal-nav-item${tab === id ? ' active' : ''}`} onClick={() => setTab(id)}>
              <Icon size={18} />{label}
              {id === 'schedule' && pending.length > 0 && (
                <span className="nav-badge">{pending.length}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="portal-user">
          <div className="portal-user-avatar" style={{ background: 'var(--gold)', color: 'var(--charcoal)' }}>AD</div>
          <div>
            <div style={{ fontSize: '0.88rem', color: 'var(--white)', fontWeight: 600 }}>Admin</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Administrator</div>
          </div>
          <button onClick={handleLogout} style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.4)' }}><LogOut size={16} /></button>
        </div>
      </aside>

      <main className="portal-main">
        {/* ── OVERVIEW ── */}
        {tab === 'overview' && (
          <>
            <div className="portal-topbar">
              <div><h2>Admin Dashboard</h2><p>Reliable Elderly Care · Greater Chicago</p></div>
            </div>
            <div className="dash-stats">
              {[
                { icon: Users, label: 'Active Clients', value: CLIENTS_SEED.filter(c=>c.status==='active').length, delta: '+3 this month', color: 'var(--charcoal)' },
                { icon: Star, label: 'Caregivers', value: caregivers.length, delta: `${caregivers.length} active`, color: 'var(--gold)' },
                { icon: Calendar, label: "Today's Visits", value: todayBookings.length, delta: `${pending.length} pending`, color: 'var(--green)' },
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
            {pending.length > 0 && (
              <div style={{ padding: '0 32px 16px' }}>
                <div className="dash-section" style={{ border: '1.5px solid var(--gold-pale)' }}>
                  <div className="dash-section-header">
                    <h3>⚠ Pending Booking Requests ({pending.length})</h3>
                    <button className="btn btn-sm btn-primary" onClick={() => setTab('schedule')}>Review All</button>
                  </div>
                  {pending.slice(0,3).map(b => (
                    <div key={b.id} className="pending-row">
                      <div>
                        <strong style={{ fontSize: '0.9rem', color: 'var(--charcoal)' }}>{b.clientName}</strong>
                        <span style={{ color: 'var(--gray-500)', fontSize: '0.82rem', marginLeft: 8 }}>{b.service} · {fmt(b.date)} · {b.time}</span>
                      </div>
                      <button className="btn btn-sm btn-outline" onClick={() => setTab('schedule')}>Review</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{ padding: '0 32px 32px' }}>
              <div className="dash-section">
                <div className="dash-section-header"><h3>Recent Clients</h3><button className="btn btn-sm btn-outline" onClick={() => setTab('clients')}>View All</button></div>
                <ClientTable clients={CLIENTS_SEED.slice(0,4)} />
              </div>
              <div className="dash-section" style={{ marginTop: 20 }}>
                <div className="dash-section-header"><h3>New Leads</h3><button className="btn btn-sm btn-outline" onClick={() => setTab('leads')}>View CRM</button></div>
                <LeadTable leads={LEADS.slice(0,3)} />
              </div>
            </div>
          </>
        )}

        {/* ── CLIENTS ── */}
        {tab === 'clients' && (
          <>
            <div className="portal-topbar">
              <div><h2>Clients</h2><p>{CLIENTS_SEED.length} total clients</p></div>
              <button className="btn btn-primary btn-sm"><Plus size={15} /> Add Client</button>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="table-toolbar">
                <div className="search-bar"><Search size={16} /><input placeholder="Search clients…" value={search} onChange={e => setSearch(e.target.value)} /></div>
                <button className="btn btn-sm btn-outline"><Filter size={14} /> Filter</button>
              </div>
              <div className="dash-section"><ClientTable clients={filteredClients} full /></div>
            </div>
          </>
        )}

        {/* ── CAREGIVERS ── */}
        {tab === 'caregivers' && (
          <>
            <div className="portal-topbar">
              <div><h2>Caregivers</h2><p>{caregivers.length} caregivers on roster</p></div>
              <button className="btn btn-primary btn-sm"><Plus size={15} /> Add Caregiver</button>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="cg-grid">
                {caregivers.map(cg => (
                  <div key={cg.id} className="dash-section cg-admin-card">
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <div className="cg-avatar-sm">{cg.name.split(' ').map(w=>w[0]).join('')}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: 'var(--charcoal)', fontSize: '0.95rem' }}>{cg.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: 6 }}>{cg.title}</div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          {cg.tags.map(t => <span key={t} className="badge badge-green" style={{ fontSize: '0.72rem' }}>{t}</span>)}
                        </div>
                      </div>
                    </div>
                    <div className="section-divider" style={{ margin: '14px 0' }} />
                    <div className="cg-stats-grid">
                      <CgStat label="Rating" value={`⭐ ${cg.rating}`} />
                      <CgStat label="Visits" value={cg.visits} />
                      <CgStat label="Clients" value={cg.clients} />
                      <CgStat label="Availability" value={cg.availability} />
                    </div>
                    <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                      <button style={{ color: 'var(--charcoal)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.8rem' }}><Phone size={13} />{cg.phone}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── SCHEDULE ── */}
        {tab === 'schedule' && (
          <>
            <div className="portal-topbar">
              <div><h2>Schedule</h2><p>{upcoming.length} upcoming · {pending.length} pending confirmation</p></div>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="dash-section">
                <div className="dash-section-header"><h3>All Bookings</h3></div>
                {allBookings.length === 0
                  ? <p style={{ color: 'var(--gray-400)', fontSize: '0.88rem' }}>No bookings yet.</p>
                  : (
                    <table>
                      <thead>
                        <tr>
                          <th>Client</th>
                          <th>Service</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Caregiver</th>
                          <th>Status</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {allBookings.sort((a,b)=>a.date.localeCompare(b.date)).map(b => (
                          <Fragment key={b.id}>
                            <tr style={{ cursor: 'pointer' }} onClick={() => setExpandedBooking(expandedBooking === b.id ? null : b.id)}>
                              <td><strong style={{ color: 'var(--charcoal)' }}>{b.clientName}</strong></td>
                              <td>{b.service}</td>
                              <td>{fmt(b.date)}</td>
                              <td>{b.time} · {b.duration}</td>
                              <td style={{ color: b.caregiver ? 'var(--charcoal)' : 'var(--red)' }}>{b.caregiver || 'Unassigned'}</td>
                              <td><span className={`badge ${STATUS_BADGE[b.status] || 'badge-gold'}`}>{b.status}</span></td>
                              <td>{expandedBooking === b.id ? <ChevronUp size={16} color="var(--gray-400)" /> : <ChevronDown size={16} color="var(--gray-400)" />}</td>
                            </tr>
                            {expandedBooking === b.id && (
                              <tr>
                                <td colSpan={7}>
                                  <div className="booking-expand">
                                    {b.notes && <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', marginBottom: 12 }}><strong>Notes:</strong> {b.notes}</p>}
                                    {b.status === 'pending' && (
                                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                                        <select value={assignCg} onChange={e => setAssignCg(e.target.value)} className="assign-select">
                                          <option value="">Select caregiver…</option>
                                          {caregivers.map(cg => <option key={cg.id} value={cg.name}>{cg.name} — {cg.title}</option>)}
                                        </select>
                                        <button className="btn btn-primary btn-sm" onClick={() => confirmBooking(b.id)}>Confirm &amp; Assign</button>
                                        <button className="btn btn-sm" style={{ color: 'var(--red)', border: '1px solid var(--red)', borderRadius: 'var(--radius)', padding: '7px 14px' }} onClick={() => cancelBooking(b.id)}>Cancel</button>
                                      </div>
                                    )}
                                    {b.status !== 'pending' && (
                                      <div style={{ display: 'flex', gap: 10 }}>
                                        {b.status !== 'completed' && (
                                          <button className="btn btn-sm btn-outline" onClick={() => updateBooking(b.id, { status: 'completed' })}>Mark Completed</button>
                                        )}
                                        {b.status !== 'cancelled' && (
                                          <button className="btn btn-sm" style={{ color: 'var(--red)', border: '1px solid #fca5a5', borderRadius: 'var(--radius)', padding: '7px 14px' }} onClick={() => cancelBooking(b.id)}>Cancel</button>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                  )}
              </div>
            </div>
          </>
        )}

        {/* ── LEADS ── */}
        {tab === 'leads' && (
          <>
            <div className="portal-topbar">
              <div><h2>CRM &amp; Lead Tracking</h2><p>{LEADS.length} leads in pipeline</p></div>
              <button className="btn btn-primary btn-sm"><Plus size={15} /> Add Lead</button>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="crm-stages">
                {[['New',3,'var(--charcoal)'],['Contacted',5,'var(--gold)'],['Assessment',2,'#7c3aed'],['Converted',8,'var(--green)']].map(([label,count,color]) => (
                  <div key={label} className="crm-stage" style={{ borderTop: `3px solid ${color}` }}>
                    <div className="crm-stage-count" style={{ color }}>{count}</div>
                    <div className="crm-stage-label">{label}</div>
                  </div>
                ))}
              </div>
              <div className="dash-section" style={{ marginTop: 20 }}>
                <div className="dash-section-header"><h3>All Leads</h3></div>
                <LeadTable leads={LEADS} full />
              </div>
            </div>
          </>
        )}

        {/* ── TRANSPORT ── */}
        {tab === 'transport' && (
          <>
            <div className="portal-topbar">
              <div><h2>Transportation</h2><p>Manage client rides and assignments.</p></div>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="dash-section">
                <div className="dash-section-header"><h3>All Transportation Bookings</h3></div>
                {allBookings.filter(b => b.service === 'Transportation').length === 0
                  ? <p style={{ color: 'var(--gray-400)', fontSize: '0.88rem' }}>No transportation bookings yet.</p>
                  : (
                    <table>
                      <thead><tr><th>Client</th><th>Date</th><th>Time</th><th>Notes</th><th>Driver</th><th>Status</th></tr></thead>
                      <tbody>
                        {allBookings.filter(b => b.service === 'Transportation').sort((a,b)=>a.date.localeCompare(b.date)).map(b => (
                          <tr key={b.id}>
                            <td><strong style={{ color: 'var(--charcoal)' }}>{b.clientName}</strong></td>
                            <td>{fmt(b.date)}</td>
                            <td>{b.time}</td>
                            <td style={{ maxWidth: 200, color: 'var(--gray-600)', fontSize: '0.83rem' }}>{b.notes || '—'}</td>
                            <td style={{ color: b.caregiver ? 'var(--charcoal)' : 'var(--red)' }}>{b.caregiver || 'Unassigned'}</td>
                            <td><span className={`badge ${STATUS_BADGE[b.status] || 'badge-gold'}`}>{b.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
              </div>
            </div>
          </>
        )}

        {/* ── SETTINGS ── */}
        {tab === 'settings' && (
          <>
            <div className="portal-topbar">
              <div><h2>Settings</h2><p>Organization and portal configuration.</p></div>
            </div>
            <div style={{ padding: '24px 32px', maxWidth: 600 }}>
              <div className="dash-section">
                <h3 style={{ marginBottom: 20 }}>Organization Info</h3>
                <div className="form-group"><label>Organization Name</label><input defaultValue="Reliable Elderly Care" /></div>
                <div className="form-group"><label>Service Area</label><input defaultValue="Greater Chicago, IL" /></div>
                <div className="form-group"><label>Main Phone</label><input defaultValue="(773) 555-0100" /></div>
                <div className="form-group"><label>Support Email</label><input defaultValue="care@reliableelderlycare.com" /></div>
                <button className="btn btn-primary btn-sm" onClick={() => {}}>Save Settings</button>
              </div>
            </div>
          </>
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
        .nav-badge { margin-left: auto; background: var(--gold); color: var(--charcoal); border-radius: 999px; font-size: 0.7rem; font-weight: 700; padding: 2px 7px; }
        .portal-user { display: flex; align-items: center; gap: 10px; padding: 12px; border-top: 1px solid rgba(255,255,255,0.08); margin-top: auto; }
        .portal-user-avatar { width: 32px; height: 32px; background: var(--sage); color: var(--charcoal); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700; flex-shrink: 0; }
        .portal-main { flex: 1; background: var(--gray-50); min-height: 100vh; overflow-y: auto; }
        .portal-topbar { display: flex; align-items: center; justify-content: space-between; padding: 24px 32px; background: var(--white); border-bottom: 1px solid var(--gray-200); }
        .portal-topbar h2 { font-size: 1.3rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .portal-topbar p { font-size: 0.85rem; color: var(--gray-500); margin-top: 2px; }
        .dash-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; padding: 24px 32px; }
        .dash-stat { background: var(--white); border-radius: var(--radius-lg); padding: 20px; display: flex; align-items: center; gap: 14px; box-shadow: var(--shadow-sm); border: 1px solid var(--gray-100); }
        .dash-stat-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .dash-stat-value { font-size: 1.4rem; font-weight: 700; color: var(--charcoal); font-family: var(--font-sans); }
        .dash-stat-label { font-size: 0.78rem; color: var(--gray-500); margin-top: 2px; }
        .dash-section { background: var(--white); border-radius: var(--radius-lg); padding: 24px; border: 1px solid var(--gray-100); }
        .dash-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .dash-section-header h3 { font-size: 0.95rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .section-divider { height: 1px; background: var(--gray-100); margin: 16px 0; }
        .pending-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--gray-100); }
        .pending-row:last-child { border-bottom: none; }
        .table-toolbar { display: flex; gap: 12px; margin-bottom: 16px; }
        .search-bar { flex: 1; display: flex; align-items: center; gap: 10px; background: var(--white); border: 1.5px solid var(--gray-200); border-radius: var(--radius); padding: 0 14px; }
        .search-bar svg { color: var(--gray-400); flex-shrink: 0; }
        .search-bar input { border: none; outline: none; flex: 1; font-family: var(--font-sans); font-size: 0.9rem; color: var(--gray-800); padding: 10px 0; background: transparent; }
        table { width: 100%; border-collapse: collapse; }
        thead th { text-align: left; font-size: 0.75rem; font-weight: 600; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.08em; padding: 0 12px 10px; border-bottom: 1.5px solid var(--gray-100); }
        tbody td { padding: 12px; font-size: 0.88rem; color: var(--gray-700); border-bottom: 1px solid var(--gray-100); vertical-align: middle; }
        tbody tr:last-child td { border-bottom: none; }
        tbody tr:hover td { background: var(--gray-50); }
        .booking-expand { background: var(--gray-50); border-radius: var(--radius); padding: 14px 16px; }
        .assign-select { padding: 8px 12px; border: 1.5px solid var(--gray-200); border-radius: var(--radius); font-family: var(--font-sans); font-size: 0.85rem; color: var(--charcoal); min-width: 220px; }
        .crm-stages { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
        .crm-stage { background: var(--white); padding: 20px; border-radius: var(--radius-lg); text-align: center; border: 1px solid var(--gray-100); }
        .crm-stage-count { font-size: 2rem; font-weight: 700; font-family: var(--font-sans); }
        .crm-stage-label { font-size: 0.82rem; color: var(--gray-500); margin-top: 4px; }
        .cg-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .cg-admin-card { }
        .cg-avatar-sm { width: 44px; height: 44px; background: var(--charcoal); color: var(--white); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem; flex-shrink: 0; }
        .cg-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .cg-stat label { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--gray-400); display: block; margin-bottom: 2px; }
        .cg-stat-value { font-size: 0.88rem; color: var(--charcoal); font-weight: 600; }
        @media (max-width: 1100px) { .dash-stats { grid-template-columns: repeat(2,1fr); } .crm-stages { grid-template-columns: repeat(2,1fr); } .cg-grid { grid-template-columns: 1fr; } .cg-stats-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 860px) { .portal-sidebar { display: none; } .portal-topbar, .dash-stats { padding: 16px; } }
      `}</style>
    </div>
  );
}

function ClientTable({ clients, full }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Client</th>
          <th>Neighborhood</th>
          <th>Care Type</th>
          <th>Caregiver</th>
          {full && <th>Phone</th>}
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {clients.map(c => (
          <tr key={c.id}>
            <td><strong style={{ color: 'var(--charcoal)' }}>{c.name}</strong></td>
            <td>{c.address}</td>
            <td>{c.care}</td>
            <td style={{ color: c.caregiver === 'Unassigned' ? 'var(--red)' : undefined }}>{c.caregiver}</td>
            {full && <td>{c.phone}</td>}
            <td><span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span></td>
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
        {leads.map(l => (
          <tr key={l.id}>
            <td><strong style={{ color: 'var(--charcoal)' }}>{l.name}</strong></td>
            <td>{l.source}</td>
            {full && <td>{l.phone}</td>}
            <td>{l.date}</td>
            <td><span className={`badge ${STATUS_BADGE[l.status]}`}>{l.status}</span></td>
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

function CgStat({ label, value }) {
  return (
    <div className="cg-stat">
      <label>{label}</label>
      <div className="cg-stat-value">{value}</div>
    </div>
  );
}
