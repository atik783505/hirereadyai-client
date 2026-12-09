'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Send, Flag, Trophy } from 'lucide-react';
import Shell, { ScoreBar } from '../../../components/Shell';
import { api, API, getToken } from '../../../lib/api';

export default function InterviewChat() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [answer, setAnswer] = useState('');
  const [streaming, setStreaming] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  async function load() {
    try { const d = await api(`/api/interview/${sessionId}`); setSession(d.session); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, [sessionId]);
  useEffect(() => { bottomRef.current && bottomRef.current.scrollIntoView({ behavior: 'smooth' }); }, [session, streaming]);

  async function send(e) {
    e.preventDefault();
    const text = answer.trim();
    if (!text || busy) return;
    setBusy(true); setError(''); setAnswer(''); setStreaming('');
    // Optimistic user bubble
    setSession((s) => s ? { ...s, messages: [...s.messages, { id: 'tmp-' + Date.now(), sender: 'USER', content: text }] } : s);
    try {
      const res = await fetch(`${API}/api/interview/${sessionId}/answer?stream=1`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}`, Accept: 'text/event-stream' },
        body: JSON.stringify({ answer: text }),
      });
      if (!res.ok || !res.body) throw new Error('Could not send answer');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = ''; let full = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n'); buffer = lines.pop() || '';
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          try {
            const evt = JSON.parse(line.slice(5).trim());
            if (evt.chunk) { full += evt.chunk; setStreaming(full); }
          } catch (err) { /* ignore partial */ }
        }
      }
      setStreaming('');
      await load();
    } catch (err) {
      // Fallback to non-streaming endpoint
      try { await api(`/api/interview/${sessionId}/answer`, { method: 'POST', body: { answer: text } }); await load(); }
      catch (e2) { setError(e2.message); }
    } finally { setBusy(false); }
  }

  async function finish() {
    setBusy(true); setError('');
    try { const d = await api(`/api/interview/${sessionId}/finish`, { method: 'POST', body: {} }); setSession(d.session); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  const report = session && session.status === 'FINISHED' ? session.reportJson : null;

  return (
    <Shell title="AI Mock Interview" subtitle={session ? `${session.roleTitle} · ${session.level} · ${session.language} · ${session.type}` : 'Loading session…'}>
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error}</p>}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2 flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-brand-700 to-brand-500 text-white px-6 py-4 flex items-center justify-between">
            <div><p className="font-extrabold">AI Interviewer</p><p className="text-sm text-blue-100">One question at a time · feedback after each answer</p></div>
            {session && typeof session.totalScore === 'number' && <span className="chip !bg-white/20 !text-white"><Trophy size={14} className="mr-1" />{session.totalScore}/100</span>}
          </div>
          <div className="p-5 space-y-4 overflow-y-auto max-h-[60vh] bg-blue-50/50">
            {!session && <p className="text-slate-500">Loading…</p>}
            {session && session.messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'USER' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 whitespace-pre-wrap ${m.sender === 'USER' ? 'bg-brand-600 text-white rounded-br-md' : 'bg-white border border-blue-100 rounded-bl-md'}`}>
                  <p className="text-sm leading-relaxed">{m.content}</p>
                  {m.sender === 'USER' && typeof m.score === 'number' && (
                    <p className="mt-2"><span className="chip !bg-white/20 !text-white">Score {m.score}/100</span></p>
                  )}
                  {m.sender === 'USER' && m.feedback && <p className="text-xs mt-2 text-blue-100">{m.feedback}</p>}
                </div>
              </div>
            ))}
            {streaming && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-bl-md px-4 py-3 bg-white border border-blue-100 whitespace-pre-wrap text-sm">{streaming}<span className="animate-pulse">▍</span></div>
              </div>
            )}
            {busy && !streaming && <p className="text-sm text-slate-500 font-semibold">AI is thinking…</p>}
            <div ref={bottomRef} />
          </div>
          {session && session.status !== 'FINISHED' ? (
            <form onSubmit={send} className="p-4 border-t border-blue-100 flex gap-3">
              <input className="input flex-1" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer… example diye bolo" />
              <button className="btn-primary" disabled={busy || !answer.trim()}><Send size={18} /></button>
              <button type="button" className="btn-ghost" disabled={busy} onClick={finish}><Flag size={18} /> Finish</button>
            </form>
          ) : (
            <div className="p-4 border-t border-blue-100 flex gap-3">
              <Link href="/interview" className="btn-primary">New mock interview</Link>
              <Link href="/dashboard" className="btn-ghost">Back to dashboard</Link>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {report ? (
            <div className="card p-6">
              <h2 className="font-extrabold text-lg flex items-center gap-2"><Trophy className="text-brand-600" /> Report Card</h2>
              <p className="text-5xl font-black text-brand-700 mt-3">{report.totalScore}<span className="text-lg text-slate-400">/100</span></p>
              <div className="mt-3"><ScoreBar value={report.totalScore} /></div>
              <p className="text-sm text-slate-600 mt-3">Answered {report.answered} question(s).</p>
              {report.bestAnswer && <div className="mt-4"><p className="font-bold text-green-700">Best answer ({report.bestAnswer.score}/100)</p><p className="text-sm text-slate-700 mt-1">{report.bestAnswer.content}</p></div>}
              {report.weakestAnswer && <div className="mt-4"><p className="font-bold text-red-600">Weakest answer ({report.weakestAnswer.score}/100)</p><p className="text-sm text-slate-700 mt-1">{report.weakestAnswer.content}</p></div>}
              <div className="mt-4">
                <p className="font-bold mb-2">Topics to revise</p>
                <div className="flex flex-wrap gap-2">{(report.topicsToRevise || []).map((t) => <span key={t} className="chip chip-red">{t}</span>)}</div>
              </div>
              <p className="text-sm text-slate-700 mt-4">{report.nextPractice}</p>
            </div>
          ) : (
            <div className="card p-6">
              <h2 className="font-extrabold text-lg">How scoring works</h2>
              <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-700 text-sm">
                <li>Clarity — answer bujha jay kina</li>
                <li>Correctness — main point esheche kina</li>
                <li>Example — real project-er example dile score bare</li>
                <li>Confidence — lomba, guchano answer</li>
              </ul>
              <p className="text-sm text-slate-500 mt-4">Finish press korle full report card paba.</p>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
