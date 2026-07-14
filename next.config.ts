'use client';

import { useEffect, useState } from 'react';
import Login from './Login';
import Sidebar from './Sidebar';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem('hb_admin_auth') === '1');
    setMounted(true);
  }, []);

  const logout = () => {
    localStorage.removeItem('hb_admin_auth');
    setAuthed(false);
  };

  if (!mounted) return null;
  if (!authed) return <Login onAuth={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen">
      <Sidebar onLogout={logout} />
      <main className="ml-64 min-h-screen">{children}</main>
    </div>
  );
}
