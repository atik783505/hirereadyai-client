'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FileText, Target, Mic, Flame } from 'lucide-react';
import Shell, { ScoreBar, Empty } from '../../components/Shell';
import { api } from '../../lib/api';
import { useAuth } from '../../lib/auth';

function Stat({ icon: Icon, label, value, suffix, sub }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <span className="w-11 h-11 rounded-2xl bg-blue-100 text-brand-700 flex items-center justify-center"><Icon size={22} /></span>
        <p className="font-semibold text-slate-500">{label}</p>
      </div>
      <p className="text-4xl font-black mt-3">{value ?? '—'}<span className="text-base text-slate-400 font-bold">{suffix}</span></p>
      <div className="mt-3"><ScoreBar value={typeof value === 'number' ? value : 0} /></div>
      <p className="text-sm text-slate-500 mt-2">{sub}</p>
    </div>
  );
}

function Chart({ history }) {
  const points = (history || []).filter((h) => h.cvScore || h.interviewScore);
  if (points.length < 2) return <p className="text-slate-500">Upload a CV and finish a mock interview to see your progress graph.</p>;
  const w = 560; const h = 180;
  const line = (key) => points.map((p, i) => `${(i / (points.length - 1)) * (w - 40) + 20},${h - 20 - ((p[key] || p.cvScore || p.interviewScore || 0) / 100) * (h - 40)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      {[0, 25, 50, 75, 100].map((y) => (
        <g key={y}>
          <line x1="20" x2={w - 20} y1={h - 20 - (y / 100) * (h - 40)} y2={h - 20 - (y / 100) * (h - 40)} stroke="#dbeafe" />
          <text x="0" y={h - 16 - (y / 100) * (h - 40)} fontSize="11" fill="#64748b">{y}</text>
        </g>
      ))}
      <polyline points={line('cvScore')} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinejoin="round" />
      <polyline points={line('interviewScore')} fill="none" stroke="#93c5fd" strokeWidth="3" strokeDasharray="6 5" strokeLinejoin="round" />
    </svg>
  );
}

function Gauge({ value }) {
  const v = value || 0;
  const r = 70; const c = 2 * Math.PI * r;
  return (
    <div className="relative w-44 h-44 mx-auto">
      <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#dbeafe" strokeWidth="16" />
        <circle cx="90" cy="90" r={r} fill="none" stroke="#2563eb" strokeWidth="16" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (v / 100) * c} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-black">{value ?? '—'}</p>
        <p className="text-sm text-slate-500 font-semibold">/100 {v >= 75 ? 'Excellent' : v >= 55 ? 'Good' : 'Keep going'}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/api/dashboard/summary').then(setData).catch((e) => setError(e.message));
  }, []);

  return (
    <Shell title={`Assalamu Alaikum, ${user ? user.name.split(' ')[0] : ''} 👋`} subtitle="Here's your career progress. You're closer to your dream job!">
      {error && <p className="rounded-xl bg-red-50 text-red-700 px-4 py-3 font-semibold mb-5">{error} — is the backend running on NEXT_PUBLIC_API_URL?</p>}
      {!data && !error && <p className="text-slate-500 font-semibold">Loading your progress…</p>}
      {data && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <Stat icon={FileText} label="CV Score" value={data.cvScore} suffix="/100" sub={data.cvScore ? 'Latest CV analysis' : 'Upload your CV to get a score'} />
            <Stat icon={Target} label="Job Match" value={data.jobMatchScore} suffix="%" sub={data.recentMatches.length ? `${data.recentMatches.length} recent job match(es)` : 'Paste a job description to check match'} />
            <Stat icon={Mic} label="Interview Score" value={data.interviewScore} suffix="/100" sub={`Based on ${data.sessionsCompleted} finished session(s)`} />
            <Stat icon={Flame} label="Practice Streak" value={data.streak} suffix=" days" sub={data.streak ? 'Keep it up! 🔥' : 'Practise today to start a streak'} />
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <div className="card p-6 lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <div><h2 className="font-extrabold text-lg">Progress Overview</h2><p className="text-sm text-slate-500">CV score and interview score over time</p></div>
                <span className="chip">● CV&nbsp;&nbsp;● Interview</span>
              </div>
              <Chart history={data.history} />
            </div>
            <div className="card p-6">
              <h2 className="font-extrabold text-lg mb-4">CV Score</h2>
              <Gauge value={data.cvScore} />
              <Link href="/cv" className="btn-ghost w-full mt-4">Improve my CV</Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <div className="card p-6">
              <h2 className="font-extrabold text-lg mb-4">Weak Topics to Improve</h2>
              {data.weakTopics.length === 0 && <p className="text-slate-500">No weak topics yet. Finish a mock interview or job match first.</p>}
              <div className="space-y-4">
                {data.weakTopics.map((w) => (
                  <div key={w.topic}>
                    <div className="flex justify-between text-sm font-semibold mb-1">
                      <span>{w.topic}</span>
                      <span className={w.progress < 50 ? 'text-red-600' : 'text-amber-600'}>{w.progress < 50 ? 'Needs Practice' : 'Improving'} · {w.progress}%</span>
                    </div>
                    <ScoreBar value={w.progress} color={w.progress < 50 ? '#ef4444' : '#f59e0b'} />
                  </div>
                ))}
              </div>
              <Link href="/interview" className="btn-primary mt-6">Practise mock interview</Link>
            </div>

            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-extrabold text-lg">Recommended Jobs for You</h2>
                <Link href="/job-match" className="text-brand-700 font-bold text-sm">Check a job →</Link>
              </div>
              {data.recentMatches.length === 0 && <Empty text="No job matches yet. Paste a job description to see your match score." actionHref="/job-match" actionLabel="Check job match" />}
              <div className="space-y-3">
                {data.recentMatches.map((m) => (
                  <div key={m.id} className="flex items-center gap-4 rounded-2xl border border-blue-100 p-4">
                    <span className="w-11 h-11 rounded-xl bg-blue-100 text-brand-700 flex items-center justify-center font-black">{(m.company || 'J')[0]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate">{m.roleTitle || 'Developer role'}</p>
                      <p className="text-sm text-slate-500 truncate">{m.company || 'Company'} · Dhaka</p>
                    </div>
                    <span className="chip">{m.matchScore}% Match</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
