// FILE: src/Pages/Home/Home.jsx — public home page of Farriz Design Ltd. (information only: no cart, no ordering)
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLogIn, FiSend, FiCheck, FiPlus, FiMinus } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { PORTFOLIO as P } from '../../Components/constants/portfolio';
import { PRODUCTS } from '../../Components/constants/products';
import { useCompany } from '../../Components/hooks/useCompany';
import Icon from '../../Components/Shared/Icon';
import Photo, { SoftBg } from '../../Components/Shared/Photo';
import { BackToTop, ContactFab, Eyebrow, KnitPattern, Reveal, SiteFooter, SiteHeader, Title } from './SiteChrome';

// The four numbers count DOWN to their value every time they come into view. Change 'down' to 'up' to count up instead.
const COUNT_DIRECTION = 'down';
function Counter({ to }) {
  const ref = useRef(null); const [n, setN] = useState(COUNT_DIRECTION === 'down' ? to + 40 : 0);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined; let raf;
    const start = COUNT_DIRECTION === 'down' ? to + 40 : 0;
    const run = () => { const t0 = performance.now(); const tick = (t) => { const p = Math.min(1, (t - t0) / 1600); setN(Math.round(start + (to - start) * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick); }; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) run(); else { cancelAnimationFrame(raf); setN(start); } }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}
const TONE = { brand: 'bg-brand-50 text-brand-700 border-brand-200', accent: 'bg-accent-50 text-accent-700 border-accent-200', teal: 'bg-teal-50 text-teal-700 border-teal-200', navy: 'bg-navy-50 text-navy-700 border-navy-200' };

