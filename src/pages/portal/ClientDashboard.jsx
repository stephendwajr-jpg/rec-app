import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, Clock, User, Car, Heart, Bell, ChevronRight,
  CheckCircle, AlertCircle, Plus, LogOut, Home, Settings
} from 'lucide-react';

const UPCOMING = [
  { id: 1, type: 'care', caregiver: 'Maria Thompson', date: 'Mon, May 12', time: '9:00 AM – 1:00 PM', service: 'Personal Care', status: 'confirmed' },
  { id: 2, type: 'transport', caregiver: 'James Wilson', date: 'Wed, May 14', time: '10:30 AM', service: 'Doctor Appointment – Dr. Chen', status: 'confirmed' },
  { id: 3, type: 'care', caregiver: 'Maria Thompson', date: 'Thu, May 15', time: '9:00 AM – 1:00 PM', service: 'Personal Care', status: 'pending' },
];

const CAREGIVER = {
  name: 'Maria Thompson',
  title: 'Certified Home Health Aide',
  rating: 4.9,
  visits: 32,
  since: 'March 2025',
  tags: ['Personal Care', 'Meal Prep', 'Companion'],
};

const ACTIVITY = [
  { icon: CheckCircle, text: 'Visit completed — Maria Thompson', sub: 'May 9 · 9:00 AM–1:00 PM', color: 'var(--green)' },
  { icon: Car, text: 'Transportation — Dr. Williams appt.', sub: 'May 7 · 11:00 AM', color: 'var(--charcoal)' },
  { icon: Bell, text: 'New message from care coordinator', sub: 'May 6', color: 'var(--gold)' },
  { icon: CheckCircle, text: 'Visit completed — Maria Thompson', sub: 'May 5 · 9:00 AM–1:00 PM', color: 'var(--green)' },
];

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="portal-layout">
      {/* Sidebar */}
      <aside className="portal-sidebar">
        <div className="portal-logo">
          <div className="logo-mark">REC</div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', color: 'var(--white)', fontSize: '0.9rem' }}>Reliable Elderly Care</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>Client Portal</div>
          </div>
        </div>

        <nav className="portal-nav">
          {[
            { id: 'overview', icon: Home, label: 'Overview' },
            { id: 'schedule', icon: Calendar, label: 'Schedule' },
            { id: 'caregiver', icon: User, label: 'My Caregiver' },
            { id: 'transport', icon: Car, label: 'Transportation' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map(({ id, icon: Icon, label }) => (
            <button key={id} className={`portal-nav-item${activeTab === id ? ' active' : ''}`} onClick={() => setActiveTab(id)}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>

        <div className="portal-user">
          <div className="portal-user-avatar">JD</div>
          <div>
            <div style={{ fontSize: '0.88rem', color: 'var(--white)', fontWeight: 600 }}>Jean Davis</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Client</div>
          </div>
          <Link to="/portal/login" style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.4)' }} title="Sign out">
            <LogOut size={16} />
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="portal-main">
        <div className="portal-topbar">
          <div>
            <h2>Good morning, Jean 👋</h2>
            <p>Here's your care overview for this week.</p>
          </div>
          <button className="btn btn-primary btn-sm"><Plus size={15} /> Book Appointment</button>
        </div>

        {/* Stats */}
        <div className="dash-stats">
          {[
            { icon: Calendar, label: 'Upcoming Visits', value: '3', color: 'var(--charcoal)' },
            { icon: CheckCircle, label: 'Visits This Month', value: '8', color: 'var(--green)' },
            { icon: Car, label: 'Rides Scheduled', value: '2', color: 'var(--gold)' },
            { icon: Heart, label: 'Care Rating', value: '4.9★', color: '#e11d48' },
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
          {/* Upcoming */}
          <div className="dash-section">
            <div className="dash-section-header">
              <h3>Upcoming Appointments</h3>
              <button className="btn btn-sm btn-outline">View All</button>
            </div>
            <div className="appointment-list">
              {UPCOMING.map((appt) => (
                <div key={appt.id} className="appt-item">
                  <div className={`appt-type-icon ${appt.type}`}>
                    {appt.type === 'care' ? <Heart size={16} /> : <Car size={16} />}
                  </div>
                  <div className="appt-info">
                    <div className="appt-service">{appt.service}</div>
                    <div className="appt-meta">
                      <span><Calendar size={12} />{appt.date}</span>
                      <span><Clock size={12} />{appt.time}</span>
                      <span><User size={12} />{appt.caregiver}</span>
                    </div>
                  </div>
                  <span className={`badge ${appt.status === 'confirmed' ? 'badge-green' : 'badge-gold'}`}>
                    {appt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Caregiver */}
          <div className="dash-section">
            <div className="dash-section-header">
              <h3>My Caregiver</h3>
              <button className="btn btn-sm btn-outline">Message</button>
            </div>
            <div className="caregiver-card">
              <div className="cg-avatar">{CAREGIVER.name.split(' ').map(w=>w[0]).join('')}</div>
              <div className="cg-info">
                <div className="cg-name">{CAREGIVER.name}</div>
                <div className="cg-title">{CAREGIVER.title}</div>
                <div className="cg-stats">
                  <span>⭐ {CAREGIVER.rating}</span>
                  <span>{CAREGIVER.visits} visits</span>
                  <span>Since {CAREGIVER.since}</span>
                </div>
                <div className="cg-tags">
                  {CAREGIVER.tags.map(t => <span key={t} className="badge badge-navy">{t}</span>)}
                </div>
              </div>
            </div>
            <div className="section-divider" />
            <div className="dash-section-header" style={{ marginTop: 0 }}>
              <h3>Recent Activity</h3>
            </div>
            <ul className="activity-list">
              {ACTIVITY.map(({ icon: Icon, text, sub, color }) => (
                <li key={text + sub}>
                  <Icon size={16} style={{ color, flexShrink: 0 }} />
                  <div>
                    <div className="activity-text">{text}</div>
                    <div className="activity-sub">{sub}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <style>{`
        .portal-layout { display: flex; min-height: 100vh; }
        .portal-sidebar {
          width: 240px; flex-shrink: 0;
          background: var(--charcoal);
          display: flex; flex-direction: column;
          padding: 24px 16px;
          position: sticky; top: 0; height: 100vh; overflow-y: auto;
        }
        .portal-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 32px; }
        .portal-logo .logo-mark {
          width: 36px; height: 36px; background: var(--sage); color: var(--charcoal);
          border-radius: 8px; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.8rem; font-family: var(--font-sans);
        }
        .portal-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .portal-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 12px; border-radius: var(--radius);
          font-size: 0.88rem; font-weight: 500; color: rgba(255,255,255,0.6);
          transition: all 0.15s; font-family: var(--font-sans);
          text-align: left;
        }
        .portal-nav-item:hover { background: rgba(255,255,255,0.06); color: var(--white); }
        .portal-nav-item.active { background: rgba(255,255,255,0.1); color: var(--white); }
        .portal-user {
          display: flex; align-items: center; gap: 10px;
          padding: 12px;
          border-top: 1px solid rgba(255,255,255,0.08);
          margin-top: auto;
        }
        .portal-user-avatar {
          width: 32px; height: 32px; background: var(--sage); color: var(--charcoal);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 0.78rem; font-weight: 700;
        }
        .portal-main { flex: 1; background: var(--gray-50); min-height: 100vh; overflow-y: auto; }
        .portal-topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 24px 32px; background: var(--white);
          border-bottom: 1px solid var(--gray-200);
        }
        .portal-topbar h2 { font-size: 1.3rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .portal-topbar p { font-size: 0.85rem; color: var(--gray-500); margin-top: 2px; }
        .dash-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 16px; padding: 24px 32px;
        }
        .dash-stat {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 20px;
          display: flex; align-items: center; gap: 14px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--gray-100);
        }
        .dash-stat-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .dash-stat-value { font-size: 1.4rem; font-weight: 700; color: var(--charcoal); font-family: var(--font-sans); }
        .dash-stat-label { font-size: 0.78rem; color: var(--gray-500); margin-top: 2px; }
        .dash-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px; padding: 0 32px 32px; }
        .dash-section { background: var(--white); border-radius: var(--radius-lg); padding: 24px; border: 1px solid var(--gray-100); }
        .dash-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
        .dash-section-header h3 { font-size: 0.95rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
        .appointment-list { display: flex; flex-direction: column; gap: 12px; }
        .appt-item { display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--gray-50); border-radius: var(--radius); }
        .appt-type-icon {
          width: 36px; height: 36px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .appt-type-icon.care { background: #ffe4e6; color: #e11d48; }
        .appt-type-icon.transport { background: #dbeafe; color: #1d4ed8; }
        .appt-info { flex: 1; min-width: 0; }
        .appt-service { font-size: 0.88rem; font-weight: 600; color: var(--charcoal); margin-bottom: 4px; }
        .appt-meta { display: flex; gap: 10px; flex-wrap: wrap; }
        .appt-meta span { display: flex; align-items: center; gap: 4px; font-size: 0.75rem; color: var(--gray-500); }
        .caregiver-card { display: flex; gap: 16px; margin-bottom: 16px; }
        .cg-avatar {
          width: 56px; height: 56px; background: var(--charcoal); color: var(--white);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1rem; flex-shrink: 0;
        }
        .cg-name { font-weight: 700; color: var(--charcoal); font-size: 0.95rem; }
        .cg-title { font-size: 0.78rem; color: var(--gray-500); margin-bottom: 6px; }
        .cg-stats { display: flex; gap: 10px; font-size: 0.78rem; color: var(--gray-500); margin-bottom: 8px; }
        .cg-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .section-divider { height: 1px; background: var(--gray-100); margin: 16px 0; }
        .activity-list { display: flex; flex-direction: column; gap: 12px; }
        .activity-list li { display: flex; align-items: flex-start; gap: 10px; }
        .activity-text { font-size: 0.85rem; color: var(--gray-700); font-weight: 500; }
        .activity-sub { font-size: 0.75rem; color: var(--gray-400); margin-top: 2px; }
        @media (max-width: 1100px) {
          .dash-stats { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 860px) {
          .portal-sidebar { display: none; }
          .dash-grid { grid-template-columns: 1fr; }
          .portal-topbar { padding: 16px; }
          .dash-stats { padding: 16px; }
          .dash-grid { padding: 0 16px 24px; }
        }
        @media (max-width: 640px) {
          .dash-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}
