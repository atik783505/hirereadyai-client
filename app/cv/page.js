'use client';
import { useEffect, useState } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import Shell, { ScoreBar, Empty } from '../../components/Shell';
import { api } from '../../lib/api';

export default function CvPage() {
  const [cvs, setCvs] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    try { const d = await api('/api/cv'); setCvs(d.cvs); if (d.cvs[0]) setResult(d.cvs[0].analysisJson); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      let data;
      if (file) {
        const form = new FormData(); form.append('file', file);
        data = await api('/api/cv/upload', { method: 'POST', body: form });
      } else {
        data = await api('/api/cv/upload', { method: 'POST', body: { text, fileName: 'Pasted CV' } });
      }
      setResult(data.analysis); setText(''); setFile(null); await load();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function remove(id) {
    await api(`/api/cv/${id}`, { method: 'DELETE' }).catch((e) => setError(e.message));
    load();
  }

  return (
    <Shell title="My CV" subtitle="Upload a PDF or paste CV text. AI scores it and shows what to fix.">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={submit} className="card p-6 h-fit">
          <h2 className="font-extrabold text-lg mb-4">Analyse a CV</h2>
          <label className="label">PDF file (max 5 MB)</label>
          <input className="input" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0] || null)} />
          <p className="text-center text-slate-400 font-bold my-3">— or paste text —</p>
          <label className="label">CV text</label>
          <textarea className="input min-h-56" value={text} onChange={(e) => setText(e.target.value)}
            placeholder="Paste your full CV here: summary, skills, projects, experience, education, links…" />
          <button className="btn-primary w-full mt-5" disabled={busy || (!file && text.trim().length < 80)}>
            <Upload size={18} /> {busy ? 'Analysing…' : 'Analyse my CV'}
          </button>
          <p className="text-xs text-slate-400 mt-3">Your CV is private to your account. Free-tier AI providers may use prompts to improve their products; delete anytime below.</p>

          <h3 className="font-extrabold mt-8 mb-3">History</h3>
          {cvs.length === 0 && <p className="text-slate-500 text-sm">No CV analysed yet.</p>}
          <div className="space-y-2">
            {cvs.map((cv) => (
              <div key={cv.id} className="flex items-center gap-3 rounded-xl border border-blue-100 px-4 py-3">
                <button type="button" className="flex-1 text-left" onClick={() => setResult(cv.analysisJson)}>
                  <span className="font-semibold block truncate">{cv.fileName}</span>
                  <span className="text-xs text-slate-500">{new Date(cv.createdAt).toLocaleString()} · {cv.provider}</span>
                </button>
                <span className="chip">{cv.score}/100</span>
                <button type="button" title="Delete" className="text-slate-400 hover:text-red-600" onClick={() => remove(cv.id)}><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        </form>

        <div>
          {!result && <Empty text="Your CV report will appear here after analysis." />}
          {result && (
            <div className="card p-6 space-y-6">
              <div className="flex items-end justify-between">
                <div><p className="font-semibold text-slate-500">CV Score</p><p className="text-5xl font-black text-brand-700">{result.score}<span className="text-lg text-slate-400">/100</span></p></div>
                <span className="chip">{result.provider || 'ai'}</span>
              </div>
              <ScoreBar value={result.score} />
              <p className="text-slate-700">{result.summary}</p>
              <div>
                <h3 className="font-extrabold mb-2">Skills found</h3>
                <div className="flex flex-wrap gap-2">{(result.skills || []).map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <h3 className="font-extrabold mb-2 text-green-700">Strengths</h3>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700">{(result.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-extrabold mb-2 text-red-600">Fix these</h3>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700">{(result.weaknesses || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              </div>
              {(result.rewriteSuggestions || []).length > 0 && (
                <div>
                  <h3 className="font-extrabold mb-2">Rewrite suggestions</h3>
                  <div className="space-y-3">
                    {result.rewriteSuggestions.map((r, i) => (
                      <div key={i} className="rounded-xl bg-blue-50 p-4 text-sm">
                        <p className="text-red-600 line-through">{r.weak}</p>
                        <p className="text-green-700 font-semibold mt-1">{r.strong}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
