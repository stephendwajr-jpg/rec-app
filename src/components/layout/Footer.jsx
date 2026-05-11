import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-mark">REC</div>
              <div>
                <div className="logo-name">Reliable Elderly Care</div>
                <div className="logo-tagline">Greater Chicago</div>
              </div>
            </div>
            <p>Compassionate, trusted home care and senior transportation for families across Greater Chicago.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><ExternalLink size={18} /></a>
              <a href="#" aria-label="Instagram"><ExternalLink size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">In-Home Care</Link></li>
              <li><Link to="/services">Senior Transportation</Link></li>
              <li><Link to="/services">Companion Care</Link></li>
              <li><Link to="/services">Post-Hospital Care</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services & Pricing</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/portal/login">Client Portal</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              <li><Phone size={15} /> (773) 555-0100</li>
              <li><Mail size={15} /> care@reliableelderlycare.com</li>
              <li><MapPin size={15} /> Greater Chicago, IL</li>
            </ul>
            <Link to="/contact" className="btn btn-primary btn-sm" style={{marginTop: '16px'}}>Get Care Today</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Reliable Elderly Care. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--charcoal);
          color: rgba(255,255,255,0.65);
          padding: 64px 0 0;
          margin-top: auto;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1.3fr;
          gap: 40px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .footer-brand .logo { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
        .footer-brand .logo-mark {
          width: 40px; height: 40px; background: var(--sage);
          color: var(--white); border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.85rem; font-family: var(--font-sans);
          flex-shrink: 0;
        }
        .footer-brand .logo-name { font-family: var(--font-serif); color: var(--white); font-size: 0.95rem; }
        .footer-brand .logo-tagline { font-size: 0.68rem; color: var(--sage-light); }
        .footer-brand p { font-size: 0.88rem; line-height: 1.7; margin-bottom: 20px; }
        .social-links { display: flex; gap: 12px; }
        .social-links a {
          width: 34px; height: 34px;
          background: rgba(255,255,255,0.07);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.6);
          transition: all 0.2s;
        }
        .social-links a:hover { background: var(--sage); color: var(--white); }
        .footer-col h4 {
          font-family: var(--font-sans); font-size: 0.82rem;
          font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--white);
          margin-bottom: 16px;
        }
        .footer-col ul { display: flex; flex-direction: column; gap: 10px; }
        .footer-col ul li, .footer-col ul a {
          font-size: 0.88rem; color: rgba(255,255,255,0.55); transition: color 0.2s;
        }
        .footer-col ul a:hover { color: var(--sage-light); }
        .contact-list li { display: flex; align-items: flex-start; gap: 8px; }
        .contact-list li svg { margin-top: 3px; flex-shrink: 0; color: var(--sage-light); }
        .footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 0;
          font-size: 0.82rem;
        }
        .footer-legal { display: flex; gap: 20px; }
        .footer-legal a { color: rgba(255,255,255,0.4); transition: color 0.2s; }
        .footer-legal a:hover { color: var(--sage-light); }
        @media (max-width: 900px) {
          .footer-top { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 560px) {
          .footer-top { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
