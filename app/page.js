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
            CV theke interview — <span className="text-brand-600">AI diye job-ready</span> hou.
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
            <p className="text-sm text-slate-600 mt-1">“JavaScript-e async/await kivabe kaj kore, example diye bolo.”</p>
            <p className="text-sm mt-2"><span className="chip chip-green">Score 78/100</span> <span className="text-slate-500">Bhalo answer, example ache.</span></p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="max-w-7xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="chip">How it works</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4">Tin step-e <span className="text-brand-600">job-ready</span></h2>
          <p className="text-slate-600 mt-3">No complicated setup. CV dao, job match dekho, interview practice koro — sob ek jaygay.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            [Upload, '1', 'Upload your CV', 'PDF upload koro ba text paste koro. AI score, strengths, missing sections ar ATS keyword check kore dibe.'],
            [ClipboardList, '2', 'Match a job', 'Job description paste korlei match score, missing skills ar 14-day study plan peye jabe.'],
            [MessagesSquare, '3', 'Practise the interview', 'Bangla, Banglish ba English-e mock interview — prottek answer-e feedback ar score, seshe report card.'],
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
          <h2 className="text-3xl md:text-4xl font-black mt-4">Job search-er <span className="text-brand-600">sob prostuti</span> ek app-e</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {[
            [FileText, 'CV Review', 'Score, strengths, weaknesses, missing sections, ATS keywords and line-by-line rewrite suggestions.'],
            [Target, 'Job Match', 'Match score, matched and missing skills, learn-first list, 14-day study plan and a cover letter draft.'],
            [Mic, 'Mock Interview', 'One question at a time, follow-ups like a real interviewer, feedback and a rubric score after every answer.'],
            [ClipboardList, 'Application Tracker', 'Company, role, match score and status — Applied, Interview, Rejected or Offer — sob track koro.'],
            [LayoutDashboard, 'Progress Dashboard', 'CV, job match and interview score history, weak topics and your daily practice streak.'],
            [Languages, 'Bangla / Banglish / English', 'Je language-e comfortable, sei language-ei practice. Feedback-o asbe tomar language-ei.'],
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
            <h2 className="text-3xl md:text-4xl font-black mt-4">Bangladeshi job seeker-der <span className="text-brand-600">real problem</span> niye banano</h2>
            <p className="text-slate-600 mt-4">
              “Amar CV ki thik ache? Ei job-er jonno ki ki shikhte hobe? Interview-e ki bolbo?”
              HireReady ei tin proshner-i uttor dey — honest score, clear study plan ar practice-er sujog diye.
              AI kokhono tomar hoye mithya experience banabe na; ja ache setai strong kore sajate help korbe.
            </p>
            <Link href={startHref} className="btn-primary mt-6">Try it free <ArrowRight size={18} /></Link>
          </div>
          <ul className="space-y-4">
            {[
              [TrendingUp, 'Honest score, clear next step', 'Sudhu score na — keno score kom, ar konta age shikhle score barbe, setao bola hoy.'],
              [ShieldCheck, 'Your CV stays private', 'CV sudhu tomar account-ei thake, onno keu dekhte pare na. Chaile jekono somoy delete korte parba.'],
              [Languages, 'Nijer language-e practice', 'Bangla ba Banglish-e answer diye confidence baro, tarpor English-e try koro.'],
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
              <h2 className="text-3xl md:text-4xl font-black mt-4">Limit shesh holeo practice bondho hobe na</h2>
              <p className="text-blue-100 mt-4">
                HireReady ekadhik AI provider use kore — interview chat-e Groq, CV analysis-e Gemini,
                backup hishebe OpenRouter. Ekta provider-er free limit shesh hole system nijei onnotay
                switch kore, ar sob bondho thakleo rule-based mode-e practice chole. Tai cost pray zero.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                [MessagesSquare, 'Groq', 'Fast interview chat'],
                [FileText, 'Gemini', 'CV & job analysis'],
                [RefreshCw, 'Auto fallback', 'Limit hole switch'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="rounded-2xl bg-white/10 p-5">
                  <Icon size={26} />
                  <h3 className="font-extrabold mt-3">{title}</h3>
                  <p className="text-blue-100 text-sm mt-1">{text}</p>
                </div>
              ))}
              <div className="sm:col-span-3 flex items-center gap-3 rounded-2xl bg-white/10 p-5">
                <Wallet size={26} className="shrink-0" />
                <p className="text-blue-50 text-sm">Free tier diyei chole bole job seeker-der jonno free rakha sombhob hoyeche. Per-user daily limit ache jeno sobai soman sujog pay.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-4xl mx-auto px-5 pb-16 scroll-mt-8">
        <div className="text-center">
          <span className="chip"><HelpCircle size={14} className="mr-1" /> FAQ</span>
          <h2 className="text-3xl md:text-4xl font-black mt-4">Sadharon <span className="text-brand-600">proshno</span></h2>
        </div>
        <div className="mt-10 space-y-4">
          {[
            ['HireReady ki free?', 'Ha, ekhon free-tei use kora jay. Free AI tier diye chole bole cost pray zero; prottek user-er jonno daily limit ache jeno system sobar jonno chole.'],
            ['Kon language-e mock interview dite parbo?', 'Bangla, Banglish ar English — tin-tai. Session shurur somoy language beche nile proshno ar feedback sei language-ei asbe.'],
            ['Amar CV ki safe thakbe?', 'CV sudhu tomar account-er sathe jukto thake, onno user dekhte pare na. Chaile My CV page theke jekono somoy CV delete korte parba.'],
            ['Eta use korlei ki job peye jabo?', 'Na — kono tool-i job guarantee dite pare na. HireReady tomar CV strong korte, skill gap bujhte ar interview practice korte help kore; job pawa nirbhor kore tomar prostuti ar application-er upor.'],
            ['Demo account ache ki?', 'Ha. Login page-e demo account pre-filled thake (user@demo.com / User123!), chaile nijer account-o khulte parba free-te.'],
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
          <h2 className="text-3xl md:text-5xl font-black leading-tight">Ajkei shuru koro —<br />CV theke interview porjonto.</h2>
          <p className="text-blue-100 text-lg mt-4 max-w-2xl mx-auto">Free account khule CV upload koro, ba demo login diye age ghure dekho.</p>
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
              AI CV review, job match ar mock interview coach — Bangladeshi job seeker-der jonno banano.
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
