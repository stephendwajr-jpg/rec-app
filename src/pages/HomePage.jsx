import { Link } from 'react-router-dom';
import {
  Heart, Car, Star, Shield, Users, Clock, ChevronRight,
  CheckCircle, Phone, ArrowRight, MapPin
} from 'lucide-react';

const stats = [
  { value: '500+', label: 'Families Served' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'Support Available' },
  { value: '5★', label: 'Average Rating' },
];

const services = [
  {
    icon: Heart,
    title: 'In-Home Care',
    desc: 'Personal care, medication reminders, meal prep, light housekeeping, and companionship — all in the comfort of home.',
    link: '/services',
  },
  {
    icon: Car,
    title: 'Senior Transportation',
    desc: 'Safe, reliable rides to medical appointments, grocery runs, social events, and anywhere else life takes you.',
    link: '/services',
  },
  {
    icon: Users,
    title: 'Companion Care',
    desc: 'Meaningful social engagement and emotional support to combat loneliness and promote wellbeing.',
    link: '/services',
  },
];

const trust = [
  { icon: Shield, text: 'Background-checked caregivers' },
  { icon: CheckCircle, text: 'Licensed & insured' },
  { icon: Star, text: 'AI-matched to your needs' },
  { icon: Clock, text: 'Flexible scheduling' },
];

const testimonials = [
  {
    name: 'Denise W.',
    location: 'Englewood',
    stars: 5,
    text: 'REC has been a blessing for our family. The caregiver they matched with my mother is like a member of our family now. I can go to work knowing Mom is in good hands.',
  },
  {
    name: 'Marcus T.',
    location: 'Chatham',
    stars: 5,
    text: "The transportation service is so reliable. My father never misses a doctor's appointment anymore, and the drivers are so respectful and patient.",
  },
  {
    name: 'Sandra J.',
    location: 'South Shore',
    stars: 5,
    text: 'I looked everywhere for home care in Greater Chicago. REC actually understands our community. The booking process was easy and the caregiver is wonderful.',
  },
];

const faqs = [
  {
    q: 'How does caregiver matching work?',
    a: 'We use a combination of your care needs, location, schedule, and preferences to match you with the most compatible caregiver. Our AI system considers over 20 factors for each match.',
  },
  {
    q: 'What areas do you serve?',
    a: "We primarily serve Greater Chicago neighborhoods including Chatham, Englewood, South Shore, Auburn Gresham, Woodlawn, and surrounding areas.",
  },
  {
    q: 'How quickly can care start?',
    a: 'In many cases, we can begin care within 24–48 hours. We complete a free assessment, match you with a caregiver, and start on your schedule.',
  },
  {
    q: 'Is care covered by insurance?',
    a: 'We work with Medicaid, long-term care insurance, and private pay. Contact us for a free benefits check to understand your coverage options.',
  },
  {
    q: "Can I change caregivers if it's not a good fit?",
    a: 'Absolutely. Your comfort is our priority. If you ever need a different caregiver, just let us know and we will re-match you at no additional charge.',
  },
];

