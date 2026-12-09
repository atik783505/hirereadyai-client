'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Mic } from 'lucide-react';
import Shell from '../../components/Shell';
import { api } from '../../lib/api';
import { useAuth } from '../../lib/auth';

export default function InterviewSetup() {
  const { user } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ roleTitle: 'Junior Full Stack Developer', level: 'Junior', language: 'Banglish', type: 'Mixed' });
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, roleTitle: user.targetRole || f.roleTitle, level: user.level || f.level, language: user.language || f.language }));
    api('/api/interview').then((d) => setSessions(d.sessions)).catch((e) => setError(e.message));
  }, [user]);

  async function start(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const data = await api('/api/interview/start', { method: 'POST', body: form });
      router.push(`/interview/${data.session.id}`);
    } catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <Shell title="Mock Interview" subtitle="AI interviewer asks one question at a time and scores every answer.">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={start} className="card p-6 h-fit">
          <h2 className="font-extrabold text-lg mb-4">Start a new session</h2>
          <div className="space-y-4">
            <div><label className="label">Role</label><input className="input" value={form.roleTitle} onChange={set('roleTitle')} required /></div>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="label">Level</label>
                <select className="input" value={form.level} onChange={set('level')}><option>Junior</option><option>Mid</option><option>Senior</option></select></div>
              <div><label className="label">Language</label>
                <select className="input" value={form.language} onChange={set('language')}><option>Banglish</option><option>Bangla</option><option>English</option></select></div>
              <div><label className="label">Type</label>
                <select className="input" value={form.type} onChange={set('type')}><option>Mixed</option><option>Technical</option><option>HR</option></select></div>
            </div>
          </div>
          <button className="btn-primary w-full mt-6" disabled={busy}><Mic size={18} /> {busy ? 'Starting…' : 'Start mock interview'}</button>
          <p className="text-xs text-slate-400 mt-3">Tip: answer with a real project example. “Ami project-e use korechi…” type answers score higher.</p>
        </form>

        <div className="card p-6 h-fit">
          <h2 className="font-extrabold text-lg mb-4">Past sessions</h2>
          {sessions.length === 0 && <p className="text-slate-500">No sessions yet. Your first mock interview is waiting.</p>}
          <div className="space-y-2">
            {sessions.map((s) => (
              <Link key={s.id} href={`/interview/${s.id}`} className="flex items-center gap-3 rounded-xl border border-blue-100 px-4 py-3 hover:bg-blue-50">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{s.roleTitle} · {s.type}</p>
                  <p className="text-xs text-slate-500">{new Date(s.createdAt).toLocaleString()} · {s.language} · {s.status}</p>
                </div>
                {typeof s.totalScore === 'number' && <span className="chip">{s.totalScore}/100</span>}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
