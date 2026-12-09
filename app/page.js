'use client';
import Link from 'next/link';
import {
  FileText, Target, Mic, TrendingUp, Sparkles, CheckCircle2,
  Upload, ClipboardList, MessagesSquare, LayoutDashboard, Languages,
  ShieldCheck, Wallet, RefreshCw, HelpCircle, ArrowRight, Github, Globe,
} from 'lucide-react';
import { useAuth } from '../lib/auth';

const year = new Date().getFullYear();

export default function Home() {
  const { user } = useAuth();
  const startHref = user ? '/dashboard' : '/register';
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      <header className="max-w-7xl mx-auto flex items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white flex items-center justify-center font-black text-xl">H</span>
          <span className="font-extrabold text-xl">HireReady <span className="text-brand-600">AI</span></span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a href="#how-it-works" className="hover:text-brand-700">How it works</a>
          <a href="#features" className="hover:text-brand-700">Features</a>
          <a href="#why" className="hover:text-brand-700">Why HireReady</a>
          <a href="#faq" className="hover:text-brand-700">FAQ</a>
        </nav>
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
            From CV to interview — <span className="text-brand-600">get job-ready with AI</span>.
          </h1>
          <p className="text-lg text-slate-600 mt-5">
            Upload your CV, paste a job description to see your match score and missing skills,
            then practise a mock interview in Bangla, Banglish or English with feedback after every answer.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href={startHref} className="btn-primary text-base">Start practising — free</Link>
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
            <p className="text-sm text-slate-600 mt-1">“How does async/await work in JavaScript? Explain with an example.”</p>
            <p className="text-sm mt-2"><span className="chip chip-green">Score 78/100</span> <span className="text-slate-500">Good answer — clear example.</span></p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="max-w-7xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="chip">How it works</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4">Job-ready in <span className="text-brand-600">three steps</span></h2>
          <p className="text-slate-600 mt-3">No complicated setup. Upload your CV, check your job match, and practise interviews — all in one place.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            [Upload, '1', 'Upload your CV', 'Upload a PDF or paste your CV text. AI checks your score, strengths, missing sections and ATS keywords.'],
            [ClipboardList, '2', 'Match a job', 'Paste a job description to get your match score, missing skills and a 14-day study plan.'],
            [MessagesSquare, '3', 'Practise the interview', 'Mock interviews in Bangla, Banglish or English — feedback and a score after every answer, plus a final report card.'],
          ].map(([Icon, step, title, text]) => (
            <div key={title} className="card p-6 relative">
              <span className="absolute top-5 right-6 text-4xl font-black text-blue-100">{step}</span>
              <span className="w-12 h-12 rounded-2xl bg-blue-100 text-brand-700 flex items-center justify-center"><Icon size={24} /></span>
              <h3 className="font-extrabold text-lg mt-4">{title}</h3>
              <p className="text-slate-600 mt-1">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="chip">Features</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4">All your job-search <span className="text-brand-600">preparation</span> in one app</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {[
            [FileText, 'CV Review', 'Score, strengths, weaknesses, missing sections, ATS keywords and line-by-line rewrite suggestions.'],
            [Target, 'Job Match', 'Match score, matched and missing skills, learn-first list, 14-day study plan and a cover letter draft.'],
            [Mic, 'Mock Interview', 'One question at a time, follow-ups like a real interviewer, feedback and a rubric score after every answer.'],
            [ClipboardList, 'Application Tracker', 'Company, role, match score and status — Applied, Interview, Rejected or Offer — all in one tracker.'],
            [LayoutDashboard, 'Progress Dashboard', 'CV, job match and interview score history, weak topics and your daily practice streak.'],
            [Languages, 'Bangla / Banglish / English', 'Practise in the language you are comfortable with, and get feedback in that same language.'],
          ].map(([Icon, title, text]) => (
            <div key={title} className="card p-6">
              <span className="w-12 h-12 rounded-2xl bg-blue-100 text-brand-700 flex items-center justify-center"><Icon size={24} /></span>
              <h3 className="font-extrabold text-lg mt-4">{title}</h3>
              <p className="text-slate-600 mt-1">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="why" className="max-w-7xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="card p-8 md:p-10 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="chip">Why HireReady</span>
            <h2 className="text-3xl md:text-4xl font-black mt-4">Built around the <span className="text-brand-600">real problems</span> Bangladeshi job seekers face</h2>
            <p className="text-slate-600 mt-4">
              “Is my CV good enough? What do I need to learn for this job? What will I say in the interview?”
              HireReady answers all three — with an honest score, a clear study plan and room to practise.
              AI will never invent experience for you; it helps you present what you already have, more strongly.
            </p>
            <Link href={startHref} className="btn-primary mt-6">Try it free <ArrowRight size={18} /></Link>
          </div>
          <ul className="space-y-4">
            {[
              [TrendingUp, 'Honest score, clear next step', 'Not just a score — it explains why your score is low and what to learn first to raise it.'],
              [ShieldCheck, 'Your CV stays private', 'Your CV stays in your account only — no one else can see it, and you can delete it at any time.'],
              [Languages, 'Practise in your own language', 'Build confidence by answering in Bangla or Banglish first, then try in English.'],
            ].map(([Icon, title, text]) => (
              <li key={title} className="flex gap-4">
                <span className="w-11 h-11 shrink-0 rounded-2xl bg-blue-100 text-brand-700 flex items-center justify-center"><Icon size={22} /></span>
                <span>
                  <span className="font-extrabold block">{title}</span>
                  <span className="text-slate-600">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-8 md:p-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex px-3 py-1 rounded-full bg-white/15 text-sm font-semibold">Smart AI, near-zero cost</span>
              <h2 className="text-3xl md:text-4xl font-black mt-4">Practice never stops, even when a limit runs out</h2>
              <p className="text-blue-100 mt-4">
                HireReady uses multiple AI providers — Groq for interview chat, Gemini for CV analysis,
                and OpenRouter as backup. If one provider's free limit runs out, the system switches to
                another automatically, and even if all are unavailable, rule-based mode keeps practice going.
                That keeps the cost near zero.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                [MessagesSquare, 'Groq', 'Fast interview chat'],
                [FileText, 'Gemini', 'CV & job analysis'],
                [RefreshCw, 'Auto fallback', 'Switches at the limit'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="rounded-2xl bg-white/10 p-5">
                  <Icon size={26} />
                  <h3 className="font-extrabold mt-3">{title}</h3>
                  <p className="text-blue-100 text-sm mt-1">{text}</p>
                </div>
              ))}
              <div className="sm:col-span-3 flex items-center gap-3 rounded-2xl bg-white/10 p-5">
                <Wallet size={26} className="shrink-0" />
                <p className="text-blue-50 text-sm">Free tiers keep it free for job seekers, with a per-user daily limit so everyone gets a fair chance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-4xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="text-center">
          <span className="chip"><HelpCircle size={14} className="mr-1" /> FAQ</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4">Frequently asked <span className="text-brand-600">questions</span></h2>
        </div>
        <div className="mt-10 space-y-4">
          {[
            ['Is HireReady free?', 'Yes, it is free to use right now. It runs on free AI tiers, so the cost stays near zero, with a daily limit per user so the system works for everyone.'],
            ['Which languages can I use for mock interviews?', 'Bangla, Banglish and English — all three. Pick your language when you start a session, and the questions and feedback will come in that language.'],
            ['Is my CV safe?', 'Your CV is tied to your account only and other users cannot see it. You can delete it at any time from the My CV page.'],
            ['Will using this guarantee me a job?', 'No — no tool can guarantee a job. HireReady helps you strengthen your CV, understand your skill gaps and practise interviews; getting hired depends on your preparation and applications.'],
            ['Is there a demo account?', 'Yes. The demo account is pre-filled on the login page (user@demo.com / User123!), or you can create your own free account.'],
          ].map(([q, a]) => (
            <details key={q} className="card p-5 group">
              <summary className="font-extrabold cursor-pointer list-none flex items-center justify-between gap-4">
                {q}
                <span className="text-brand-600 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-slate-600 mt-3">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 text-white text-center p-10 md:p-14">
          <h2 className="text-3xl md:text-5xl font-black leading-tight">Start today —<br />from CV to interview.</h2>
          <p className="text-blue-100 text-lg mt-4 max-w-2xl mx-auto">Create a free account and upload your CV, or look around first with the demo login.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href={startHref} className="inline-flex items-center gap-2 bg-white text-brand-800 font-bold rounded-xl px-6 py-3 hover:bg-blue-50">
              Start free <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="inline-flex items-center gap-2 bg-white/15 text-white font-bold rounded-xl px-6 py-3 hover:bg-white/25">
              Demo login
            </Link>
          </div>
          <p className="text-blue-200 text-sm mt-5">Demo: user@demo.com / User123!</p>
        </div>
      </section>

      <footer className="bg-brand-950 text-blue-100">
        <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-black text-xl">H</span>
              <span className="font-extrabold text-xl text-white">HireReady <span className="text-brand-300">AI</span></span>
            </div>
            <p className="text-blue-200 mt-4 text-sm leading-relaxed">
              AI CV review, job match and mock interview coach — built for Bangladeshi job seekers.
            </p>
            <p className="text-blue-300 text-sm font-semibold mt-4">Built with AI. Understood by me.</p>
          </div>
          <nav aria-label="Product">
            <h3 className="font-extrabold text-white">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/cv" className="hover:text-white">CV Review</Link></li>
              <li><Link href="/job-match" className="hover:text-white">Job Match</Link></li>
              <li><Link href="/interview" className="hover:text-white">Mock Interview</Link></li>
              <li><Link href="/applications" className="hover:text-white">Application Tracker</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            </ul>
          </nav>
          <nav aria-label="Explore">
            <h3 className="font-extrabold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#how-it-works" className="hover:text-white">How it works</a></li>
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#why" className="hover:text-white">Why HireReady</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><Link href="/register" className="hover:text-white">Create free account</Link></li>
              <li><Link href="/login" className="hover:text-white">Login</Link></li>
            </ul>
          </nav>
          <nav aria-label="Resources">
            <h3 className="font-extrabold text-white">Resources</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="https://hirereadyai-client.vercel.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <Globe size={16} /> Live app
                </a>
              </li>
              <li>
                <a href="https://github.com/atik783505/hirereadyai-client" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <Github size={16} /> GitHub — Frontend
                </a>
              </li>
              <li>
                <a href="https://github.com/atik783505/hirereadyai-server" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <Github size={16} /> GitHub — Backend
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-blue-300">
            <p>© {year} HireReady AI. All rights reserved.</p>
            <p>No tool can guarantee a job — prepare honestly, apply confidently.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
