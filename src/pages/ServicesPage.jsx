import { Link } from 'react-router-dom';
import { Heart, Car, Coffee, Activity, Home, Moon, CheckCircle, ArrowRight } from 'lucide-react';

const homeServices = [
  { icon: Heart, name: 'Personal Care', desc: 'Bathing, grooming, dressing, and hygiene assistance.' },
  { icon: Activity, name: 'Medication Reminders', desc: 'On-time reminders and medication organization.' },
  { icon: Home, name: 'Light Housekeeping', desc: 'Laundry, dishes, vacuuming, and tidying up.' },
  { icon: Coffee, name: 'Meal Preparation', desc: 'Nutritious home-cooked meals tailored to dietary needs.' },
  { icon: Moon, name: 'Overnight Care', desc: 'Overnight supervision and assistance for peace of mind.' },
  { icon: Heart, name: 'Companion Care', desc: 'Conversation, games, walks, and social engagement.' },
];

const transportServices = [
  'Medical appointments (doctor, specialist, dialysis)',
  'Pharmacy pickups and prescription management',
  'Grocery shopping and errands',
  'Social activities, church, and community events',
  'Family visits and special occasions',
  'Airport and travel assistance',
];

const plans = [
  {
    name: 'Basic',
    price: 'From $22/hr',
    desc: 'Flexible hourly care for essential daily needs.',
    features: ['Personal care & hygiene', 'Medication reminders', 'Companion care', 'Light meal prep', 'Minimum 3 hrs/visit'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Standard',
    price: 'From $18/hr',
    desc: 'Most popular — ideal for regular ongoing care.',
    features: ['All Basic features', 'Light housekeeping', 'Grocery assistance', 'Family progress reports', 'Dedicated care coordinator', 'Minimum 20 hrs/week'],
    cta: 'Get Started',
    highlight: true,
  },
  {
    name: 'Full-Time',
    price: 'Custom',
    desc: 'Comprehensive daily care for higher needs.',
    features: ['All Standard features', 'Overnight care available', 'Transportation included', 'Chronic condition support', 'Post-hospital care', 'Priority matching'],
    cta: 'Contact Us',
    highlight: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="label">Our Services</span>
          <h1>Care That Comes to You</h1>
          <p>
            From a few hours of help each week to full-time live-in care,
            we tailor our services to fit your family's exact needs.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg">Get a Free Assessment <ArrowRight size={18} /></Link>
        </div>
      </section>

      {/* Home Care */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="label">In-Home Care</span>
            <h2>Compassionate Care at Home</h2>
            <p>Our trained caregivers provide a full range of personal and supportive care services in the comfort of your loved one's home.</p>
          </div>
          <div className="grid-3">
            {homeServices.map(({ icon: Icon, name, desc }) => (
              <div key={name} className="feature-tile">
                <div className="feature-tile-icon"><Icon size={22} /></div>
                <h4>{name}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="transport-split">
            <div>
              <span className="label">Senior Transportation</span>
              <h2>Reliable Rides, Every Time</h2>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.75, marginBottom: 24 }}>
                Missing medical appointments or losing independence due to lack of transportation is a real challenge
                for many Greater Chicago seniors. Our safe, punctual, door-to-door transport service keeps your loved one
                connected to care and community.
              </p>
              <ul className="transport-list">
                {transportServices.map((item) => (
                  <li key={item}><CheckCircle size={16} color="var(--green)" />{item}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-navy" style={{ marginTop: 28 }}>Book Transportation</Link>
            </div>
            <div className="transport-card">
              <Car size={48} color="var(--sage-light)" />
              <h3>Door-to-Door Service</h3>
              <p>We pick up and escort your loved one safely, wait during appointments, and bring them home.</p>
              <div className="transport-badges">
                <span className="badge badge-gold">Background Checked Drivers</span>
                <span className="badge badge-navy">ADA Accessible</span>
                <span className="badge badge-green">GPS Tracked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="label">Pricing</span>
            <h2>Simple, Transparent Pricing</h2>
            <p>No contracts, no surprises. Pay for the care you need, when you need it.</p>
          </div>
          <div className="pricing-grid">
            {plans.map(({ name, price, desc, features, cta, highlight }) => (
              <div key={name} className={`pricing-card${highlight ? ' highlight' : ''}`}>
                {highlight && <div className="pricing-badge">Most Popular</div>}
                <div className="pricing-name">{name}</div>
                <div className="pricing-price">{price}</div>
                <div className="pricing-desc">{desc}</div>
                <ul className="pricing-features">
                  {features.map((f) => (
                    <li key={f}><CheckCircle size={15} /> {f}</li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn ${highlight ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'center' }}>
                  {cta}
                </Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--gray-500)', fontSize: '0.88rem' }}>
            * Prices are estimates. Final pricing depends on care assessment. Insurance and Medicaid may apply.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Not Sure What You Need?</h2>
          <p>Our care coordinators will guide you through a free assessment to find the right level of care.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary btn-lg">Schedule Free Assessment</Link>
            <a href="tel:7735550100" className="btn btn-secondary btn-lg">Call (773) 555-0100</a>
          </div>
        </div>
      </section>

      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          padding: 140px 0 80px;
          text-align: center;
        }
        .page-hero .label { color: var(--sage-light); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 16px; font-family: var(--font-sans); }
        .page-hero h1 { font-size: clamp(2rem, 5vw, 3rem); color: var(--white); margin-bottom: 16px; }
        .page-hero p { font-size: 1.1rem; color: rgba(255,255,255,0.72); max-width: 520px; margin: 0 auto 32px; line-height: 1.7; }
        .feature-tile {
          padding: 28px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          transition: all 0.2s;
        }
        .feature-tile:hover { border-color: var(--sage-light); box-shadow: var(--shadow-md); }
        .feature-tile-icon {
          width: 48px; height: 48px;
          background: var(--sage-muted);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sage-light); margin-bottom: 16px;
        }
        .feature-tile h4 { font-size: 1rem; color: var(--charcoal); margin-bottom: 8px; font-family: var(--font-sans); font-weight: 600; }
        .feature-tile p { font-size: 0.88rem; color: var(--gray-600); line-height: 1.65; }
        .transport-split {
          display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;
        }
        .transport-split .label { color: var(--sage); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 12px; font-family: var(--font-sans); }
        .transport-split h2 { font-size: clamp(1.8rem, 3.5vw, 2.4rem); color: var(--charcoal); margin-bottom: 16px; }
        .transport-list { display: flex; flex-direction: column; gap: 10px; }
        .transport-list li { display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: var(--gray-700); }
        .transport-card {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          border-radius: var(--radius-lg);
          padding: 40px;
          text-align: center;
          color: var(--white);
        }
        .transport-card h3 { font-size: 1.3rem; margin: 16px 0 12px; }
        .transport-card p { font-size: 0.9rem; color: rgba(255,255,255,0.7); line-height: 1.7; margin-bottom: 24px; }
        .transport-badges { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
        .pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .pricing-card {
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: 36px 28px;
          position: relative;
          transition: box-shadow 0.2s;
        }
        .pricing-card.highlight {
          border-color: var(--sage-light);
          box-shadow: 0 0 0 1px var(--gold), var(--shadow-lg);
        }
        .pricing-badge {
          position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
          background: var(--sage); color: var(--charcoal);
          padding: 4px 16px; border-radius: 999px;
          font-size: 0.78rem; font-weight: 700; font-family: var(--font-sans);
          white-space: nowrap;
        }
        .pricing-name { font-size: 0.85rem; font-weight: 600; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; font-family: var(--font-sans); }
        .pricing-price { font-size: 1.8rem; font-weight: 700; color: var(--charcoal); margin-bottom: 8px; font-family: var(--font-sans); }
        .pricing-desc { font-size: 0.88rem; color: var(--gray-500); margin-bottom: 24px; }
        .pricing-features { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
        .pricing-features li { display: flex; align-items: center; gap: 8px; font-size: 0.88rem; color: var(--gray-700); }
        .pricing-features li svg { color: var(--green); flex-shrink: 0; }
        .cta-section {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          padding: 80px 0; text-align: center;
        }
        .cta-section h2 { color: var(--white); font-size: clamp(1.8rem, 4vw, 2.4rem); margin-bottom: 16px; }
        .cta-section p { color: rgba(255,255,255,0.72); margin-bottom: 36px; font-size: 1.05rem; }
        @media (max-width: 860px) {
          .transport-split { grid-template-columns: 1fr; }
          .pricing-grid { grid-template-columns: 1fr; max-width: 460px; margin: 0 auto; }
        }
        @media (max-width: 640px) {
          .transport-card { padding: 28px 20px; }
        }
      `}</style>
    </>
  );
}
