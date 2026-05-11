import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from 'lucide-react';

const careTypes = [
  'In-Home Personal Care',
  'Senior Transportation',
  'Companion Care',
  'Overnight Care',
  'Post-Hospital Care',
  'Not sure — need guidance',
];

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    address: '', city: '', careType: '', details: '',
    preferredContact: 'phone', urgency: 'within_week',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="submitted-screen">
        <div className="submitted-card">
          <div className="submitted-icon"><CheckCircle size={48} color="var(--green)" /></div>
          <h2>Request Received!</h2>
          <p>
            Thank you for reaching out. A Reliable Elderly Care coordinator will contact you within 24 hours
            to schedule your free assessment.
          </p>
          <div className="submitted-contact">
            <div><Phone size={16} /><span>You can also call us at (773) 555-0100</span></div>
            <div><Mail size={16} /><span>care@reliableelderlycare.com</span></div>
          </div>
          <button className="btn btn-navy" onClick={() => setSubmitted(false)}>Submit Another Request</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="label">Get Started</span>
          <h1>Let's Find the Right Care</h1>
          <p>Fill out the form below and a care coordinator will reach out within 24 hours for your free assessment.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Form */}
            <div className="contact-form-wrap">
              <h3>Care Request Form</h3>
              <p className="form-subtitle">All fields marked * are required.</p>
              <form onSubmit={handleSubmit}>
                <div className="grid-2">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input required value={form.firstName} onChange={set('firstName')} placeholder="Jane" />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input required value={form.lastName} onChange={set('lastName')} placeholder="Smith" />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={set('phone')} placeholder="(773) 555-0000" />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={form.email} onChange={set('email')} placeholder="jane@example.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Street Address *</label>
                  <input required value={form.address} onChange={set('address')} placeholder="123 Main St" />
                </div>
                <div className="form-group">
                  <label>City / Neighborhood *</label>
                  <input required value={form.city} onChange={set('city')} placeholder="Chatham, Englewood, South Shore…" />
                </div>
                <div className="form-group">
                  <label>Type of Care Needed *</label>
                  <select required value={form.careType} onChange={set('careType')}>
                    <option value="">Select care type…</option>
                    {careTypes.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>How soon do you need care?</label>
                  <select value={form.urgency} onChange={set('urgency')}>
                    <option value="immediately">Immediately (within 24–48 hours)</option>
                    <option value="within_week">Within this week</option>
                    <option value="within_month">Within the next month</option>
                    <option value="planning_ahead">Planning ahead (1–3 months)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Preferred Contact Method</label>
                  <div className="radio-group">
                    {['phone', 'email', 'text'].map((m) => (
                      <label key={m} className="radio-label">
                        <input type="radio" name="contact" value={m} checked={form.preferredContact === m} onChange={set('preferredContact')} />
                        {m.charAt(0).toUpperCase() + m.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Additional Details (optional)</label>
                  <textarea
                    value={form.details}
                    onChange={set('details')}
                    placeholder="Tell us more about care needs, schedule preferences, any medical conditions we should be aware of…"
                    rows={4}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? 'Submitting…' : <><Send size={18} /> Submit Care Request</>}
                </button>
                <p className="form-privacy">
                  Your information is private and will only be used to connect you with care services.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <div className="contact-sidebar">
              <div className="sidebar-card">
                <h4>Contact Us Directly</h4>
                <ul className="contact-details">
                  <li><Phone size={18} /><div><strong>Call or Text</strong><span>(773) 555-0100</span></div></li>
                  <li><Mail size={18} /><div><strong>Email</strong><span>care@reliableelderlycare.com</span></div></li>
                  <li><MapPin size={18} /><div><strong>Service Area</strong><span>Greater Chicago & surrounding neighborhoods</span></div></li>
                  <li><Clock size={18} /><div><strong>Office Hours</strong><span>Mon–Fri 8am–7pm<br />Sat–Sun 9am–5pm</span></div></li>
                </ul>
              </div>

              <div className="sidebar-card sidebar-dark">
                <h4>What Happens Next?</h4>
                <ol className="next-steps">
                  <li><div className="step-num">1</div><div><strong>We Call You</strong><p>A care coordinator reaches out within 24 hours.</p></div></li>
                  <li><div className="step-num">2</div><div><strong>Free Assessment</strong><p>We learn about your needs, preferences, and schedule.</p></div></li>
                  <li><div className="step-num">3</div><div><strong>Caregiver Match</strong><p>We match you with the best available caregiver.</p></div></li>
                  <li><div className="step-num">4</div><div><strong>Care Begins</strong><p>Start receiving care — often within 24–48 hours.</p></div></li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal) 100%);
          padding: 140px 0 80px; text-align: center;
        }
        .page-hero .label { color: var(--sage-light); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 16px; font-family: var(--font-sans); }
        .page-hero h1 { font-size: clamp(2rem, 5vw, 3rem); color: var(--white); margin-bottom: 16px; }
        .page-hero p { font-size: 1.1rem; color: rgba(255,255,255,0.72); max-width: 480px; margin: 0 auto; line-height: 1.7; }
        .contact-layout { display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; align-items: start; }
        .contact-form-wrap h3 { font-size: 1.4rem; color: var(--charcoal); margin-bottom: 6px; font-family: var(--font-sans); font-weight: 700; }
        .form-subtitle { font-size: 0.88rem; color: var(--gray-500); margin-bottom: 28px; }
        .form-privacy { font-size: 0.8rem; color: var(--gray-400); text-align: center; margin-top: 12px; }
        .radio-group { display: flex; gap: 20px; }
        .radio-label { display: flex; align-items: center; gap: 6px; font-size: 0.9rem; color: var(--gray-700); cursor: pointer; font-weight: 400; }
        .radio-label input { accent-color: var(--charcoal); width: 16px; height: 16px; }
        .sidebar-card {
          background: var(--white);
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: 28px;
          margin-bottom: 20px;
        }
        .sidebar-card h4 { font-size: 1rem; color: var(--charcoal); margin-bottom: 20px; font-family: var(--font-sans); font-weight: 700; }
        .sidebar-dark { background: var(--charcoal); border-color: transparent; }
        .sidebar-dark h4 { color: var(--white); }
        .contact-details { display: flex; flex-direction: column; gap: 16px; }
        .contact-details li { display: flex; align-items: flex-start; gap: 12px; }
        .contact-details li svg { color: var(--sage-light); flex-shrink: 0; margin-top: 2px; }
        .contact-details li > div { display: flex; flex-direction: column; gap: 2px; }
        .contact-details li strong { font-size: 0.85rem; color: var(--gray-700); font-weight: 600; }
        .contact-details li span { font-size: 0.88rem; color: var(--gray-600); }
        .next-steps { display: flex; flex-direction: column; gap: 16px; list-style: none; }
        .next-steps li { display: flex; gap: 12px; align-items: flex-start; }
        .step-num {
          width: 28px; height: 28px;
          background: var(--sage); color: var(--charcoal);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.82rem; flex-shrink: 0;
        }
        .next-steps li > div { }
        .next-steps li strong { font-size: 0.9rem; color: var(--white); display: block; margin-bottom: 4px; font-weight: 600; }
        .next-steps li p { font-size: 0.84rem; color: rgba(255,255,255,0.6); line-height: 1.5; margin: 0; }
        .submitted-screen {
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          padding: 40px 16px;
          background: var(--gray-50);
        }
        .submitted-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 48px 40px;
          text-align: center;
          max-width: 520px; width: 100%;
          box-shadow: var(--shadow-lg);
        }
        .submitted-icon { margin-bottom: 20px; }
        .submitted-card h2 { font-size: 1.8rem; color: var(--charcoal); margin-bottom: 16px; }
        .submitted-card > p { color: var(--gray-600); line-height: 1.75; margin-bottom: 28px; }
        .submitted-contact { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
        .submitted-contact div { display: flex; align-items: center; gap: 8px; justify-content: center; font-size: 0.9rem; color: var(--gray-700); }
        .submitted-contact div svg { color: var(--sage-light); }
        @media (max-width: 860px) {
          .contact-layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
