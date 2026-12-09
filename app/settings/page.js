'use client';
import { useEffect, useState } from 'react';
import Shell from '../../components/Shell';
import { api } from '../../lib/api';
import { useAuth } from '../../lib/auth';

export default function Settings() {
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({ name: '', targetRole: '', level: 'Junior', language: 'Banglish' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (user) setForm({ name: user.name || '', targetRole: user.targetRole || '', level: user.level || 'Junior', language: user.language || 'Banglish' });
  }, [user]);

  async function save(e) {
    e.preventDefault(); setMsg(''); setError('');
    try { await api('/api/auth/me', { method: 'PATCH', body: form }); await refresh(); setMsg('Profile saved.'); }
    catch (err) { setError(err.message); }
  }

  return (
    <Shell title="Settings" subtitle="Your target role and language shape every AI answer.">
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={save} className="card p-6 h-fit">
          <h2 className="font-extrabold text-lg mb-4">Profile</h2>
          {msg && <p className="rounded-xl bg-green-50 text-green-700 px-4 py-3 font-semibold mb-4">{msg}</p>}
          {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-4">{error}</p>}
          <div className="space-y-4">
            <div><label className="label">Name</label><input className="input" value={form.name} onChange={set('name')} /></div>
            <div><label className="label">Email</label><input className="input" value={user ? user.email : ''} disabled /></div>
            <div><label className="label">Target role</label><input className="input" value={form.targetRole} onChange={set('targetRole')} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Level</label>
                <select className="input" value={form.level} onChange={set('level')}><option>Junior</option><option>Mid</option><option>Senior</option></select></div>
              <div><label className="label">Language</label>
                <select className="input" value={form.language} onChange={set('language')}><option>Banglish</option><option>Bangla</option><option>English</option></select></div>
            </div>
          </div>
          <button className="btn-primary mt-6">Save profile</button>
        </form>

        <div className="card p-6 h-fit">
          <h2 className="font-extrabold text-lg mb-3">AI providers</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            HireReady uses free AI first so your limit does not end quickly:
          </p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-700 text-sm">
            <li><b>Groq (free)</b> — mock interview chat, very fast</li>
            <li><b>Gemini Flash-Lite (free)</b> — CV and job-match analysis</li>
            <li><b>OpenRouter :free</b> — automatic backup</li>
            <li><b>Grok / xAI (paid, optional)</b> — only if a key is added</li>
            <li><b>Rule-based fallback</b> — works with no keys at all</li>
          </ul>
          <p className="text-sm text-slate-500 mt-4">Keys live only on the server (.env). Never put an API key in frontend code or GitHub.</p>
        </div>
      </div>
    </Shell>
  );
}
