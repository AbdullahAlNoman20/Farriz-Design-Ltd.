// FILE: src/Pages/Home/Home.jsx — public PORTFOLIO of Farriz Design Ltd. (view-only: no cart, no ordering)
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMail, FiPhone, FiMapPin, FiGlobe, FiMenu, FiX, FiChevronLeft, FiChevronRight, FiCheck, FiLogIn } from 'react-icons/fi';
import { PORTFOLIO as P } from '../../Components/constants/portfolio';
import { TECH_PARTNER } from '../../Components/constants/appConfig';
import { useCompany } from '../../Components/hooks/useCompany';
import Icon from '../../Components/Shared/Icon';

function useReveal() {
  const ref = useRef(null); const [on, setOn] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return undefined; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 }); io.observe(el); return () => io.disconnect(); }, []);
  return [ref, on];
}
function Reveal({ children, delay = 0, className = '', from = 'up' }) {
  const [ref, on] = useReveal();
  const t = { up: 'translate-y-8', left: '-translate-x-8', right: 'translate-x-8' }[from];
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ease-out ${on ? 'translate-x-0 translate-y-0 opacity-100' : `${t} opacity-0`} ${className}`}>{children}</div>;
}
const Eyebrow = ({ children, light }) => <p className={`mb-2 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-accent-300' : 'text-accent-600'}`}>{children}</p>;
const Title = ({ children, light, center }) => <h2 className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-900'} ${center ? 'text-center' : ''}`}>{children}</h2>;
const TONE = { brand: 'bg-brand-50 text-brand-700 border-brand-200', accent: 'bg-accent-50 text-accent-700 border-accent-200', teal: 'bg-teal-50 text-teal-700 border-teal-200', navy: 'bg-navy-50 text-navy-700 border-navy-200' };

function KnitPattern({ id = 'knit', stroke = '#ffffff', opacity = 0.07 }) {
  return (<svg className="absolute inset-0 h-full w-full" aria-hidden="true"><defs><pattern id={id} width="22" height="26" patternUnits="userSpaceOnUse"><path d="M3 2 L11 14 L19 2" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M3 15 L11 27 L19 15" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} /></svg>);
}
function SweaterArt() {
  return (
    <svg viewBox="0 0 320 300" className="mx-auto h-auto w-full max-w-md animate-float" role="img" aria-label="Knitted sweater illustration">
      <path d="M95 40 L70 55 L18 120 L55 150 L82 118 L82 262 Q82 276 96 276 L224 276 Q238 276 238 262 L238 118 L265 150 L302 120 L250 55 L225 40 Q160 78 95 40Z" fill="#0f8a3c" stroke="#062915" strokeWidth="3" strokeLinejoin="round" />
      <path d="M95 40 Q160 78 225 40 Q160 100 95 40Z" fill="#fff8eb" stroke="#062915" strokeWidth="3" />
      <rect x="82" y="248" width="156" height="28" rx="4" fill="#e08f17" stroke="#062915" strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${82 + 4} ${150 + i * 24} H${238 - 4}`} stroke="#fcc062" strokeWidth="6" strokeLinecap="round" opacity="0.9" />)}
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${90 + i * 10.5} 252 v20`} stroke="#824413" strokeWidth="1.6" opacity="0.7" />)}
      <path d="M160 100 V240" stroke="#fff8eb" strokeWidth="2.5" strokeDasharray="6 6" className="stitch-line" fill="none" />
      <path d="M30 120 L55 150 M290 120 L265 150" stroke="#fff8eb" strokeWidth="2.5" strokeDasharray="6 6" className="stitch-line" fill="none" />
    </svg>);
}

