import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <div className="logo-mark">REC</div>
          <div className="logo-text">
            <span className="logo-name">Reliable Elderly Care</span>
            <span className="logo-tagline">Greater Chicago</span>
          </div>
        </Link>

        <nav className={`nav-links${open ? ' open' : ''}`}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link${location.pathname === to ? ' active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link to="/portal/login" className="nav-link nav-portal">Client Portal</Link>
          <Link to="/contact" className="btn btn-primary btn-sm">Get Care Today</Link>
        </nav>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: transparent;
          transition: background 0.3s, box-shadow 0.3s;
          padding: 0;
        }
        .navbar.scrolled {
          background: var(--charcoal);
          box-shadow: 0 2px 20px rgba(30,42,38,0.2);
        }
        .navbar-inner {
          display: flex; align-items: center; justify-content: space-between;
          height: 72px;
        }
        .logo { display: flex; align-items: center; gap: 10px; }
        .logo-mark {
          width: 42px; height: 42px;
          background: var(--sage);
          color: var(--white);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.9rem;
          font-family: var(--font-sans); letter-spacing: 0.05em;
        }
        .logo-text { display: flex; flex-direction: column; line-height: 1.1; }
        .logo-name { font-family: var(--font-serif); font-size: 1rem; color: var(--white); font-weight: 700; }
        .logo-tagline { font-size: 0.7rem; color: var(--sage-light); letter-spacing: 0.05em; font-family: var(--font-sans); }
        .nav-links {
          display: flex; align-items: center; gap: 4px;
        }
        .nav-link {
          padding: 8px 14px;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem; font-weight: 400;
          border-radius: var(--radius);
          transition: all 0.2s;
          font-family: var(--font-sans);
        }
        .nav-link:hover, .nav-link.active { color: var(--white); background: rgba(255,255,255,0.08); }
        .nav-portal { color: var(--gold-light); }
        .nav-portal:hover { background: rgba(200,149,42,0.12); }
        .nav-toggle { display: none; color: var(--white); padding: 4px; }

        @media (max-width: 860px) {
          .nav-toggle { display: flex; }
          .nav-links {
            display: none; position: fixed; top: 72px; left: 0; right: 0;
            flex-direction: column; align-items: stretch; gap: 0;
            background: var(--charcoal);
            padding: 16px;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .nav-links.open { display: flex; }
          .nav-link { padding: 12px 16px; border-radius: var(--radius); }
          .nav-links .btn { margin-top: 8px; justify-content: center; }
        }
      `}</style>
    </header>
  );
}
