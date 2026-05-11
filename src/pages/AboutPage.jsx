import { Link } from 'react-router-dom';
import { Heart, MapPin, Users, Shield, Award, ArrowRight } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Compassion First', desc: 'Every care decision starts with empathy — for the elder, and for the family entrusting us.' },
  { icon: MapPin, title: 'Community-Rooted', desc: "We're from Greater Chicago. We live here, we work here, and we're invested in this community's wellbeing." },
  { icon: Shield, title: 'Trust & Safety', desc: 'Rigorous background checks, ongoing training, and insurance protect every client in our care.' },
  { icon: Award, title: 'Quality & Accountability', desc: 'We measure satisfaction, respond to feedback, and continuously raise the bar for care quality.' },
];

const team = [
  { name: 'Dr. Angela Brooks', title: 'Co-Founder & CEO', bio: 'Former geriatric nurse with 20 years serving Greater Chicago communities. Built REC to solve the care gap she witnessed firsthand.' },
  { name: 'James Carter', title: 'Co-Founder & COO', bio: 'Operations background in healthcare logistics. Passionate about building systems that deliver dignity to seniors.' },
  { name: 'Priya Okafor', title: 'Director of Technology', bio: 'Led AI product development at two health-tech startups before joining REC to build the matching engine.' },
];