export default function Home() {
  const c = useCompany(); const [nav, setNav] = useState(false); const [scrolled, setScrolled] = useState(false); const [svc, setSvc] = useState(0); const [wheel, setWheel] = useState(0);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { const t = setInterval(() => setWheel((w) => (w + 1) % P.steps.length), 2600); return () => clearInterval(t); }, []);
  const links = [['About', '#about'], ['Products', '#products'], ['Services', '#services'], ['How we work', '#process'], ['Why us', '#why'], ['Contact', '#contact']];
  const perView = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3; const maxSvc = Math.max(0, P.services.length - perView);

  return (
    <div className="min-h-screen bg-white text-ink-800">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-ink-100 bg-white' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3"><span className="flex h-12 items-center rounded-xl bg-white px-2"><img src={c.logo || '/brand/farriz-logo.png'} alt={c.name} className="h-10 w-auto" /></span><span className={`hidden font-display text-lg font-extrabold sm:block ${scrolled ? 'text-brand-800' : 'text-white'}`}>{c.name}</span></a>
          <nav className="hidden items-center gap-1 lg:flex">{links.map(([l, h]) => <a key={l} href={h} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 ${scrolled ? 'text-ink-700 hover:bg-brand-50 hover:text-brand-700' : 'text-white/90 hover:bg-white/10'}`}>{l}</a>)}</nav>
          <div className="flex items-center gap-2"><Link to="/login" className="btn btn-accent"><FiLogIn /> Sign in</Link><button className={`btn-icon lg:hidden ${scrolled ? '' : 'text-white hover:bg-white/10'}`} onClick={() => setNav((n) => !n)} aria-label="Menu">{nav ? <FiX size={22} /> : <FiMenu size={22} />}</button></div>
        </div>
        {nav && <nav className="animate-fade-in border-t border-ink-100 bg-white px-5 py-3 lg:hidden">{links.map(([l, h]) => <a key={l} href={h} onClick={() => setNav(false)} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-brand-50">{l}</a>)}</nav>}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden bg-brand-900 pb-20 pt-32 text-white">
        <KnitPattern id="hero-knit" /><div className="absolute -right-24 -top-24 h-96 w-96 animate-spin-slow rounded-full border-[28px] border-accent-500/20" /><div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[24px] border-brand-500/30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
          <div className="animate-fade-up"><Eyebrow light>{P.hero.eyebrow}</Eyebrow><h1 className="font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">{P.hero.title}</h1><p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">{P.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" className="btn btn-accent px-6 py-3 text-base">{P.hero.cta1} <FiArrowRight /></a><Link to="/login" className="btn border border-white/40 px-6 py-3 text-base text-white hover:bg-white hover:text-brand-800"><FiLogIn /> {P.hero.cta2}</Link></div></div>
          <div className="animate-scale-in"><SweaterArt /></div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-5"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.highlights.map((h, i) => <Reveal key={h.title} delay={i * 90}><div className="card card-hover flex items-center gap-3 border-brand-100 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"><Icon name={h.icon} size={22} /></span><span><b className="block font-display text-sm text-navy-900">{h.title}</b><span className="text-xs text-ink-500">{h.text}</span></span></div></Reveal>)}</div></section>

      {/* ABOUT */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal from="left"><div className="relative mx-auto flex h-80 w-80 items-center justify-center sm:h-96 sm:w-96">
          <div className="absolute inset-0 animate-spin-slow">{['GiTShirt', 'GiTrousers', 'GiYarn', 'GiSewingMachine', 'GiRolledCloth', 'GiSewingNeedle', 'FiTriangle', 'FiMoon'].map((n, i, a) => { const ang = (i / a.length) * 2 * Math.PI; return <span key={n} className="absolute flex h-12 w-12 items-center justify-center rounded-full border border-accent-200 bg-accent-50 text-accent-700" style={{ left: `calc(50% + ${Math.cos(ang) * 44}% - 1.5rem)`, top: `calc(50% + ${Math.sin(ang) * 44}% - 1.5rem)` }}><span className="animate-spin-slow" style={{ animationDirection: 'reverse' }}><Icon name={n} size={22} /></span></span>; })}</div>
          <div className="flex h-44 w-44 items-center justify-center rounded-full bg-brand-50 sm:h-52 sm:w-52"><img src={c.logo || '/brand/farriz-logo.png'} alt="" className="h-28 w-auto sm:h-32" /></div></div></Reveal>
        <Reveal from="right"><Eyebrow>About us</Eyebrow><Title>{P.about.title}</Title>{P.about.paras.map((t) => <p key={t} className="mt-4 text-[15px] leading-relaxed text-ink-600">{t}</p>)}
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">{P.about.points.map((x) => <li key={x} className="flex items-start gap-2 text-sm font-medium text-ink-700"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><FiCheck size={12} /></span>{x}</li>)}</ul></Reveal>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-brand-50 py-24"><div className="mx-auto max-w-7xl px-5"><Reveal><Eyebrow>What we make</Eyebrow><Title center>Our products</Title></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{P.products.map(([ic, name], i) => (
          <Reveal key={name} delay={(i % 4) * 80}><div className="group relative flex h-44 cursor-default flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500 hover:bg-brand-700">
            <KnitPattern id={`p${i}`} stroke="#0f8a3c" opacity={0.08} /><span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent-400 group-hover:text-navy-950"><Icon name={ic} size={26} /></span><span className="relative px-2 text-center font-display text-sm font-bold text-navy-900 transition-colors group-hover:text-white">{name}</span></div></Reveal>))}</div></div></section>

      {/* SERVICES carousel */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-24"><div className="mb-10 flex flex-wrap items-end justify-between gap-4"><Reveal><Eyebrow>What we do</Eyebrow><Title>Our services</Title></Reveal><div className="flex gap-2"><button className="btn btn-outline h-11 w-11 rounded-full p-0" onClick={() => setSvc((s) => Math.max(0, s - 1))} aria-label="Previous"><FiChevronLeft /></button><button className="btn btn-primary h-11 w-11 rounded-full p-0" onClick={() => setSvc((s) => Math.min(maxSvc, s + 1))} aria-label="Next"><FiChevronRight /></button></div></div>
        <div className="overflow-hidden"><div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${svc * (100 / perView)}%)` }}>{P.services.map((s, i) => (
          <div key={s.title} className="shrink-0 px-2" style={{ width: `${100 / perView}%` }}><div className="card card-hover h-full p-6"><span className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${['bg-brand-600', 'bg-accent-500', 'bg-teal-600', 'bg-navy-800'][i % 4]} text-white`}><Icon name={s.icon} size={26} /></span><h3 className="font-display text-lg font-bold text-navy-900">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink-600">{s.text}</p></div></div>))}</div></div></section>

      {/* ADVANTAGE */}
      <section className="bg-navy-950 py-24 text-white"><div className="relative mx-auto max-w-7xl px-5"><Reveal><Eyebrow light>Why it works</Eyebrow><Title light>Competitive advantage</Title></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.advantages.map((a, i) => <Reveal key={a.title} delay={i * 100}><div className={`h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 ${TONE[a.tone]}`}><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white"><Icon name={a.icon} size={24} /></span><h3 className="font-display text-base font-extrabold text-navy-900">{a.title}</h3><p className="mt-1.5 text-sm text-ink-700">{a.text}</p></div></Reveal>)}</div></div></section>

      {/* PROCESS wheel */}
      <section id="process" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <Reveal from="left"><svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm" role="img" aria-label="Our process wheel">
          {P.steps.map((s, i) => { const a0 = (i / P.steps.length) * 2 * Math.PI - Math.PI / 2; const a1 = ((i + 1) / P.steps.length) * 2 * Math.PI - Math.PI / 2; const R = 140; const r = 62; const p = (R2, a) => `${150 + R2 * Math.cos(a)},${150 + R2 * Math.sin(a)}`; const mid = (a0 + a1) / 2; const on = i === wheel;
            return <g key={s.title} onMouseEnter={() => setWheel(i)} className="cursor-pointer"><path d={`M${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)}Z`} fill={on ? '#e08f17' : ['#0f8a3c', '#0d6f33', '#0c849c', '#1f4179', '#163060', '#0e5a2c'][i]} stroke="#fff" strokeWidth="3" style={{ transition: 'fill .4s, transform .4s', transformOrigin: '150px 150px', transform: on ? 'scale(1.04)' : 'scale(1)' }} /><text x={150 + 101 * Math.cos(mid)} y={150 + 101 * Math.sin(mid) + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans">{i + 1}</text></g>; })}
          <circle cx="150" cy="150" r="52" fill="#fff" stroke="#eceef2" strokeWidth="2" /><foreignObject x="104" y="104" width="92" height="92"><div className="flex h-full w-full flex-col items-center justify-center text-center"><span className="text-brand-700"><Icon name={P.steps[wheel].icon} size={28} /></span><span className="mt-1 px-1 text-[9px] font-extrabold uppercase leading-tight text-navy-900">{P.steps[wheel].title}</span></div></foreignObject></svg></Reveal>
        <Reveal from="right"><Eyebrow>How we work</Eyebrow><Title>From brief to shipment, one connected flow</Title><ol className="mt-6 space-y-2.5">{P.steps.map((s, i) => <li key={s.title} onMouseEnter={() => setWheel(i)} className={`flex cursor-default items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${wheel === i ? 'translate-x-2 border-accent-400 bg-accent-50' : 'border-ink-100 bg-white'}`}><span className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-extrabold text-white ${wheel === i ? 'bg-accent-500' : 'bg-brand-600'}`}>{i + 1}</span><b className="font-display text-sm text-navy-900">{s.title}</b></li>)}</ol></Reveal>
      </section>

      {/* WHY */}
      <section id="why" className="bg-ink-50 py-24"><div className="mx-auto max-w-7xl px-5"><Reveal><Eyebrow>Our promise</Eyebrow><Title center>Why choose us</Title></Reveal><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.why.map((w, i) => <Reveal key={w.title} delay={i * 90}><div className="card card-hover h-full p-6 text-center"><span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-100 text-accent-700"><Icon name={w.icon} size={26} /></span><h3 className="font-display text-base font-bold text-navy-900">{w.title}</h3><p className="mt-2 text-sm text-ink-600">{w.text}</p></div></Reveal>)}</div></div></section>

      {/* BUYERS + MARKETS */}
      <section className="mx-auto max-w-7xl px-5 py-20"><Reveal><Title center>Buyers we serve</Title></Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{P.buyers.map((b) => <span key={b} className="rounded-xl border border-ink-100 px-8 py-4 font-display text-lg font-extrabold tracking-wide text-ink-500 transition-colors duration-300 hover:border-brand-500 hover:text-brand-700">{b}</span>)}</div>
        <div className="relative mt-10 overflow-hidden"><div className="flex w-max animate-marquee gap-3">{[...P.markets, ...P.markets, ...P.markets, ...P.markets].map((m, i) => <span key={i} className="pill pill-info px-4 py-2 text-xs"><FiGlobe /> {m}</span>)}</div></div></section>

      {/* COMPLIANCE */}
      <section className="bg-brand-800 py-20 text-white"><div className="relative mx-auto max-w-7xl overflow-hidden px-5"><KnitPattern id="cmp" opacity={0.05} /><div className="relative grid items-center gap-8 lg:grid-cols-2"><Reveal><Eyebrow light>Compliance-ready sourcing</Eyebrow><Title light>Quality and compliance, documented</Title></Reveal><Reveal delay={120}><ul className="space-y-3">{P.compliance.map((x) => <li key={x} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-400 text-navy-950"><FiCheck /></span>{x}</li>)}</ul></Reveal></div></div></section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-navy-950 py-24 text-white"><KnitPattern id="ct" opacity={0.04} /><div className="relative mx-auto max-w-7xl px-5">
        <Reveal><div className="mx-auto max-w-2xl text-center"><Title light center>{P.cta.title}</Title><p className="mt-4 text-brand-100">{P.cta.text}</p><a href={`mailto:${c.email}`} className="btn btn-accent mt-7 px-7 py-3 text-base"><FiMail /> {c.email}</a></div></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">{[[FiMapPin, 'US Office', c.usOffice, c.usPhone], [FiMapPin, 'Bangladesh Office', c.bdOffice, c.phone], [FiGlobe, 'Online', c.website, c.email]].map(([I, t, a, p], i) => <Reveal key={t} delay={i * 90}><div className="h-full rounded-2xl border border-navy-700 bg-navy-900 p-5 transition-colors duration-300 hover:border-accent-400"><span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-400 text-navy-950"><I size={18} /></span><h3 className="font-display font-bold">{t}</h3><p className="mt-1 text-sm text-ink-300">{a}</p><p className="mt-2 flex items-center gap-2 text-sm font-semibold text-accent-300"><FiPhone size={14} /> {p}</p></div></Reveal>)}</div></div></section>

      {/* FOOTER */}
      <footer className="border-t border-navy-800 bg-navy-950 py-8 text-ink-300"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-3"><span className="flex h-11 items-center rounded-xl bg-white px-2"><img src={c.logo || '/brand/farriz-logo.png'} alt="" className="h-9 w-auto" /></span><div><p className="font-display text-sm font-bold text-white">{c.name}</p><p className="text-xs">© {new Date().getFullYear()} All rights reserved.</p></div></div>
        <div className="flex items-center gap-3"><span className="text-[10px] uppercase tracking-widest">{TECH_PARTNER.line}</span><span className="flex h-11 items-center gap-2 rounded-xl bg-white px-3"><img src={TECH_PARTNER.logo} alt="" className="h-8 w-auto" /><b className="font-display text-sm text-navy-800">{TECH_PARTNER.name}</b></span></div></div></footer>
    </div>
  );
}