function Stars({ count = 5 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="var(--gold)" color="var(--gold)" />
      ))}
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <div className="faq-item">
      <div className="faq-q">{q}</div>
      <div className="faq-a">{a}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-text">
            <div className="badge badge-gold" style={{ marginBottom: 20 }}>
              <MapPin size={12} /> Serving Greater Chicago
            </div>
            <h1>Trusted Home Care for Your Loved Ones</h1>
            <p>
              Reliable Elderly Care connects Greater Chicago families with compassionate,
              background-checked caregivers — matched using smart technology, delivered with heart.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Care Today <ArrowRight size={18} />
              </Link>
              <a href="tel:7735550100" className="btn btn-secondary btn-lg">
                <Phone size={18} /> (773) 555-0100
              </a>
            </div>
            <div className="hero-trust">
              {trust.map(({ icon: Icon, text }) => (
                <div key={text} className="trust-item">
                  <Icon size={15} color="var(--sage-light)" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <div className="hero-card-icon"><Heart size={28} color="var(--white)" /></div>
              <div className="hero-card-content">
                <div className="hero-card-title">Free Care Assessment</div>
                <div className="hero-card-desc">Get matched with the perfect caregiver in 24 hours</div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-visual-inner">
                <div className="stat-grid">
                  {stats.map(({ value, label }) => (
                    <div key={label} className="stat-item">
                      <div className="stat-value">{value}</div>
                      <div className="stat-label">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">What We Offer</span>
            <h2>Comprehensive Care Services</h2>
            <p>From daily in-home assistance to reliable transportation, we have everything your family needs.</p>
          </div>
          <div className="grid-3">
            {services.map(({ icon: Icon, title, desc, link }) => (
              <div key={title} className="service-card">
                <div className="service-icon"><Icon size={26} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link to={link} className="service-link">
                  Learn more <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn btn-navy">View All Services & Pricing</Link>
          </div>
        </div>
      </section>

      {/* Why REC */}
      <section className="section">
        <div className="container">
          <div className="why-rec">
            <div className="why-text">
              <span className="label">Why Choose REC</span>
              <h2>Care Built for Our Community</h2>
              <p>
                Too many Greater Chicago families struggle to find quality, affordable home care in their own
                neighborhoods. We built REC specifically for this community — with caregivers who understand
                your culture, your streets, and your needs.
              </p>
              <ul className="why-list">
                {[
                  'AI-powered matching for the best caregiver fit',
                  'All caregivers live and work on Greater Chicago',
                  'Transparent pricing — no hidden fees',
                  'Easy digital scheduling from any device',
                  'Dedicated care coordinator for every family',
                ].map((item) => (
                  <li key={item}><CheckCircle size={18} color="var(--green)" /> {item}</li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-outline" style={{ marginTop: 24 }}>
                Learn Our Story
              </Link>
            </div>
            <div className="why-visual">
              <div className="why-bg-card">
                <div className="why-quote">
                  "We built REC because every Greater Chicago elder deserves quality care — right in their own neighborhood."
                </div>
                <div className="why-sig">— REC Founding Team</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--charcoal)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">Testimonials</span>
            <h2 style={{ color: 'var(--white)' }}>What Families Are Saying</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)' }}>
              Real stories from Greater Chicago families we're proud to serve.
            </p>
          </div>
          <div className="grid-3">
            {testimonials.map(({ name, location, stars, text }) => (
              <div key={name} className="testimonial-card">
                <Stars count={stars} />
                <p>"{text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{name[0]}</div>
                  <div>
                    <div className="testimonial-name">{name}</div>
                    <div className="testimonial-location">{location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="section-header">
            <span className="label">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => <FaqItem key={faq.q} {...faq} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today for a free care assessment. We'll match you with the right caregiver in 24 hours.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn btn-primary btn-lg">Get Care Today</Link>
            <a href="tel:7735550100" className="btn btn-secondary btn-lg"><Phone size={18} /> Call Us Now</a>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          min-height: 100vh;
          background: var(--charcoal);
          display: flex; align-items: center;
          padding-top: 72px;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 70% 50%, rgba(74,124,111,0.18) 0%, transparent 60%),
                      radial-gradient(ellipse at 15% 80%, rgba(30,42,38,0.5) 0%, transparent 50%);
        }
        .hero-content {
          position: relative; z-index: 1;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 60px; align-items: center;
          padding-top: 60px; padding-bottom: 80px;
        }
        .hero-text h1 {
          font-size: clamp(2rem, 5vw, 3.2rem);
          color: var(--white); margin-bottom: 20px; line-height: 1.15;
        }
        .hero-text > p {
          font-size: 1.1rem; color: rgba(255,255,255,0.75);
          margin-bottom: 32px; line-height: 1.75;
        }
        .hero-ctas { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; }
        .hero-trust { display: flex; flex-direction: column; gap: 8px; }
        .trust-item {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.85rem; color: rgba(255,255,255,0.7);
        }
        .hero-image { display: flex; flex-direction: column; gap: 20px; }
        .hero-visual {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--radius-lg);
          padding: 32px;
        }
        .hero-visual-inner { }
        .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .stat-item { text-align: center; }
        .stat-value { font-size: 2rem; font-weight: 700; color: var(--sage-light); font-family: var(--font-sans); }
        .stat-label { font-size: 0.82rem; color: rgba(255,255,255,0.6); margin-top: 4px; }
        .hero-card {
          background: var(--sage);
          border-radius: var(--radius-lg);
          padding: 20px 24px;
          display: flex; align-items: center; gap: 16px;
        }
        .hero-card-icon {
          width: 52px; height: 52px;
          background: rgba(255,255,255,0.15);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .hero-card-title { font-weight: 700; color: var(--white); font-size: 0.95rem; }
        .hero-card-desc { font-size: 0.82rem; color: rgba(255,255,255,0.75); margin-top: 4px; }

        /* Services */
        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 32px;
          box-shadow: var(--shadow-md);
          transition: transform 0.2s, box-shadow 0.2s;
          border: 1px solid var(--gray-100);
        }
        .service-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
        .service-icon {
          width: 56px; height: 56px;
          background: var(--sage-muted);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: var(--sage-light);
          margin-bottom: 20px;
        }
        .service-card h3 { font-size: 1.2rem; color: var(--charcoal); margin-bottom: 12px; }
        .service-card p { font-size: 0.9rem; color: var(--gray-600); line-height: 1.7; margin-bottom: 20px; }
        .service-link {
          display: inline-flex; align-items: center; gap: 4px;
          color: var(--sage); font-weight: 600; font-size: 0.9rem;
          transition: gap 0.2s;
        }
        .service-link:hover { gap: 8px; }

        /* Why REC */
        .why-rec {
          display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
        }
        .why-text .label { color: var(--sage-light); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.1em; text-transform: uppercase; display: block; margin-bottom: 12px; font-family: var(--font-sans); }
        .why-text h2 { font-size: clamp(1.8rem, 3.5vw, 2.4rem); color: var(--charcoal); margin-bottom: 16px; }
        .why-text > p { color: var(--gray-600); line-height: 1.75; margin-bottom: 24px; }
        .why-list { display: flex; flex-direction: column; gap: 12px; }
        .why-list li { display: flex; align-items: center; gap: 10px; font-size: 0.92rem; color: var(--gray-700); }
        .why-visual { }
        .why-bg-card {
          background: linear-gradient(135deg, var(--sage-dark) 0%, var(--sage) 100%);
          border-radius: var(--radius-lg);
          padding: 40px;
          border-left: 4px solid var(--gold);
        }
        .why-quote {
          font-family: var(--font-serif);
          font-size: 1.25rem; color: var(--white);
          line-height: 1.6; margin-bottom: 20px;
        }
        .why-sig { font-size: 0.88rem; color: var(--sage-light); font-weight: 500; }

        /* Testimonials */
        .testimonial-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--radius-lg);
          padding: 28px;
        }
        .testimonial-card > p {
          color: rgba(255,255,255,0.8); font-size: 0.92rem;
          line-height: 1.75; margin: 16px 0 24px;
        }
        .testimonial-author { display: flex; align-items: center; gap: 12px; }
        .testimonial-avatar {
          width: 40px; height: 40px;
          background: var(--sage);
          color: var(--white);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1rem;
          flex-shrink: 0;
        }
        .testimonial-name { font-weight: 600; color: var(--white); font-size: 0.9rem; }
        .testimonial-location { font-size: 0.8rem; color: rgba(255,255,255,0.5); }

        /* FAQ */
        .faq-list { display: flex; flex-direction: column; gap: 0; }
        .faq-item { border-bottom: 1px solid var(--gray-200); padding: 24px 0; }
        .faq-q { font-weight: 600; color: var(--charcoal); margin-bottom: 10px; font-size: 1rem; font-family: var(--font-sans); }
        .faq-a { color: var(--gray-600); font-size: 0.93rem; line-height: 1.7; }

        /* CTA */
        .cta-section {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          padding: 80px 0;
          text-align: center;
        }
        .cta-section h2 { color: var(--white); font-size: clamp(1.8rem, 4vw, 2.4rem); margin-bottom: 16px; }
        .cta-section p { color: rgba(255,255,255,0.72); font-size: 1.05rem; margin-bottom: 36px; max-width: 500px; margin-left: auto; margin-right: auto; }
        .cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

        @media (max-width: 860px) {
          .hero-content { grid-template-columns: 1fr; gap: 40px; }
          .hero-image { order: -1; }
          .why-rec { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .hero-ctas { flex-direction: column; }
          .cta-btns { flex-direction: column; align-items: center; }
          .stat-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
        }
      `}</style>
    </>
  );
}
