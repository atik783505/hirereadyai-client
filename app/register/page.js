'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '../../lib/auth';

export default function Register() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', targetRole: 'Junior Full Stack Developer', level: 'Junior', language: 'Banglish' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try { await register(form); router.push('/dashboard'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-b from-blue-50 to-white">
      <form onSubmit={submit} className="card p-8 w-full max-w-md">
        <Link href="/" className="font-extrabold text-xl">HireReady <span className="text-brand-600">AI</span></Link>
        <h1 className="text-2xl font-black mt-4">Create your account</h1>
        <p className="text-slate-500 text-sm mt-1">Free to start. Your CV stays private to your account.</p>
        {error && <p className="mt-4 rounded-xl bg-red-50 text-red-700 px-4 py-3 text-sm font-semibold">{error}</p>}
        <div className="mt-5 space-y-4">
          <div><label className="label">Full name</label><input className="input" value={form.name} onChange={set('name')} required /></div>
          <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={set('email')} required /></div>
          <div><label className="label">Password</label><input className="input" type="password" value={form.password} onChange={set('password')} required minLength={6} /></div>
          <div><label className="label">Target role</label><input className="input" value={form.targetRole} onChange={set('targetRole')} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Level</label>
              <select className="input" value={form.level} onChange={set('level')}><option>Junior</option><option>Mid</option><option>Senior</option></select></div>
            <div><label className="label">Language</label>
              <select className="input" value={form.language} onChange={set('language')}><option>Banglish</option><option>Bangla</option><option>English</option></select></div>
          </div>
        </div>
        <button className="btn-primary w-full mt-6" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        <p className="text-sm text-slate-500 mt-4 text-center">Already have an account? <Link href="/login" className="text-brand-700 font-bold">Login</Link></p>
      </form>
    </div>
  );
}
