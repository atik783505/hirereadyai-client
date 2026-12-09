'use client';
import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import Shell, { Empty } from '../../components/Shell';
import { api } from '../../lib/api';

const STATUSES = ['APPLIED', 'INTERVIEW', 'REJECTED', 'OFFER'];
const COLORS = { APPLIED: '', INTERVIEW: '!bg-amber-100 !text-amber-700', REJECTED: 'chip-red', OFFER: 'chip-green' };

export default function Applications() {
  const [apps, setApps] = useState([]);
  const [form, setForm] = useState({ company: '', roleTitle: '', notes: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function load() {
    try { const d = await api('/api/applications'); setApps(d.applications); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault(); setError('');
    try { await api('/api/applications', { method: 'POST', body: form }); setForm({ company: '', roleTitle: '', notes: '' }); load(); }
    catch (err) { setError(err.message); }
  }
  async function setStatus(id, status) {
    await api(`/api/applications/${id}/status`, { method: 'PATCH', body: { status } }).catch((e) => setError(e.message));
    load();
  }
  async function remove(id) {
    await api(`/api/applications/${id}`, { method: 'DELETE' }).catch((e) => setError(e.message));
    load();
  }

  return (
    <Shell title="Applications" subtitle="Track every job you apply to. Daily application is part of the plan.">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <form onSubmit={add} className="card p-6 mb-6 grid md:grid-cols-4 gap-4 items-end">
        <div><label className="label">Company</label><input className="input" value={form.company} onChange={set('company')} required /></div>
        <div><label className="label">Role</label><input className="input" value={form.roleTitle} onChange={set('roleTitle')} required /></div>
        <div><label className="label">Notes</label><input className="input" value={form.notes} onChange={set('notes')} placeholder="Optional" /></div>
        <button className="btn-primary">Add application</button>
      </form>

      {apps.length === 0 && <Empty text="No applications tracked yet. Add your first one above." />}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {apps.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-extrabold truncate">{a.roleTitle}</p>
                <p className="text-slate-500 truncate">{a.company}</p>
              </div>
              <span className={`chip ${COLORS[a.status] || ''}`}>{a.status}</span>
            </div>
            <p className="text-sm text-slate-500 mt-3">
              Applied {new Date(a.appliedDate).toLocaleDateString()}
              {a.jobMatch && <> · Match {a.jobMatch.matchScore}%</>}
            </p>
            {a.notes && <p className="text-sm text-slate-600 mt-1">{a.notes}</p>}
            <div className="flex gap-2 mt-4">
              <select className="input flex-1" value={a.status} onChange={(e) => setStatus(a.id, e.target.value)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="btn-ghost !px-3" title="Delete" onClick={() => remove(a.id)}><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
