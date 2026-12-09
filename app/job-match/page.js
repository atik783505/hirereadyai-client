'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Target } from 'lucide-react';
import Shell, { ScoreBar, Empty } from '../../components/Shell';
import { api } from '../../lib/api';

export default function JobMatchPage() {
  const [form, setForm] = useState({ company: '', roleTitle: 'Junior Full Stack Developer', jobDescription: '' });
  const [matches, setMatches] = useState([]);
  const [result, setResult] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function load() {
    try { const d = await api('/api/job-match'); setMatches(d.matches); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const data = await api('/api/job-match', { method: 'POST', body: form });
      setResult({ ...data.result, matchScore: data.match.matchScore, company: data.match.company, roleTitle: data.match.roleTitle });
      setCoverLetter(data.coverLetter);
      await load();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function addToTracker(match) {
    try {
      await api('/api/applications', { method: 'POST', body: { company: match.company || form.company || 'Company', roleTitle: match.roleTitle || form.roleTitle, jobMatchId: match.id } });
      alert('Added to Applications tracker');
    } catch (e) { setError(e.message); }
  }

  const studyPlan = result ? (result.studyPlan || []) : [];

  return (
    <Shell title="Job Match" subtitle="Paste a job description. We compare it with your latest CV.">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <form onSubmit={submit} className="card p-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="label">Company</label><input className="input" value={form.company} onChange={set('company')} placeholder="e.g. Demo Software Ltd" /></div>
              <div><label className="label">Role title</label><input className="input" value={form.roleTitle} onChange={set('roleTitle')} /></div>
            </div>
            <div className="mt-4">
              <label className="label">Job description</label>
              <textarea className="input min-h-64" value={form.jobDescription} onChange={set('jobDescription')} required
                placeholder="Paste the full job post here — requirements, skills, responsibilities…" />
            </div>
            <button className="btn-primary w-full mt-5" disabled={busy}><Target size={18} /> {busy ? 'Matching…' : 'Check my match'}</button>
            <p className="text-xs text-slate-400 mt-3">Uses your latest CV from the My CV page. No CV yet? <Link href="/cv" className="text-brand-700 font-bold">Upload one first</Link>.</p>
          </form>

          <div className="card p-6">
            <h3 className="font-extrabold mb-3">Recent matches</h3>
            {matches.length === 0 && <p className="text-slate-500 text-sm">No job matches yet.</p>}
            <div className="space-y-2">
              {matches.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-blue-100 px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{m.roleTitle || 'Role'} · {m.company || 'Company'}</p>
                    <p className="text-xs text-slate-500">{new Date(m.createdAt).toLocaleString()}</p>
                  </div>
                  <span className="chip">{m.matchScore}%</span>
                  <button className="btn-ghost !py-2 text-sm" onClick={() => addToTracker(m)}>Track</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {!result && <Empty text="Your match report, missing skills and study plan will appear here." />}
          {result && (
            <div className="card p-6 space-y-6">
              <div className="flex items-end justify-between">
                <div><p className="font-semibold text-slate-500">Match Score</p><p className="text-5xl font-black text-brand-700">{result.matchScore}<span className="text-lg text-slate-400">%</span></p></div>
                <span className="chip">{result.provider || 'ai'}</span>
              </div>
              <ScoreBar value={result.matchScore} />
              <p className="text-slate-700">{result.summary}</p>
              <div>
                <h3 className="font-extrabold mb-2 text-green-700">Matched skills</h3>
                <div className="flex flex-wrap gap-2">{(result.matchedSkills || []).map((s) => <span key={s} className="chip chip-green">{s}</span>)}</div>
              </div>
              <div>
                <h3 className="font-extrabold mb-2 text-red-600">Missing skills — learn these first</h3>
                <div className="flex flex-wrap gap-2">{(result.missingSkills || []).map((s) => <span key={s} className="chip chip-red">{s}</span>)}</div>
              </div>
              <div>
                <h3 className="font-extrabold mb-3">14-day study plan</h3>
                <div className="space-y-3">
                  {studyPlan.map((d, i) => (
                    <div key={i} className="rounded-xl bg-blue-50 p-4">
                      <p className="font-bold text-brand-800">{d.day} — {d.topic}</p>
                      <p className="text-sm text-slate-700 mt-1">{d.task}</p>
                    </div>
                  ))}
                </div>
              </div>
              {coverLetter && (
                <div>
                  <h3 className="font-extrabold mb-2">Cover letter draft</h3>
                  <pre className="whitespace-pre-wrap rounded-xl border border-blue-100 p-4 text-sm text-slate-700 font-sans">{coverLetter}</pre>
                  <button className="btn-ghost mt-3" onClick={() => navigator.clipboard && navigator.clipboard.writeText(coverLetter)}>Copy cover letter</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
