'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LayoutDashboard, FileText, Target, Mic, Briefcase, Settings, Shield, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../lib/auth';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cv', label: 'My CV', icon: FileText },
  { href: '/job-match', label: 'Job Match', icon: Target },
  { href: '/interview', label: 'Mock Interview', icon: Mic },
  { href: '/applications', label: 'Applications', icon: Briefcase },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Shell({ title, subtitle, children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [loading, user, router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-brand-700 font-semibold">Loading HireReady AI…</div>;
  if (!user) return null;

  const nav = user.role === 'ADMIN' ? [...NAV, { href: '/admin', label: 'Admin', icon: Shield }] : NAV;

  return (
    <div className="min-h-screen flex">
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-blue-100 p-5 sticky top-0 h-screen">
        <Link href="/dashboard" className="flex items-center gap-3 mb-8">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white flex items-center justify-center font-black text-xl">H</span>
          <span>
            <span className="block font-extrabold text-lg leading-tight">HireReady <span className="text-brand-600">AI</span></span>
            <span className="block text-xs text-slate-500">AI CV • Jobs • Interview</span>
          </span>
        </Link>
        <nav className="space-y-1.5 flex-1">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold ${active ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-blue-200' : 'text-slate-600 hover:bg-blue-50'}`}>
                <Icon size={19} /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-4 mb-4">
          <Sparkles size={20} />
          <p className="font-bold mt-2">Practice daily</p>
          <p className="text-sm text-blue-100">One mock interview a day keeps interview fear away.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-blue-100 text-brand-700 flex items-center justify-center font-bold">{(user.name || 'U')[0]}</span>
          <span className="flex-1 min-w-0">
            <span className="block font-semibold truncate">{user.name}</span>
            <span className="block text-xs text-slate-500 truncate">{user.email}</span>
          </span>
          <button title="Logout" className="text-slate-500 hover:text-red-600" onClick={() => { logout(); router.push('/'); }}><LogOut size={19} /></button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="bg-white/80 backdrop-blur border-b border-blue-100 px-4 md:px-8 py-5 sticky top-0 z-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold">{title}</h1>
              {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
            </div>
            <Link href="/cv" className="btn-primary text-sm shrink-0">Upload New CV</Link>
          </div>
          <nav className="md:hidden flex gap-2 mt-4 overflow-x-auto pb-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={`chip shrink-0 ${pathname.startsWith(item.href) ? '!bg-brand-600 !text-white' : ''}`}>{item.label}</Link>
            ))}
            <button className="chip chip-red shrink-0" onClick={() => { logout(); router.push('/'); }}>Logout</button>
          </nav>
        </header>
        <div className="p-4 md:p-8 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

export function ScoreBar({ value, color = '#2563eb' }) {
  return (
    <div className="h-2.5 rounded-full bg-blue-100 overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{ width: `${Math.max(0, Math.min(100, value || 0))}%`, background: color }} />
    </div>
  );
}

export function Empty({ text, actionHref, actionLabel }) {
  return (
    <div className="card p-8 text-center text-slate-500">
      <p className="mb-4">{text}</p>
      {actionHref && <Link href={actionHref} className="btn-primary">{actionLabel || 'Start'}</Link>}
    </div>
  );
}
