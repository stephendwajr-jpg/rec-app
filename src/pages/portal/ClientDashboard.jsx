import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar, Clock, User, Car, Heart, Bell, CheckCircle,
  Plus, LogOut, Home, Settings, AlertCircle, Phone, Star,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import BookingModal from '../../components/portal/BookingModal';

const STATUS_BADGE = {
  confirmed: 'badge-green',
  pending: 'badge-gold',
  completed: 'badge-navy',
  cancelled: 'badge-red',
};

function fmt(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function ApptRow({ appt }) {
  return (
    <div className="appt-item">
      <div className={`appt-type-icon ${appt.service === 'Transportation' ? 'transport' : 'care'}`}>
        {appt.service === 'Transportation' ? <Car size={16} /> : <Heart size={16} />}
      </div>
      <div className="appt-info">
        <div className="appt-service">{appt.service}</div>
        <div className="appt-meta">
          <span><Calendar size={12} />{fmt(appt.date)}</span>
          <span><Clock size={12} />{appt.time} · {appt.duration}</span>
          {appt.caregiver && <span><User size={12} />{appt.caregiver}</span>}
        </div>
        {appt.notes && <div className="appt-notes">{appt.notes}</div>}
      </div>
      <span className={`badge ${STATUS_BADGE[appt.status]}`}>{appt.status}</span>
    </div>
  );
}

export default function ClientDashboard() {
  const { user, logout, updateProfile } = useAuth();
  const { bookings, caregivers } = useData();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [showBooking, setShowBooking] = useState(false);
  const [bookingService, setBookingService] = useState('');
  const [scheduleFilter, setScheduleFilter] = useState('upcoming');
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '', emergency: user?.emergency || '' });
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const upcoming = bookings.filter(b => b.date >= today && b.status !== 'cancelled');
  const rides = bookings.filter(b => b.service === 'Transportation');
  const thisMonth = bookings.filter(b => b.status === 'completed' && b.date.startsWith('2026-05'));

  const assignedCaregiver = caregivers.find(cg =>
    bookings.some(b => b.caregiver === cg.name && b.status !== 'cancelled')
  ) || caregivers[0];

  const filteredSchedule = bookings.filter(b => {
    if (scheduleFilter === 'upcoming') return b.date >= today && b.status !== 'completed' && b.status !== 'cancelled';
    if (scheduleFilter === 'completed') return b.status === 'completed';
    if (scheduleFilter === 'pending') return b.status === 'pending';
    return true;
  }).sort((a, b) => a.date.localeCompare(b.date));

  const openBooking = (service = '') => { setBookingService(service); setShowBooking(true); };

  const handleLogout = () => { logout(); navigate('/portal/login'); };

  const saveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'CL';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const NAV = [
    { id: 'overview', icon: Home, label: 'Overview' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'caregiver', icon: User, label: 'My Caregiver' },
    { id: 'transportation', icon: Car, label: 'Transportation' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <div className="portal-logo">
          <div className="logo-mark">REC</div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', color: 'var(--white)', fontSize: '0.9rem' }}>Reliable Elderly Care</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>Client Portal</div>
          </div>
        </div>
        <nav className="portal-nav">
          {NAV.map(({ id, icon: Icon, label }) => (
            <button key={id} className={`portal-nav-item${tab === id ? ' active' : ''}`} onClick={() => setTab(id)}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>
        <div className="portal-user">
          <div className="portal-user-avatar">{initials}</div>
          <div>
            <div style={{ fontSize: '0.88rem', color: 'var(--white)', fontWeight: 600 }}>{user?.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Client</div>
          </div>
          <button onClick={handleLogout} style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.4)' }} title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      <main className="portal-main">
        {/* ── OVERVIEW ── */}
        {tab === 'overview' && (
          <>
            <div className="portal-topbar">
              <div>
                <h2>{greeting}, {user?.name?.split(' ')[0]} 👋</h2>
                <p>Here's your care overview for this week.</p>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => openBooking()}>
                <Plus size={15} /> Book Appointment
              </button>
            </div>
            <div className="dash-stats">
              {[
                { icon: Calendar, label: 'Upcoming Visits', value: upcoming.length, color: 'var(--charcoal)' },
                { icon: CheckCircle, label: 'Visits This Month', value: thisMonth.length, color: 'var(--green)' },
                { icon: Car, label: 'Rides Scheduled', value: rides.filter(b => b.date >= today).length, color: 'var(--gold)' },
                { icon: Heart, label: 'Care Rating', value: `${assignedCaregiver.rating}★`, color: '#e11d48' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="dash-stat">
                  <div className="dash-stat-icon" style={{ background: color + '18', color }}><Icon size={20} /></div>
                  <div>
                    <div className="dash-stat-value">{value}</div>
                    <div className="dash-stat-label">{label}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="dash-grid">
              <div className="dash-section">
                <div className="dash-section-header">
                  <h3>Upcoming Appointments</h3>
                  <button className="btn btn-sm btn-outline" onClick={() => setTab('schedule')}>View All</button>
                </div>
                <div className="appointment-list">
                  {upcoming.length === 0
                    ? <EmptyState icon={<Calendar size={32} />} text="No upcoming appointments." action={() => openBooking()} actionLabel="Book Now" />
                    : upcoming.slice(0, 3).map(a => <ApptRow key={a.id} appt={a} />)}
                </div>
              </div>
              <div className="dash-section">
                <div className="dash-section-header">
                  <h3>My Caregiver</h3>
                  <button className="btn btn-sm btn-outline" onClick={() => setTab('caregiver')}>View Profile</button>
                </div>
                <CaregiverCard cg={assignedCaregiver} />
                <div className="section-divider" />
                <h3 style={{ fontSize: '0.95rem', color: 'var(--charcoal)', fontWeight: 700, marginBottom: 12 }}>Recent Activity</h3>
                <ul className="activity-list">
                  {bookings.filter(b => b.status === 'completed').slice(0, 3).map(b => (
                    <li key={b.id}>
                      <CheckCircle size={16} style={{ color: 'var(--green)', flexShrink: 0 }} />
                      <div>
                        <div className="activity-text">{b.service} completed{b.caregiver ? ` — ${b.caregiver}` : ''}</div>
                        <div className="activity-sub">{fmt(b.date)} · {b.time}</div>
                      </div>
                    </li>
                  ))}
                  {bookings.filter(b => b.status === 'pending').map(b => (
                    <li key={b.id + '-p'}>
                      <AlertCircle size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                      <div>
                        <div className="activity-text">Awaiting confirmation — {b.service}</div>
                        <div className="activity-sub">{fmt(b.date)} · {b.time}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {/* ── SCHEDULE ── */}
        {tab === 'schedule' && (
          <>
            <div className="portal-topbar">
              <div><h2>My Schedule</h2><p>All appointments and care visits.</p></div>
              <button className="btn btn-primary btn-sm" onClick={() => openBooking()}><Plus size={15} /> New Booking</button>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="filter-tabs">
                {[['upcoming','Upcoming'],['all','All'],['pending','Pending'],['completed','Completed']].map(([v,l]) => (
                  <button key={v} className={`filter-tab${scheduleFilter===v?' active':''}`} onClick={() => setScheduleFilter(v)}>{l}</button>
                ))}
              </div>
              <div className="dash-section" style={{ marginTop: 16 }}>
                {filteredSchedule.length === 0
                  ? <EmptyState icon={<Calendar size={32} />} text="No appointments in this category." action={() => openBooking()} actionLabel="Book Appointment" />
                  : <div className="appointment-list">{filteredSchedule.map(a => <ApptRow key={a.id} appt={a} />)}</div>}
              </div>
            </div>
          </>
        )}

        {/* ── CAREGIVER ── */}
        {tab === 'caregiver' && (
          <>
            <div className="portal-topbar">
              <div><h2>My Caregiver</h2><p>Your assigned care professional.</p></div>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="dash-section">
                <div className="cg-profile">
                  <div className="cg-avatar-lg">{assignedCaregiver.name.split(' ').map(w=>w[0]).join('')}</div>
                  <div className="cg-details">
                    <div className="cg-name-lg">{assignedCaregiver.name}</div>
                    <div className="cg-title-lg">{assignedCaregiver.title}</div>
                    <div className="cg-meta-row">
                      <span>⭐ {assignedCaregiver.rating} rating</span>
                      <span>· {assignedCaregiver.visits} total visits</span>
                      <span>· With REC since {assignedCaregiver.since}</span>
                    </div>
                    <div className="cg-tags" style={{ marginTop: 10 }}>
                      {assignedCaregiver.tags.map(t => <span key={t} className="badge badge-green">{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="section-divider" style={{ margin: '24px 0' }} />
                <div className="cg-info-grid">
                  <InfoItem label="Availability" value={assignedCaregiver.availability} />
                  <InfoItem label="Phone" value={assignedCaregiver.phone} />
                  <InfoItem label="Visits With You" value={bookings.filter(b => b.caregiver === assignedCaregiver.name && b.status === 'completed').length + ' completed'} />
                  <InfoItem label="Next Visit" value={upcoming.find(b => b.caregiver === assignedCaregiver.name) ? fmt(upcoming.find(b => b.caregiver === assignedCaregiver.name).date) : 'None scheduled'} />
                </div>
                <div className="section-divider" style={{ margin: '24px 0' }} />
                <div className="dash-section-header" style={{ marginBottom: 16 }}>
                  <h3>Visit History with {assignedCaregiver.name.split(' ')[0]}</h3>
                </div>
                <div className="appointment-list">
                  {bookings.filter(b => b.caregiver === assignedCaregiver.name).length === 0
                    ? <p style={{ color: 'var(--gray-400)', fontSize: '0.88rem' }}>No visit history yet.</p>
                    : bookings.filter(b => b.caregiver === assignedCaregiver.name).map(a => <ApptRow key={a.id} appt={a} />)}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── TRANSPORTATION ── */}
        {tab === 'transportation' && (
          <>
            <div className="portal-topbar">
              <div><h2>Transportation</h2><p>Manage your medical and errand rides.</p></div>
              <button className="btn btn-primary btn-sm" onClick={() => openBooking('Transportation')}><Plus size={15} /> Book a Ride</button>
            </div>
            <div style={{ padding: '24px 32px' }}>
              <div className="dash-stats" style={{ padding: 0, marginBottom: 20 }}>
                {[
                  { label: 'Upcoming Rides', value: rides.filter(b => b.date >= today).length, color: 'var(--gold)' },
                  { label: 'Completed Rides', value: rides.filter(b => b.status === 'completed').length, color: 'var(--green)' },
                  { label: 'Regular Driver', value: 'James Wilson', color: 'var(--charcoal)', wide: true },
                ].map(({ label, value, color }) => (
                  <div key={label} className="dash-stat">
                    <div>
                      <div className="dash-stat-value" style={{ color }}>{value}</div>
                      <div className="dash-stat-label">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="dash-section">
                <div className="dash-section-header"><h3>All Rides</h3></div>
                {rides.length === 0
                  ? <EmptyState icon={<Car size={32} />} text="No rides scheduled." action={() => openBooking('Transportation')} actionLabel="Book a Ride" />
                  : <div className="appointment-list">{rides.sort((a,b) => b.date.localeCompare(a.date)).map(a => <ApptRow key={a.id} appt={a} />)}</div>}
              </div>
            </div>
          </>
        )}

        {/* ── SETTINGS ── */}
        {tab === 'settings' && (
          <>
            <div className="portal-topbar">
              <div><h2>Account Settings</h2><p>Update your personal information.</p></div>
            </div>
            <div style={{ padding: '24px 32px', maxWidth: 600 }}>
              <div className="dash-section">
                <h3 style={{ marginBottom: 20 }}>Personal Information</h3>
                {saved && <div style={{ background: 'var(--sage-muted)', color: 'var(--sage)', borderRadius: 'var(--radius)', padding: '10px 14px', fontSize: '0.88rem', marginBottom: 16 }}>Profile saved successfully.</div>}
                <form onSubmit={saveProfile}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input value={profileForm.name} onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input value={profileForm.phone} onChange={e => setProfileForm(f => ({ ...f, phone: e.target.value }))} placeholder="(773) 555-0000" type="tel" />
                  </div>
                  <div className="form-group">
                    <label>Home Address</label>
                    <input value={profileForm.address} onChange={e => setProfileForm(f => ({ ...f, address: e.target.value }))} placeholder="Street, City, State ZIP" />
                  </div>
                  <div className="form-group">
                    <label>Emergency Contact</label>
                    <input value={profileForm.emergency} onChange={e => setProfileForm(f => ({ ...f, emergency: e.target.value }))} placeholder="Name and phone number" />
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="submit" className="btn btn-primary btn-sm">Save Changes</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>Sign Out</button>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </main>

      {showBooking && <BookingModal defaultService={bookingService} onClose={() => setShowBooking(false)} />}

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
        .dash-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px; padding: 0 32px 32px; }
        .dash-section { background: var(--white); border-radius: var(--radius-lg); padding: 24px; border: 1px solid var(--gray-100); }
        .dash-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .dash-section-header h3 { font-size: 0.95rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .appointment-list { display: flex; flex-direction: column; gap: 10px; }
        .appt-item { display: flex; align-items: flex-start; gap: 12px; padding: 12px; background: var(--gray-50); border-radius: var(--radius); }
        .appt-type-icon { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
        .appt-type-icon.care { background: #ffe4e6; color: #e11d48; }
        .appt-type-icon.transport { background: #dbeafe; color: #1d4ed8; }
        .appt-info { flex: 1; min-width: 0; }
        .appt-service { font-size: 0.88rem; font-weight: 600; color: var(--charcoal); margin-bottom: 4px; }
        .appt-meta { display: flex; gap: 10px; flex-wrap: wrap; }
        .appt-meta span { display: flex; align-items: center; gap: 4px; font-size: 0.75rem; color: var(--gray-500); }
        .appt-notes { font-size: 0.75rem; color: var(--gray-400); margin-top: 4px; font-style: italic; }
        .section-divider { height: 1px; background: var(--gray-100); margin: 16px 0; }
        .activity-list { display: flex; flex-direction: column; gap: 12px; }
        .activity-list li { display: flex; align-items: flex-start; gap: 10px; }
        .activity-text { font-size: 0.85rem; color: var(--gray-700); font-weight: 500; }
        .activity-sub { font-size: 0.75rem; color: var(--gray-400); margin-top: 2px; }
        .filter-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-tab { padding: 7px 16px; border-radius: 999px; font-size: 0.83rem; font-weight: 500; background: var(--white); border: 1.5px solid var(--gray-200); color: var(--gray-600); cursor: pointer; font-family: var(--font-sans); transition: all 0.15s; }
        .filter-tab.active { background: var(--charcoal); color: var(--white); border-color: var(--charcoal); }
        .cg-profile { display: flex; gap: 20px; align-items: flex-start; }
        .cg-avatar-lg { width: 72px; height: 72px; background: var(--charcoal); color: var(--white); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.3rem; flex-shrink: 0; }
        .cg-name-lg { font-size: 1.2rem; font-weight: 700; color: var(--charcoal); font-family: var(--font-sans); }
        .cg-title-lg { font-size: 0.85rem; color: var(--gray-500); margin-bottom: 8px; }
        .cg-meta-row { font-size: 0.82rem; color: var(--gray-500); }
        .cg-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .info-item label { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--gray-400); display: block; margin-bottom: 4px; }
        .info-item value, .info-value { font-size: 0.9rem; color: var(--charcoal); font-weight: 500; }
        @media (max-width: 1100px) { .dash-stats { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 860px) {
          .portal-sidebar { display: none; }
          .dash-grid { grid-template-columns: 1fr; }
          .portal-topbar, .dash-stats { padding: 16px; }
          .dash-grid { padding: 0 16px 24px; }
        }
        @media (max-width: 640px) { .dash-stats { grid-template-columns: 1fr 1fr; } }
      `}</style>
    </div>
  );
}

function CaregiverCard({ cg }) {
  return (
    <div className="caregiver-card" style={{ display: 'flex', gap: 16 }}>
      <div className="cg-avatar">{cg.name.split(' ').map(w=>w[0]).join('')}</div>
      <div className="cg-info">
        <div className="cg-name">{cg.name}</div>
        <div className="cg-title">{cg.title}</div>
        <div className="cg-stats">
          <span>⭐ {cg.rating}</span>
          <span>{cg.visits} visits</span>
          <span>Since {cg.since}</span>
        </div>
        <div className="cg-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          {cg.tags.map(t => <span key={t} className="badge badge-navy">{t}</span>)}
        </div>
      </div>
      <style>{`
        .cg-avatar { width: 52px; height: 52px; background: var(--charcoal); color: var(--white); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1rem; flex-shrink: 0; }
        .cg-name { font-weight: 700; color: var(--charcoal); font-size: 0.95rem; }
        .cg-title { font-size: 0.78rem; color: var(--gray-500); margin-bottom: 6px; }
        .cg-stats { display: flex; gap: 10px; font-size: 0.78rem; color: var(--gray-500); flex-wrap: wrap; }
      `}</style>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="info-item">
      <label>{label}</label>
      <div className="info-value">{value}</div>
    </div>
  );
}

function EmptyState({ icon, text, action, actionLabel }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', gap: 12, color: 'var(--gray-400)' }}>
      <div style={{ opacity: 0.4 }}>{icon}</div>
      <p style={{ fontSize: '0.88rem', color: 'var(--gray-500)' }}>{text}</p>
      {action && <button className="btn btn-primary btn-sm" onClick={action}>{actionLabel}</button>}
    </div>
  );
}
