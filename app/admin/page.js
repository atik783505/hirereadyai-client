'use client';
import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import Shell from '../../components/Shell';
import { api } from '../../lib/api';
import { useAuth } from '../../lib/auth';

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [usage, setUsage] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ category: 'JavaScript', level: 'Junior', language: 'English', question: '', expectedPoints: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function load() {
    try {
      const [u, a, q] = await Promise.all([api('/api/admin/users'), api('/api/admin/ai-usage'), api('/api/admin/questions')]);
      setUsers(u.users); setUsage(a); setQuestions(q.questions);
    } catch (e) { setError(e.message); }
  }
  useEffect(() => { if (user && user.role === 'ADMIN') load(); }, [user]);

  async function addQuestion(e) {
    e.preventDefault();
    try { await api('/api/admin/questions', { method: 'POST', body: form }); setForm({ ...form, question: '', expectedPoints: '' }); load(); }
    catch (err) { setError(err.message); }
  }
  async function removeQuestion(id) {
    await api(`/api/admin/questions/${id}`, { method: 'DELETE' }).catch((e) => setError(e.message));
    load();
  }

  if (user && user.role !== 'ADMIN') {
    return <Shell title="Admin" subtitle="Admin only"><div className="card p-8 text-center text-slate-600">This page is for admins. Login as admin@demo.com to see it.</div></Shell>;
  }

  return (
    <Shell title="Admin" subtitle="Users, AI usage/cost and the interview question bank.">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-extrabold text-lg mb-4">AI usage</h2>
            {!usage && <p className="text-slate-500">Loading…</p>}
            {usage && (
              <>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-blue-50 p-4"><p className="text-xs font-semibold text-slate-500">AI calls</p><p className="text-3xl font-black text-brand-700">{usage.totalCalls}</p></div>
                  <div className="rounded-2xl bg-blue-50 p-4"><p className="text-xs font-semibold text-slate-500">Est. cost</p><p className="text-3xl font-black text-brand-700">${usage.totalCostEstimate.toFixed(4)}</p></div>
                </div>
                <div className="mt-4 space-y-2">
                  {Object.entries(usage.providersConfigured).map(([name, on]) => (
                    <p key={name} className="flex justify-between text-sm font-semibold"><span className="capitalize">{name}</span><span className={on ? 'text-green-600' : 'text-slate-400'}>{on ? 'Key configured' : 'No key — fallback'}</span></p>
                  ))}
                </div>
                {usage.byProvider.map((p) => (
                  <p key={p.provider} className="text-sm text-slate-600 mt-2">{p.provider}: {p.calls} calls · {p.inputTokens + p.outputTokens} tokens · ${p.costEstimate.toFixed(4)}</p>
                ))}
              </>
            )}
          </div>

          <div className="card p-6">
            <h2 className="font-extrabold text-lg mb-4">Users ({users.length})</h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {users.map((u) => (
                <div key={u.id} className="flex items-center gap-3 rounded-xl border border-blue-100 px-4 py-3">
                  <span className="w-9 h-9 rounded-full bg-blue-100 text-brand-700 flex items-center justify-center font-bold">{(u.name || 'U')[0]}</span>
                  <div className="flex-1 min-w-0"><p className="font-semibold truncate">{u.name}</p><p className="text-xs text-slate-500 truncate">{u.email} · {u.targetRole || ''}</p></div>
                  <span className="chip">{u.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <form onSubmit={addQuestion} className="card p-6">
            <h2 className="font-extrabold text-lg mb-4">Add interview question</h2>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="label">Category</label><input className="input" value={form.category} onChange={set('category')} required /></div>
              <div><label className="label">Level</label><select className="input" value={form.level} onChange={set('level')}><option>Junior</option><option>Mid</option><option>Senior</option></select></div>
              <div><label className="label">Language</label><select className="input" value={form.language} onChange={set('language')}><option>English</option><option>Banglish</option><option>Bangla</option></select></div>
            </div>
            <div className="mt-4"><label className="label">Question</label><textarea className="input" value={form.question} onChange={set('question')} required /></div>
            <div className="mt-4"><label className="label">Expected points (comma separated)</label><input className="input" value={form.expectedPoints} onChange={set('expectedPoints')} placeholder="promise, await, try catch" /></div>
            <button className="btn-primary mt-5">Add question</button>
          </form>

          <div className="card p-6">
            <h2 className="font-extrabold text-lg mb-4">Question bank ({questions.length})</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {questions.map((q) => (
                <div key={q.id} className="flex gap-3 rounded-xl border border-blue-100 px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{q.question}</p>
                    <p className="text-xs text-slate-500">{q.category} · {q.level} · {q.language}</p>
                  </div>
                  <button className="text-slate-400 hover:text-red-600" title="Delete" onClick={() => removeQuestion(q.id)}><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
