'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '../../lib/auth';

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('user@demo.com');
  const [password, setPassword] = useState('User123!');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try { await login(email, password); router.push('/dashboard'); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-blue-50 to-white">
      <form onSubmit={submit} className="card p-8 w-full max-w-md">
        <Link href="/" className="font-extrabold text-xl">HireReady <span className="text-brand-600">AI</span></Link>
        <h1 className="text-2xl font-black mt-4">Welcome back</h1>
        <p className="text-slate-500 text-sm mt-1">Demo login is pre-filled. Admin: admin@demo.com / Admin123!</p>
        {error && <p className="mt-4 rounded-xl bg-red-50 text-red-700 px-4 py-3 text-sm font-semibold">{error}</p>}
        <div className="mt-5 space-y-4">
          <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div><label className="label">Password</label><input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        </div>
        <button className="btn-primary w-full mt-6" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
        <p className="text-sm text-slate-500 mt-4 text-center">No account? <Link href="/register" className="text-brand-700 font-bold">Register free</Link></p>
      </form>
    </div>
  );
}
