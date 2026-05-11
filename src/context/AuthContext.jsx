import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function makeUser(email) {
  if (email === 'admin@rec.com') {
    return { id: 'admin', email, name: 'Admin', role: 'admin' };
  }
  const base = email.split('@')[0].replace(/[._]/g, ' ');
  const name = base.replace(/\b\w/g, c => c.toUpperCase());
  return {
    id: 'u-' + email.replace(/[^a-z0-9]/gi, ''),
    email,
    name,
    role: 'client',
    phone: '',
    address: '',
    emergency: '',
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rec_user')); } catch { return null; }
  });

  const login = async (email, password) => {
    if (!email || !password) throw new Error('Please fill in all fields.');
    await new Promise(r => setTimeout(r, 600));
    const u = makeUser(email.trim().toLowerCase());
    localStorage.setItem('rec_user', JSON.stringify(u));
    setUser(u);
    return u;
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('rec_user', JSON.stringify(updated));
    setUser(updated);
  };

  const logout = () => {
    localStorage.removeItem('rec_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
