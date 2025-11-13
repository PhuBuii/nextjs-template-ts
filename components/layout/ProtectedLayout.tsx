'use client';

import Navbar from '../common/Navbar';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-64 border-r bg-white">
        <div className="p-4 font-bold">MyApp</div>
        <nav className="space-y-1 px-4 text-sm">
          <Link href="/dashboard" className="block rounded px-2 py-1 hover:bg-slate-100">
            Dashboard
          </Link>
        </nav>
      </aside>
      <div className="flex-1">
        <Navbar onLogout={handleLogout} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
