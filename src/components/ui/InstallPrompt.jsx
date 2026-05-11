import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export default function InstallPrompt() {
  const [prompt, setPrompt] = useState(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setPrompt(e);
      // Small delay so it doesn't pop immediately on page load
      setTimeout(() => setShow(true), 3000);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!prompt) return;
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === 'accepted') setInstalled(true);
    setShow(false);
  };

  if (!show || installed) return null;

  return (
    <div className="install-banner">
      <div className="install-icon">📱</div>
      <div className="install-text">
        <strong>Add REC to your home screen</strong>
        <span>Quick access to care, scheduling, and your dashboard</span>
      </div>
      <button className="btn btn-primary btn-sm" onClick={install}>
        <Download size={14} /> Install
      </button>
      <button className="install-close" onClick={() => setShow(false)}>
        <X size={16} />
      </button>

      <style>{`
        .install-banner {
          position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
          background: var(--charcoal);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: var(--radius-lg);
          padding: 14px 16px;
          display: flex; align-items: center; gap: 12px;
          box-shadow: var(--shadow-lg);
          z-index: 200;
          max-width: 420px; width: calc(100% - 32px);
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(16px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .install-icon { font-size: 1.4rem; flex-shrink: 0; }
        .install-text { flex: 1; min-width: 0; }
        .install-text strong { display: block; color: var(--white); font-size: 0.88rem; }
        .install-text span { font-size: 0.78rem; color: rgba(255,255,255,0.55); }
        .install-close {
          color: rgba(255,255,255,0.4); padding: 4px; flex-shrink: 0;
          transition: color 0.2s;
        }
        .install-close:hover { color: var(--white); }
      `}</style>
    </div>
  );
}
