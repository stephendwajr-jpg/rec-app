import { useState } from 'react';
import { X, Calendar, Clock } from 'lucide-react';
import { useData } from '../../context/DataContext';

const SERVICES = ['Personal Care', 'Transportation', 'Companion Care', 'Post-Hospital Care'];
const TIMES = ['7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];
const DURATIONS = ['1 hour','2 hours','3 hours','4 hours','6 hours','8 hours'];

export default function BookingModal({ onClose, defaultService }) {
  const { addBooking } = useData();
  const [form, setForm] = useState({ service: defaultService || '', date: '', time: '', duration: '2 hours', notes: '' });
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    addBooking(form);
    setDone(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        {done ? (
          <div className="modal-success">
            <div className="success-check">✓</div>
            <h3>Request Submitted!</h3>
            <p>Your appointment request has been received. A care coordinator will confirm within 24 hours.</p>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h3>Book an Appointment</h3>
              <button className="modal-close" onClick={onClose}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Service Type</label>
                <select required value={form.service} onChange={set('service')}>
                  <option value="">Select a service…</option>
                  {SERVICES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="modal-row-2">
                <div className="form-group">
                  <label><Calendar size={13} /> Date</label>
                  <input required type="date" min={today} value={form.date} onChange={set('date')} />
                </div>
                <div className="form-group">
                  <label><Clock size={13} /> Start Time</label>
                  <select required value={form.time} onChange={set('time')}>
                    <option value="">Select…</option>
                    {TIMES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Duration</label>
                <select value={form.duration} onChange={set('duration')}>
                  {DURATIONS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Notes (optional)</label>
                <textarea rows={3} value={form.notes} onChange={set('notes')} placeholder="Special instructions, medications, destination address…" />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Submit Request</button>
              </div>
            </form>
          </>
        )}

        <style>{`
          .modal-overlay {
            position: fixed; inset: 0; background: rgba(30,42,38,0.55);
            display: flex; align-items: center; justify-content: center;
            z-index: 1000; padding: 16px; backdrop-filter: blur(3px);
          }
          .modal-box {
            background: var(--white); border-radius: var(--radius-lg);
            width: 100%; max-width: 480px; box-shadow: var(--shadow-lg);
            max-height: 90vh; overflow-y: auto;
          }
          .modal-header {
            display: flex; align-items: center; justify-content: space-between;
            padding: 22px 24px 16px; border-bottom: 1px solid var(--gray-100);
          }
          .modal-header h3 { font-size: 1.05rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
          .modal-close { color: var(--gray-400); padding: 4px; border-radius: 6px; }
          .modal-close:hover { background: var(--gray-100); color: var(--charcoal); }
          .modal-form { padding: 20px 24px; display: flex; flex-direction: column; gap: 4px; }
          .modal-form .form-group { margin-bottom: 12px; }
          .modal-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
          .modal-footer {
            display: flex; gap: 10px; justify-content: flex-end;
            padding-top: 16px; border-top: 1px solid var(--gray-100); margin-top: 4px;
          }
          .modal-success {
            padding: 48px 32px; display: flex; flex-direction: column;
            align-items: center; text-align: center; gap: 12px;
          }
          .success-check {
            width: 64px; height: 64px; background: var(--sage-muted); color: var(--sage);
            border-radius: 50%; display: flex; align-items: center; justify-content: center;
            font-size: 1.8rem; font-weight: 700; margin-bottom: 8px;
          }
          .modal-success h3 { font-size: 1.25rem; color: var(--charcoal); font-family: var(--font-sans); font-weight: 700; }
          .modal-success p { font-size: 0.88rem; color: var(--gray-500); max-width: 300px; line-height: 1.6; }
        `}</style>
      </div>
    </div>
  );
}