function SweaterArt() {
  return (
    <svg viewBox="0 0 320 300" className="mx-auto h-auto w-full animate-float" role="img" aria-label="Knitted sweater illustration">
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
  const c = useCompany(); const location = useLocation();
  const [active, setActive] = useState(''); const [sv, setSv] = useState(0); const [hoverSv, setHoverSv] = useState(false);
  const [wheel, setWheel] = useState(0); const [faq, setFaq] = useState(0); const [orbitHover, setOrbitHover] = useState(null);
  const [msg, setMsg] = useState({ name: '', company: '', email: '', phone: '', product: 'General inquiry', text: '' }); const [msgErr, setMsgErr] = useState({}); const [notice, setNotice] = useState('');
  const heroPhoto = useRef(null);

  useEffect(() => { const f = () => { if (heroPhoto.current && window.scrollY < 900) heroPhoto.current.style.transform = `translateY(${window.scrollY * 0.07}px)`; }; f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { const t = setInterval(() => setWheel((w) => (w + 1) % P.steps.length), 3200); return () => clearInterval(t); }, []);
  useEffect(() => { if (hoverSv) return undefined; const t = setInterval(() => setSv((s) => (s + 1) % P.services.length), 5000); return () => clearInterval(t); }, [hoverSv]);
  useEffect(() => {
    const ids = ['about', 'products', 'services', 'process', 'why', 'faq', 'contact'];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-40% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  // coming from a product page ("Request a quotation") or from a footer link: fill the product and jump to the section
  useEffect(() => {
    const prod = new URLSearchParams(location.search).get('product');
    if (prod) setMsg((m) => ({ ...m, product: prod, text: m.text || `I would like a quotation for: ${prod}.\n` }));
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 150); }
  }, [location.search, location.hash]);

  const recipient = c.email || import.meta.env.VITE_CONTACT_EMAIL || '';
  const phone = c.phone || c.usPhone || ''; const waDigits = phone.replace(/\D/g, '');
  const contacts = [[FiMapPin, 'US office', c.usOffice, c.usPhone], [FiMapPin, 'Bangladesh office', c.bdOffice, c.phone], [FiGlobe, 'Website', c.website, '']].filter(([, , a, p]) => a || p);
  const stats = [[2, 'Offices', 'United States and Bangladesh'], [PRODUCTS.length, 'Product ranges', 'Tops, bottoms, dresses, knitwear'], [P.services.length, 'Services', 'Design to shipment documents'], [P.steps.length, 'Steps', 'From brief to shipment']];

  const sendMessage = (e) => {
    e.preventDefault(); const err = {};
    if (!msg.name.trim()) err.name = 'Enter your name.';
    if (!msg.company.trim()) err.company = 'Enter your company.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email.trim())) err.email = 'Enter a valid email address.';
    if (!msg.text.trim()) err.text = 'Write a short message.';
    setMsgErr(err); setNotice(''); if (Object.keys(err).length) return;
    if (!recipient) { setNotice('This form is not connected to an email address yet. Enter the company email in Settings, Company Settings, and it will start working.'); return; }
    const body = `Name: ${msg.name}\nCompany: ${msg.company}\nEmail: ${msg.email}\nPhone: ${msg.phone || 'Not given'}\nProduct: ${msg.product}\n\n${msg.text}`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(`${msg.product} — inquiry from ${msg.company}`)}&body=${encodeURIComponent(body)}`;
    setNotice(`Your email program should open with the message ready. If it did not, write to ${recipient}.`);
  };
  const field = (k) => `w-full rounded-xl border bg-ink-50 px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100 ${msgErr[k] ? 'border-rose-400' : 'border-ink-200'}`;
  const lbl = 'mb-1 block text-xs font-bold uppercase tracking-wide text-ink-600';

  return (
    <div className="min-h-screen bg-white text-ink-800">
      <SiteHeader home active={active} />

      {/* HERO */}
      <section id="top" className="relative overflow-hidden bg-brand-900 pb-24 pt-32 text-white">
        <SoftBg name="login" tone="bg-brand-900/85" w={1400} />
        <div className="absolute -right-24 -top-24 h-96 w-96 animate-spin-slow rounded-full border-[28px] border-accent-500/20" /><div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[24px] border-brand-500/30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <div className="animate-fade-up"><Eyebrow light>{P.hero.eyebrow}</Eyebrow><h1 className="font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">{P.hero.title}</h1><p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">{P.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#contact" className="btn btn-accent px-6 py-3 text-base">{P.hero.cta1}</a><Link to="/login" className="btn border border-white/40 px-6 py-3 text-base text-white hover:bg-white hover:text-brand-800"><FiLogIn /> {P.hero.cta2}</Link></div></div>
          <div className="animate-scale-in"><div ref={heroPhoto} className="relative will-change-transform">
            <Photo name="hero" w={1100} className="h-80 rounded-3xl border-4 border-white/25 shadow-2xl sm:h-[27rem]" />
            <div className="absolute -bottom-8 -left-4 w-36 rounded-2xl bg-white p-3 shadow-xl sm:-left-8 sm:w-44"><SweaterArt /></div>
            <div className="absolute -right-2 top-6 animate-float rounded-xl bg-white px-4 py-2.5 text-navy-900 shadow-lg sm:-right-5"><b className="block font-display text-sm">Style to shipment</b><span className="text-[11px] text-ink-500">in one connected record</span></div>
          </div></div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-5"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.highlights.map((h, i) => <Reveal key={h.title} delay={i * 90}><div className="card card-hover flex items-center gap-3 border-brand-100 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"><Icon name={h.icon} size={22} /></span><span><b className="block font-display text-sm text-navy-900">{h.title}</b><span className="text-xs text-ink-500">{h.text}</span></span></div></Reveal>)}</div></section>

      {/* ABOUT */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <Reveal from="left"><div className="relative"><div className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border-2 border-brand-300" /><Photo name="about" w={1000} className="relative h-80 rounded-3xl shadow-xl sm:h-[28rem]" /></div></Reveal>
        <Reveal from="right"><Eyebrow>About us</Eyebrow><Title>{P.about.title}</Title>{P.about.paras.map((t) => <p key={t} className="mt-4 text-[15px] leading-relaxed text-ink-600">{t}</p>)}
          <div className="mt-7 grid gap-3 sm:grid-cols-2">{P.about.points.map(([ic, t, d]) => <div key={t} className="group rounded-2xl border border-ink-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"><span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white"><Icon name={ic} size={19} /></span><b className="block font-display text-sm text-navy-900">{t}</b><span className="mt-1 block text-xs leading-relaxed text-ink-600">{d}</span></div>)}</div></Reveal>
      </section>

      {/* ORBIT — its own section, centred; point at an icon to read what it stands for */}
      <section id="orbit" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal><div className="mx-auto max-w-2xl text-center"><Eyebrow>What we handle</Eyebrow><Title center>Products, yarn, making and samples</Title><p className="mt-3 text-sm text-ink-600">Point at an icon to see what it stands for.</p></div></Reveal>
          <Reveal from="zoom"><div className="px-6 py-10 sm:px-12">
            <div className="relative mx-auto aspect-square w-full max-w-[40rem]">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-300" />
              <div className="absolute inset-[9%] rounded-full border border-accent-300/80" />
              <div className="absolute inset-[22%] rounded-full border border-brand-200" />
              <div className={`absolute inset-0 animate-spin-slow ${orbitHover !== null ? '[animation-play-state:paused]' : ''}`}>
                {P.orbit.map((it, i) => { const ang = (i / P.orbit.length) * 2 * Math.PI - Math.PI / 2; const on = orbitHover === i; return (
                  <span key={it.label} className="absolute z-10" style={{ left: `calc(50% + ${Math.cos(ang) * 50}% - 2rem)`, top: `calc(50% + ${Math.sin(ang) * 50}% - 2rem)` }}>
                    <span className={`block animate-spin-slow ${orbitHover !== null ? '[animation-play-state:paused]' : ''}`} style={{ animationDirection: 'reverse' }}>
                      <button type="button" onMouseEnter={() => setOrbitHover(i)} onMouseLeave={() => setOrbitHover(null)} onFocus={() => setOrbitHover(i)} onBlur={() => setOrbitHover(null)} aria-label={it.label} className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-lg transition-all duration-300 ${on ? 'scale-125 border-accent-400 bg-accent-400 text-navy-950' : 'border-accent-200 bg-white text-accent-700'}`}>
                        <Icon name={it.icon} size={26} />
                        <span className={`pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 rounded-xl bg-navy-950 p-3 text-left text-xs text-white shadow-2xl transition-all duration-200 ${on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}><b className="mb-0.5 block font-display text-sm text-accent-300">{it.label}</b>{it.text}</span>
                      </button>
                    </span>
                  </span>); })}
              </div>
              <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-2xl ring-8 ring-brand-100 sm:h-52 sm:w-52"><img src={c.logo || '/brand/farriz-logo.png'} alt="" className="h-24 w-auto sm:h-32" /></div>
            </div></div></Reveal>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="relative overflow-hidden bg-navy-950 py-14 text-white"><SoftBg name="hero" tone="bg-navy-950/88" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([n, t, s], i) => <Reveal key={t} delay={i * 100} from="zoom"><div className="rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur"><p className="font-display text-5xl font-extrabold text-accent-300"><Counter to={n} /></p><p className="mt-1 font-display text-sm font-bold">{t}</p><p className="mt-0.5 text-xs text-ink-200">{s}</p></div></Reveal>)}</div></section>

      {/* PRODUCTS */}
      <section id="products" className="bg-brand-50 py-24"><div className="mx-auto max-w-7xl px-5"><Reveal><Eyebrow>What we make</Eyebrow><Title center>Our products</Title><p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-600">Open a product to see its yarns, constructions, styles, fit and the checks we run on it.</p></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{PRODUCTS.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 80}><Link to={`/products/${p.slug}`} className="group relative block overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500 hover:shadow-xl">
            <div className="relative aspect-square overflow-hidden"><div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><Photo name={p.photo} w={600} className="h-full w-full" /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
              <span className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-700 shadow transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent-400 group-hover:text-navy-950"><Icon name={p.icon} size={20} /></span>
              <p className="absolute inset-x-0 bottom-0 translate-y-6 px-3 pb-3 text-xs leading-snug text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{p.summary}</p></div>
            <div className="px-3 py-3"><p className="font-display text-sm font-bold text-navy-900 transition-colors group-hover:text-brand-700">{p.name}</p><p className="text-[11px] font-semibold text-accent-700">View details</p></div></Link></Reveal>))}</div></div></section>

      {/* SERVICES — all six on one screen */}
      <section id="services" className="relative overflow-hidden bg-navy-950 py-24 text-white" onMouseEnter={() => setHoverSv(true)} onMouseLeave={() => setHoverSv(false)}>
        <SoftBg name="login" tone="bg-navy-950/88" />
        <div className="relative mx-auto max-w-7xl px-5"><Reveal><Eyebrow light>What we do</Eyebrow><Title light>Our services</Title><p className="mt-3 max-w-xl text-sm text-ink-200">Six services that cover a style from the first sketch to the shipping documents. Point at a panel to read it.</p></Reveal>
          <div className="mt-10 hidden h-[32rem] gap-3 lg:flex">{P.services.map((s, i) => { const on = sv === i; return (
            <button type="button" key={s.title} onMouseEnter={() => setSv(i)} onClick={() => setSv(i)} className={`relative overflow-hidden rounded-3xl text-left transition-all duration-700 ease-out ${on ? 'flex-[6]' : 'flex-1'}`} aria-pressed={on}>
              <Photo name={s.photo} w={1000} className="absolute inset-0 h-full w-full">
                <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-700 ${on ? 'from-navy-950/90 via-navy-950/35 to-navy-950/5' : 'from-navy-950/85 via-navy-950/55 to-navy-950/35'}`} />
                <div className={`absolute inset-x-0 top-5 flex justify-center transition-opacity duration-500 ${on ? 'opacity-0' : 'opacity-100'}`}><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-brand-700"><Icon name={s.icon} size={22} /></span></div>
                <span className={`absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-sm font-bold tracking-wide transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 ${on ? 'opacity-0' : 'opacity-100'}`}>{s.title}</span>
                <div className={`absolute inset-x-0 bottom-0 p-8 transition-all duration-700 ${on ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                  <div className="mb-4 flex items-center gap-3"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-400 text-navy-950"><Icon name={s.icon} size={26} /></span><span className="font-display text-sm font-bold tracking-widest text-accent-300">0{i + 1}</span></div>
                  <h3 className="font-display text-2xl font-extrabold">{s.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90">{s.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{s.points.map((x) => <li key={x} className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold"><FiCheck size={12} className="text-accent-300" />{x}</li>)}</ul>
                </div>
              </Photo>
            </button>); })}</div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">{P.services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 80}><div className="overflow-hidden rounded-3xl"><Photo name={s.photo} w={800} className="h-72 w-full"><div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-5"><span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-400 text-navy-950"><Icon name={s.icon} size={21} /></span><h3 className="font-display text-lg font-extrabold">{s.title}</h3><p className="mt-1 text-sm text-white/90">{s.text}</p></div></Photo></div></Reveal>))}</div>
        </div>
      </section>

      {/* ADVANTAGE */}
      <section className="bg-white py-24"><div className="relative mx-auto max-w-7xl px-5"><Reveal><Eyebrow>How we work with buyers</Eyebrow><Title>What makes the difference</Title></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.advantages.map((a, i) => <Reveal key={a.title} delay={i * 100}><div className={`h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${TONE[a.tone]}`}><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white"><Icon name={a.icon} size={24} /></span><h3 className="font-display text-base font-extrabold text-navy-900">{a.title}</h3><p className="mt-1.5 text-sm text-ink-700">{a.text}</p></div></Reveal>)}</div></div></section>

      {/* PROCESS wheel */}
      <section id="process" className="bg-ink-50 py-24"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal from="left"><svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm" role="img" aria-label="Our process wheel">
          {P.steps.map((s, i) => { const a0 = (i / P.steps.length) * 2 * Math.PI - Math.PI / 2; const a1 = ((i + 1) / P.steps.length) * 2 * Math.PI - Math.PI / 2; const R = 140; const r = 62; const p = (R2, a) => `${150 + R2 * Math.cos(a)},${150 + R2 * Math.sin(a)}`; const mid = (a0 + a1) / 2; const on = i === wheel;
            return <g key={s.title} onMouseEnter={() => setWheel(i)} className="cursor-pointer"><path d={`M${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)}Z`} fill={on ? '#e08f17' : ['#0f8a3c', '#0d6f33', '#0c849c', '#1f4179', '#163060', '#0e5a2c'][i]} stroke="#fff" strokeWidth="3" style={{ transition: 'fill .4s, transform .4s', transformOrigin: '150px 150px', transform: on ? 'scale(1.04)' : 'scale(1)' }} /><text x={150 + 101 * Math.cos(mid)} y={150 + 101 * Math.sin(mid) + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans">{i + 1}</text></g>; })}
          <circle cx="150" cy="150" r="52" fill="#fff" stroke="#eceef2" strokeWidth="2" /><foreignObject x="104" y="104" width="92" height="92"><div className="flex h-full w-full flex-col items-center justify-center text-center"><span className="text-brand-700"><Icon name={P.steps[wheel].icon} size={28} /></span><span className="mt-1 px-1 text-[9px] font-extrabold uppercase leading-tight text-navy-900">{P.steps[wheel].title}</span></div></foreignObject></svg></Reveal>
        <Reveal from="right"><Eyebrow>How we work</Eyebrow><Title>From brief to shipment, one connected flow</Title>
          <ol className="mt-6 space-y-2.5">{P.steps.map((s, i) => <li key={s.title} onMouseEnter={() => setWheel(i)} className={`flex cursor-default items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${wheel === i ? 'translate-x-2 border-accent-400 bg-accent-50' : 'border-ink-100 bg-white'}`}><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white ${wheel === i ? 'bg-accent-500' : 'bg-brand-600'}`}>{i + 1}</span><b className="font-display text-sm text-navy-900">{s.title}</b></li>)}</ol>
          <div className="relative mt-5 h-44 overflow-hidden rounded-2xl border border-ink-100">{P.steps.map((s, i) => <div key={s.title} className={`absolute inset-0 transition-opacity duration-700 ${wheel === i ? 'opacity-100' : 'opacity-0'}`}><Photo name={s.photo} w={900} className="h-full w-full"><div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" /><p className="absolute inset-x-0 bottom-0 p-4 text-sm text-white"><b className="mb-0.5 block font-display">Step {i + 1}: {s.title}</b>{s.text}</p></Photo></div>)}</div></Reveal>
      </div></section>

      {/* WHY */}
      <section id="why" className="py-24"><div className="mx-auto max-w-7xl px-5"><Reveal><Eyebrow>Our approach</Eyebrow><Title center>Why choose us</Title></Reveal><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.why.map((w, i) => <Reveal key={w.title} delay={i * 90}><div className="card card-hover h-full p-6 text-center"><span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent-100 text-accent-700"><Icon name={w.icon} size={26} /></span><h3 className="font-display text-base font-bold text-navy-900">{w.title}</h3><p className="mt-2 text-sm text-ink-600">{w.text}</p></div></Reveal>)}</div></div></section>

      {/* BUYERS + MARKETS */}
      <section className="mx-auto max-w-7xl px-5 pb-20"><Reveal><Title center>Buyers we serve</Title></Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">{P.buyers.map((b) => <span key={b} className="rounded-xl border border-ink-100 px-8 py-4 font-display text-lg font-extrabold tracking-wide text-ink-500 transition-colors duration-300 hover:border-brand-500 hover:text-brand-700">{b}</span>)}</div>
        <div className="relative mt-10 overflow-hidden"><div className="flex w-max animate-marquee gap-3">{[...P.markets, ...P.markets, ...P.markets, ...P.markets].map((m, i) => <span key={i} className="pill pill-info px-4 py-2 text-xs"><FiGlobe /> {m}</span>)}</div></div></section>

      {/* COMPLIANCE */}
      <section className="relative overflow-hidden bg-brand-800 py-20 text-white"><SoftBg name="hero" tone="bg-brand-900/85" w={1400} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2"><Reveal><Eyebrow light>Compliance-ready sourcing</Eyebrow><Title light>Quality and compliance, documented</Title></Reveal><Reveal delay={120}><ul className="space-y-3">{P.compliance.map((x) => <li key={x} className="flex items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium backdrop-blur transition-transform duration-300 hover:translate-x-1"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-400 text-navy-950"><FiCheck /></span>{x}</li>)}</ul></Reveal></div></section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-5 py-24"><Reveal><Eyebrow>Questions</Eyebrow><Title center>Before you contact us</Title></Reveal>
        <div className="mt-10 space-y-3">{P.faq.map(([q, a], i) => <Reveal key={q} delay={i * 60}><div className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${faq === i ? 'border-brand-400 bg-brand-50/50' : 'border-ink-100 bg-white'}`}>
          <button type="button" onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={faq === i}><span className="font-display text-sm font-bold text-navy-900 sm:text-base">{q}</span><span className="shrink-0 text-brand-700">{faq === i ? <FiMinus /> : <FiPlus />}</span></button>
          <div className={`grid transition-all duration-300 ${faq === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-ink-600">{a}</p></div></div></div></Reveal>)}</div></section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-navy-950 py-24 text-white">
        <SoftBg name="login" tone="bg-navy-950/85" w={1600} />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal><div className="mx-auto max-w-2xl text-center"><Eyebrow light>Get in touch</Eyebrow><Title light center>{P.cta.title}</Title><p className="mt-4 text-brand-100">{P.cta.text}</p></div></Reveal>
          <Reveal delay={100}><div className="mt-12 grid overflow-hidden rounded-3xl shadow-2xl lg:grid-cols-5">
            <div className="relative overflow-hidden bg-gradient-to-br from-brand-700 to-brand-900 p-8 lg:col-span-2"><KnitPattern id="ct2" opacity={0.06} />
              <div className="relative"><h3 className="font-display text-2xl font-extrabold">Reach us directly</h3><p className="mt-2 text-sm text-brand-100">Write to the team, or use the form and we will pick it up from your email.</p>
                <ul className="mt-7 space-y-5">{contacts.map(([I, t, a, p]) => <li key={t} className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25"><I size={18} /></span><span className="min-w-0 text-sm"><b className="block font-display text-white">{t}</b>{a && <span className="block text-brand-100">{a}</span>}{p && <span className="mt-0.5 block font-semibold text-accent-300">{p}</span>}</span></li>)}
                  {c.email && <li className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25"><FiMail size={18} /></span><span className="min-w-0 text-sm"><b className="block font-display">Email</b><a href={`mailto:${c.email}`} className="break-all text-accent-300 hover:underline">{c.email}</a></span></li>}
                  {contacts.length === 0 && !c.email && <li className="text-sm text-brand-100">The addresses, phone numbers and email of the company will be shown here once they are entered in Settings, Company Settings.</li>}</ul>
                {(waDigits || c.email) && <div className="mt-8 flex flex-wrap gap-2">
                  {waDigits && <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noreferrer" className="btn border-0 bg-[#25D366] text-white hover:brightness-110"><FaWhatsapp /> WhatsApp</a>}
                  {c.email && <a href={`mailto:${c.email}`} className="btn border border-white/40 text-white hover:bg-white hover:text-brand-800"><FiMail /> Email</a>}
                  {waDigits && <a href={`tel:+${waDigits}`} className="btn border border-white/40 text-white hover:bg-white hover:text-brand-800"><FiPhone /> Call</a>}</div>}</div></div>
            <div className="bg-white p-8 text-ink-800 lg:col-span-3">
              <form onSubmit={sendMessage} noValidate className="space-y-4">
                <h3 className="font-display text-xl font-extrabold text-navy-900">Send an inquiry</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className={lbl} htmlFor="m-name">Your name</label><input id="m-name" className={field('name')} value={msg.name} onChange={(e) => setMsg({ ...msg, name: e.target.value })} />{msgErr.name && <p className="mt-1 text-xs text-rose-600">{msgErr.name}</p>}</div>
                  <div><label className={lbl} htmlFor="m-company">Company</label><input id="m-company" className={field('company')} value={msg.company} onChange={(e) => setMsg({ ...msg, company: e.target.value })} />{msgErr.company && <p className="mt-1 text-xs text-rose-600">{msgErr.company}</p>}</div>
                  <div><label className={lbl} htmlFor="m-email">Email</label><input id="m-email" type="email" className={field('email')} value={msg.email} onChange={(e) => setMsg({ ...msg, email: e.target.value })} />{msgErr.email && <p className="mt-1 text-xs text-rose-600">{msgErr.email}</p>}</div>
                  <div><label className={lbl} htmlFor="m-phone">Phone (optional)</label><input id="m-phone" className={field('phone')} value={msg.phone} onChange={(e) => setMsg({ ...msg, phone: e.target.value })} /></div>
                </div>
                <div><label className={lbl} htmlFor="m-product">About</label><select id="m-product" className={field('product')} value={msg.product} onChange={(e) => setMsg({ ...msg, product: e.target.value })}><option>General inquiry</option>{PRODUCTS.map((p) => <option key={p.slug}>{p.name}</option>)}</select></div>
                <div><label className={lbl} htmlFor="m-text">Message</label><textarea id="m-text" rows={5} className={field('text')} placeholder="Style, quantity per colour, target price, delivery month…" value={msg.text} onChange={(e) => setMsg({ ...msg, text: e.target.value })} />{msgErr.text && <p className="mt-1 text-xs text-rose-600">{msgErr.text}</p>}</div>
                <button type="submit" className="btn btn-primary w-full justify-center py-3 text-base"><FiSend /> Send inquiry</button>
                {notice ? <p className="rounded-lg bg-ink-50 px-3 py-2 text-center text-xs text-ink-700">{notice}</p> : <p className="text-center text-[11px] text-ink-500">{recipient ? `This opens your email program with the message filled in, addressed to ${recipient}.` : 'Fill in all the fields marked above and press send.'}</p>}
              </form>
            </div>
          </div></Reveal>
        </div>
      </section>

      <SiteFooter home />
      <ContactFab />
      <BackToTop />
    </div>
  );
}