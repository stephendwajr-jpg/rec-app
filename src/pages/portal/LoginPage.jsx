import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Heart } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    if (form.email === 'admin@rec.com') {
      navigate('/portal/admin');
    } else {
      navigate('/portal/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <div className="logo-mark">REC</div>
          <div className="logo-text">
            <span>Reliable Elderly Care</span>
            <span className="logo-sub">Client Portal</span>
          </div>
        </Link>

        <h2>Welcome Back</h2>
        <p>Sign in to manage care, appointments, and more.</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="pw-field">
              <input required type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="••••••••" autoComplete="current-password" />
              <button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>
          <div className="form-row-meta">
            <label className="remember-label">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>
        <button className="btn-google">
          <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>
          Continue with Google
        </button>

        <p className="auth-footer">
          New to REC? <Link to="/contact">Request Care</Link> · For admin access <Link to="/portal/admin">click here</Link>
        </p>

        <div className="demo-hint">
          <strong>Demo:</strong> Use any email + password to log in as a client.<br />
          Use <code>admin@rec.com</code> to log in as admin.
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--charcoal) 0%, var(--charcoal) 100%);
          display: flex; align-items: center; justify-content: center;
          padding: 32px 16px;
        }
        .auth-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 40px 36px;
          width: 100%; max-width: 420px;
          box-shadow: var(--shadow-lg);
        }
        .auth-logo {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 28px;
        }
        .auth-logo .logo-mark {
          width: 40px; height: 40px;
          background: var(--charcoal); color: var(--sage-light);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.85rem; font-family: var(--font-sans);
        }
        .auth-logo .logo-text { display: flex; flex-direction: column; line-height: 1.1; }
        .auth-logo .logo-text span { font-family: var(--font-serif); font-size: 0.95rem; color: var(--charcoal); }
        .auth-logo .logo-sub { font-size: 0.7rem; color: var(--sage-light); font-family: var(--font-sans); font-weight: 600; letter-spacing: 0.05em; }
        .auth-card h2 { font-size: 1.6rem; color: var(--charcoal); margin-bottom: 8px; }
        .auth-card > p { font-size: 0.9rem; color: var(--gray-500); margin-bottom: 24px; }
        .pw-field { position: relative; }
        .pw-field input { padding-right: 44px; }
        .pw-field button {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          color: var(--gray-400); background: none; border: none; cursor: pointer;
          display: flex; align-items: center;
        }
        .form-row-meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
        .remember-label { display: flex; align-items: center; gap: 6px; font-size: 0.85rem; color: var(--gray-600); cursor: pointer; font-weight: 400; }
        .remember-label input { accent-color: var(--charcoal); }
        .forgot-link { font-size: 0.85rem; color: var(--charcoal); font-weight: 500; }
        .auth-divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; color: var(--gray-300); font-size: 0.82rem; }
        .auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: var(--gray-200); }
        .btn-google {
          width: 100%; padding: 11px;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          border: 1.5px solid var(--gray-200); border-radius: var(--radius);
          font-size: 0.92rem; font-weight: 500; color: var(--gray-700);
          background: var(--white); cursor: pointer; font-family: var(--font-sans);
          transition: all 0.2s;
        }
        .btn-google:hover { border-color: var(--gray-300); background: var(--gray-50); }
        .auth-footer { text-align: center; margin-top: 20px; font-size: 0.85rem; color: var(--gray-500); }
        .auth-footer a { color: var(--charcoal); font-weight: 600; }
        .alert-error { background: #fee2e2; color: var(--red); border-radius: var(--radius); padding: 12px 16px; font-size: 0.88rem; margin-bottom: 16px; }
        .demo-hint { margin-top: 20px; background: var(--sage-muted); border-radius: var(--radius); padding: 12px 14px; font-size: 0.8rem; color: var(--gray-600); border: 1px solid #f0e0a0; }
        .demo-hint code { background: rgba(0,0,0,0.06); padding: 1px 6px; border-radius: 4px; font-family: monospace; }
      `}</style>
    </div>
  );
}