const milestones = [
  { year: '2023', event: 'REC founded by three Greater Chicago locals who saw a gap in local elder care.' },
  { year: '2024', event: 'Launched caregiver network with 25 vetted caregivers across 8 neighborhoods.' },
  { year: '2024', event: 'Served first 100 families and launched AI-powered matching system.' },
  { year: '2025', event: 'Expanded senior transportation fleet and launched client portal.' },
  { year: '2026', event: 'Currently serving 500+ families with 80+ caregivers across Greater Chicago.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="label">About Reliable Elderly Care</span>
          <h1>Born on Greater Chicago, <br />Built for Greater Chicago</h1>
          <p>
            We started REC because quality elder care shouldn't depend on your zip code.
            Our community deserves the same compassionate, professional care as anywhere else in Chicago.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="mission-split">
            <div>
              <span className="label">Our Mission</span>
              <h2>Dignity, Independence, and Community</h2>
              <p>
                At Reliable Elderly Care, our mission is simple: help Greater Chicago seniors live safely,
                comfortably, and with dignity in their own homes — while giving their families peace of mind.
              </p>
              <p style={{ marginTop: 16 }}>
                We combine the warmth of community-based care with modern technology — including our
                AI-powered caregiver matching — to ensure every elder gets the right caregiver for their
                unique needs, personality, and lifestyle.
              </p>
              <div className="mission-stats">
                {[
                  { n: '500+', l: 'Families Served' },
                  { n: '80+', l: 'Caregivers' },
                  { n: '8', l: 'Neighborhoods' },
                  { n: '3 yrs', l: 'In Community' },
                ].map(({ n, l }) => (
                  <div key={l} className="mstat">
                    <div className="mstat-n">{n}</div>
                    <div className="mstat-l">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mission-img">
              <div className="mission-quote-card">
                <Heart size={32} color="var(--sage-light)" />
                <blockquote>
                  "Every elder in Greater Chicago deserves to age in place with dignity —
                  and every family deserves peace of mind. That's why we built REC."
                </blockquote>
                <cite>— Angela Brooks, Co-Founder</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">Our Values</span>
            <h2>What Guides Everything We Do</h2>
          </div>
          <div className="grid-4">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="value-card">
                <div className="value-icon"><Icon size={22} /></div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="label">Leadership Team</span>
            <h2>People Who Care About People</h2>
          </div>
          <div className="grid-3">
            {team.map(({ name, title, bio }) => (
              <div key={name} className="team-card">
                <div className="team-avatar">{name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
                <h4>{name}</h4>
                <div className="team-title">{title}</div>
                <p>{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section" style={{ background: 'var(--charcoal)' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="section-header">
            <span className="label">Our Journey</span>
            <h2 style={{ color: 'var(--white)' }}>Growing to Serve You Better</h2>
          </div>
          <div className="timeline">
            {milestones.map(({ year, event }) => (
              <div key={event} className="timeline-item">
                <div className="timeline-year">{year}</div>
                <div className="timeline-dot" />
                <div className="timeline-event">{event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="section">
        <div className="container">
          <div className="join-grid">
            <div className="join-card">
              <Users size={36} color="var(--sage-light)" />
              <h3>Families</h3>
              <p>Ready to find the right caregiver? Start with a free, no-obligation assessment today.</p>
              <Link to="/contact" className="btn btn-primary">Get Care Today <ArrowRight size={16} /></Link>
            </div>
            <div className="join-card">
              <Heart size={36} color="var(--sage-light)" />
              <h3>Caregivers</h3>
              <p>Passionate about elder care? Join our network of vetted Greater Chicago caregivers.</p>
              <a href="mailto:careers@reliableelderlycare.com" className="btn btn-outline">Apply to Join</a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          padding: 140px 0 80px; text-align: center;
        }
        .page-hero .label { color: var(--sage-light); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 16px; font-family: var(--font-sans); }
        .page-hero h1 { font-size: clamp(2rem, 5vw, 3rem); color: var(--white); margin-bottom: 16px; }
        .page-hero p { font-size: 1.1rem; color: rgba(255,255,255,0.72); max-width: 560px; margin: 0 auto; line-height: 1.7; }
        .mission-split { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
        .mission-split .label { color: var(--sage); font-weight: 600; font-size: 0.82rem; letter-spacing: 0.12em; text-transform: uppercase; display: block; margin-bottom: 12px; font-family: var(--font-sans); }
        .mission-split h2 { font-size: clamp(1.8rem, 3.5vw, 2.4rem); color: var(--charcoal); margin-bottom: 16px; }
        .mission-split p { color: var(--gray-600); line-height: 1.75; }
        .mission-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 32px; }
        .mstat { text-align: center; padding: 16px 8px; background: var(--gray-50); border-radius: var(--radius); }
        .mstat-n { font-size: 1.5rem; font-weight: 700; color: var(--charcoal); font-family: var(--font-sans); }
        .mstat-l { font-size: 0.75rem; color: var(--gray-500); margin-top: 4px; }
        .mission-quote-card {
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal-mid) 100%);
          border-radius: var(--radius-lg);
          padding: 40px;
          border-left: 4px solid var(--gold);
        }
        .mission-quote-card blockquote {
          font-family: var(--font-serif);
          font-size: 1.15rem; color: var(--white);
          line-height: 1.65; margin: 16px 0 16px;
          font-style: italic;
        }
        .mission-quote-card cite { font-size: 0.88rem; color: var(--sage-light); font-style: normal; }
        .value-card {
          padding: 28px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          transition: all 0.2s;
        }
        .value-card:hover { border-color: var(--sage-light); box-shadow: var(--shadow-md); }
        .value-icon { width: 48px; height: 48px; background: var(--sage-muted); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--sage-light); margin-bottom: 16px; }
        .value-card h4 { font-size: 1rem; color: var(--charcoal); margin-bottom: 8px; font-family: var(--font-sans); font-weight: 600; }
        .value-card p { font-size: 0.87rem; color: var(--gray-600); line-height: 1.65; }
        .team-card { text-align: center; padding: 32px 24px; border: 1.5px solid var(--gray-200); border-radius: var(--radius-lg); }
        .team-avatar { width: 64px; height: 64px; background: var(--charcoal); color: var(--white); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; font-weight: 700; margin: 0 auto 16px; font-family: var(--font-sans); }
        .team-card h4 { font-size: 1.05rem; color: var(--charcoal); margin-bottom: 4px; font-family: var(--font-sans); font-weight: 600; }
        .team-title { font-size: 0.83rem; color: var(--sage-light); font-weight: 600; margin-bottom: 12px; }
        .team-card p { font-size: 0.88rem; color: var(--gray-600); line-height: 1.65; }
        .timeline { display: flex; flex-direction: column; gap: 0; position: relative; padding-left: 100px; }
        .timeline::before { content: ''; position: absolute; left: 68px; top: 0; bottom: 0; width: 2px; background: rgba(255,255,255,0.12); }
        .timeline-item { display: flex; align-items: flex-start; gap: 20px; padding: 20px 0; position: relative; }
        .timeline-year { position: absolute; left: -100px; font-size: 0.85rem; font-weight: 700; color: var(--sage-light); font-family: var(--font-sans); top: 24px; }
        .timeline-dot { width: 12px; height: 12px; background: var(--sage); border-radius: 50%; flex-shrink: 0; margin-top: 5px; position: relative; z-index: 1; margin-left: -6px; }
        .timeline-event { font-size: 0.92rem; color: rgba(255,255,255,0.75); line-height: 1.6; }
        .join-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; max-width: 720px; margin: 0 auto; }
        .join-card { padding: 40px; border: 1.5px solid var(--gray-200); border-radius: var(--radius-lg); text-align: center; }
        .join-card h3 { font-size: 1.4rem; color: var(--charcoal); margin: 16px 0 12px; }
        .join-card p { font-size: 0.92rem; color: var(--gray-600); line-height: 1.7; margin-bottom: 24px; }
        @media (max-width: 860px) {
          .mission-split { grid-template-columns: 1fr; }
          .mission-stats { grid-template-columns: repeat(2, 1fr); }
          .join-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .timeline { padding-left: 60px; }
          .timeline-year { left: -60px; font-size: 0.78rem; }
        }
      `}</style>
    </>
  );
}
