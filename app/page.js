'use client';
import Link from 'next/link';
import { FileText, Target, Mic, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../lib/auth';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      <header className="max-w-7xl mx-auto flex items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white flex items-center justify-center font-black text-xl">H</span>
          <span className="font-extrabold text-xl">HireReady <span className="text-brand-600">AI</span></span>
        </div>
        <div className="flex gap-3">
          {user ? <Link href="/dashboard" className="btn-primary">Open Dashboard</Link> : (<>
            <Link href="/login" className="btn-ghost">Login</Link>
            <Link href="/register" className="btn-primary">Start Free</Link>
          </>)}
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-5 pt-10 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="chip"><Sparkles size={14} className="mr-1" /> Built for Bangladeshi job seekers</span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mt-5">
            CV theke interview — <span className="text-brand-600">AI diye job-ready</span> hou.
          </h1>
          <p className="text-lg text-slate-600 mt-5">
            Upload your CV, paste a job description to see your match score and missing skills,
            then practise a mock interview in Bangla, Banglish or English with feedback after every answer.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href={user ? '/dashboard' : '/register'} className="btn-primary text-base">Start practising — free</Link>
            <Link href="/login" className="btn-ghost text-base">Demo login</Link>
          </div>
          <ul className="mt-7 space-y-2 text-slate-700">
            {['ATS keyword check and CV rewrite suggestions', '14-day study plan from your skill gap', 'Works even with no AI key — smart rule-based fallback'].map((t) => (
              <li key={t} className="flex gap-2"><CheckCircle2 className="text-brand-600 shrink-0" size={20} />{t}</li>
            ))}
          </ul>
          <p className="text-xs text-slate-400 mt-6">Demo: user@demo.com / User123! — No tool can guarantee a job; HireReady helps you prepare honestly.</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-extrabold text-lg">Your career progress</h2>
            <span className="chip">Live demo data</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[['CV Score', '82/100'], ['Job Match', '76%'], ['Interview', '71/100']].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-blue-50 p-4">
                <p className="text-xs font-semibold text-slate-500">{label}</p>
                <p className="text-2xl font-black text-brand-700 mt-1">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {[['JavaScript (ES6+)', 45, '#ef4444'], ['Communication Skills', 62, '#f59e0b'], ['React & Next.js', 80, '#2563eb']].map(([label, v, color]) => (
              <div key={label}>
                <div className="flex justify-between text-sm font-semibold mb-1"><span>{label}</span><span>{v}%</span></div>
                <div className="h-2.5 rounded-full bg-blue-100"><div className="h-full rounded-full" style={{ width: `${v}%`, background: color }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-blue-100 p-4">
            <p className="text-sm font-bold text-brand-700">AI Mock Interview</p>
            <p className="text-sm text-slate-600 mt-1">“JavaScript-e async/await kivabe kaj kore, example diye bolo.”</p>
            <p className="text-sm mt-2"><span className="chip chip-green">Score 78/100</span> <span className="text-slate-500">Bhalo answer, example ache.</span></p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-20 grid md:grid-cols-4 gap-5">
        {[
          [FileText, 'CV Review', 'Score, strengths, missing sections and ATS keywords.'],
          [Target, 'Job Match', 'Match score, missing skills and a 14-day study plan.'],
          [Mic, 'Mock Interview', 'One question at a time, feedback and rubric score.'],
          [TrendingUp, 'Progress', 'Score history, weak topics and practice streak.'],
        ].map(([Icon, title, text]) => (
          <div key={title} className="card p-6">
            <span className="w-12 h-12 rounded-2xl bg-blue-100 text-brand-700 flex items-center justify-center"><Icon size={24} /></span>
            <h3 className="font-extrabold text-lg mt-4">{title}</h3>
            <p className="text-slate-600 mt-1">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
