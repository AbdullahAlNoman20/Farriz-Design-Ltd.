// FILE: src/Pages/Home/SiteChrome.jsx — parts shared by the public pages: header, footer, floating contact button, helpers
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiMenu, FiMessageCircle, FiPhone, FiPhoneCall, FiX, FiLogIn, FiGlobe } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { TECH_PARTNER } from '../../Components/constants/appConfig';
import { PRODUCTS } from '../../Components/constants/products';
import { useCompany } from '../../Components/hooks/useCompany';
import { SoftBg } from '../../Components/Shared/Photo';

export function useReveal() {
  const ref = useRef(null); const [on, setOn] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return undefined; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 }); io.observe(el); return () => io.disconnect(); }, []);
  return [ref, on];
}
export function Reveal({ children, delay = 0, className = '', from = 'up' }) {
  const [ref, on] = useReveal();
  const t = { up: 'translate-y-8', left: '-translate-x-8', right: 'translate-x-8', zoom: 'scale-95' }[from];
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ease-out ${on ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : `${t} opacity-0`} ${className}`}>{children}</div>;
}
export const Eyebrow = ({ children, light }) => <p className={`mb-2 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-accent-300' : 'text-accent-600'}`}>{children}</p>;
export const Title = ({ children, light, center }) => <h2 className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-900'} ${center ? 'text-center' : ''}`}>{children}</h2>;
export function KnitPattern({ id = 'knit', stroke = '#ffffff', opacity = 0.07 }) {
  return (<svg className="absolute inset-0 h-full w-full" aria-hidden="true"><defs><pattern id={id} width="22" height="26" patternUnits="userSpaceOnUse"><path d="M3 2 L11 14 L19 2" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M3 15 L11 27 L19 15" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} /></svg>);
}

export const NAV_LINKS = [['About', 'about'], ['Products', 'products'], ['Services', 'services'], ['How we work', 'process'], ['Why us', 'why'], ['FAQ', 'faq'], ['Contact', 'contact']];

export function SiteHeader({ home = false, active = '' }) {
  const c = useCompany(); const [nav, setNav] = useState(false); const [scrolled, setScrolled] = useState(false); const [progress, setProgress] = useState(0);
  useEffect(() => {
    const f = () => { const y = window.scrollY; setScrolled(y > 24); const h = document.documentElement.scrollHeight - window.innerHeight; setProgress(h > 0 ? (y / h) * 100 : 0); };
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f);
  }, []);
  const dark = !home || scrolled; const base = home ? '' : '/';
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-1"><div className="h-full bg-accent-400 transition-[width] duration-100" style={{ width: `${progress}%` }} /></div>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark ? 'border-b border-ink-100 bg-white shadow-sm' : 'bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href={`${base}#top`} className="flex items-center gap-3"><span className="flex h-12 items-center rounded-xl bg-white px-2"><img src={c.logo || '/brand/farriz-logo.png'} alt={c.name} className="h-10 w-auto" /></span><span className={`hidden font-display text-lg font-extrabold sm:block ${dark ? 'text-brand-800' : 'text-white'}`}>{c.name}</span></a>
          <nav className="hidden items-center gap-1 lg:flex">{NAV_LINKS.map(([l, id]) => <a key={l} href={`${base}#${id}`} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 ${active === id ? (dark ? 'bg-brand-50 text-brand-700' : 'bg-white/20 text-white') : dark ? 'text-ink-700 hover:bg-brand-50 hover:text-brand-700' : 'text-white/90 hover:bg-white/10'}`}>{l}</a>)}</nav>
          <div className="flex items-center gap-2"><Link to="/login" className="btn btn-accent"><FiLogIn /> Sign in</Link><button className={`btn-icon lg:hidden ${dark ? '' : 'text-white hover:bg-white/10'}`} onClick={() => setNav((n) => !n)} aria-label="Menu">{nav ? <FiX size={22} /> : <FiMenu size={22} />}</button></div>
        </div>
        {nav && <nav className="animate-fade-in border-t border-ink-100 bg-white px-5 py-3 lg:hidden">{NAV_LINKS.map(([l, id]) => <a key={l} href={`${base}#${id}`} onClick={() => setNav(false)} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-brand-50">{l}</a>)}</nav>}
      </header>
    </>
  );
}

// small contact button fixed on the right edge of every public page: hover (or tap) shows WhatsApp, email and call
export function ContactFab() {
  const c = useCompany(); const [open, setOpen] = useState(false);
  const phone = c.phone || c.usPhone || ''; const digits = phone.replace(/\D/g, '');
  const items = [
    digits && { href: `https://wa.me/${digits}`, label: 'WhatsApp', icon: FaWhatsapp, tone: 'bg-[#25D366]', ext: true },
    c.email && { href: `mailto:${c.email}`, label: 'Email', icon: FiMail, tone: 'bg-brand-600' },
    digits && { href: `tel:+${digits}`, label: 'Call', icon: FiPhoneCall, tone: 'bg-navy-700' }
  ].filter(Boolean);
  if (!items.length) return null;
  return (
    <div className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 flex-col items-end gap-2" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {items.map((it, i) => (
        <a key={it.label} href={it.href} target={it.ext ? '_blank' : undefined} rel={it.ext ? 'noreferrer' : undefined} aria-label={it.label} tabIndex={open ? 0 : -1}
          style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
          className={`flex items-center gap-2 rounded-l-full py-1.5 pl-4 pr-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 ${it.tone} ${open ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'}`}>
          {it.label}<span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"><it.icon size={17} /></span></a>))}
      <button type="button" aria-label="Contact options" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex h-11 w-11 items-center justify-center rounded-l-full bg-accent-500 text-white shadow-xl transition-colors hover:bg-accent-600">{open ? <FiX size={20} /> : <FiMessageCircle size={20} />}</button>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 400); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return <a href="#top" aria-label="Back to top" className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-navy-800 text-[11px] font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-navy-700 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>Top</a>;
}

export function SiteFooter({ home = false }) {
  const c = useCompany(); const base = home ? '' : '/';
  const col = 'mb-4 font-display text-sm font-extrabold uppercase tracking-wider text-white';
  const link = 'block py-1 text-sm text-ink-300 transition-colors hover:text-accent-300';
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ink-300">
      <SoftBg name="hero" tone="bg-navy-950/90" />
      <div className="relative border-b border-navy-800 bg-gradient-to-r from-brand-800 to-brand-700">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-9">
          <div><h3 className="font-display text-2xl font-extrabold text-white">Have a style in mind?</h3><p className="mt-1 text-sm text-brand-100">Send us the tech pack or a reference. We reply with a costing and a sampling plan.</p></div>
          <a href={`${base}#contact`} className="btn btn-accent px-7 py-3 text-base">Contact us</a>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="inline-flex h-14 items-center rounded-xl bg-white px-3"><img src={c.logo || '/brand/farriz-logo.png'} alt={c.name} className="h-11 w-auto" /></span>
          <p className="mt-4 font-display text-lg font-extrabold text-white">{c.name}</p>
          {c.tagline && <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-300">{c.tagline}</p>}
          <p className="mt-3 max-w-sm text-sm leading-relaxed">A buying house for sweaters and other knitwear, with an office in the United States for buyers and an office in Bangladesh for technical work and factory follow-up.</p>
        </div>
        <div className="lg:col-span-2"><h4 className={col}>Company</h4>{NAV_LINKS.map(([l, id]) => <a key={id} href={`${base}#${id}`} className={link}>{l}</a>)}<Link to="/login" className={link}>Staff sign in</Link></div>
        <div className="lg:col-span-3"><h4 className={col}>Products</h4>{PRODUCTS.slice(0, 8).map((p) => <Link key={p.slug} to={`/products/${p.slug}`} className={link}>{p.name}</Link>)}<a href={`${base}#products`} className="mt-1 block py-1 text-sm font-semibold text-accent-300 hover:underline">All {PRODUCTS.length} products</a></div>
        <div className="lg:col-span-3"><h4 className={col}>Contact</h4>
          <ul className="space-y-3 text-sm">
            {c.usOffice && <li className="flex gap-2.5"><FiMapPin className="mt-0.5 shrink-0 text-accent-300" /><span><b className="block text-white">US office</b>{c.usOffice}</span></li>}
            {c.bdOffice && <li className="flex gap-2.5"><FiMapPin className="mt-0.5 shrink-0 text-accent-300" /><span><b className="block text-white">Bangladesh office</b>{c.bdOffice}</span></li>}
            {(c.phone || c.usPhone) && <li className="flex gap-2.5"><FiPhone className="mt-0.5 shrink-0 text-accent-300" /><span>{[c.phone, c.usPhone].filter(Boolean).join(' · ')}</span></li>}
            {c.email && <li className="flex gap-2.5"><FiMail className="mt-0.5 shrink-0 text-accent-300" /><a href={`mailto:${c.email}`} className="hover:text-accent-300">{c.email}</a></li>}
            {c.website && <li className="flex gap-2.5"><FiGlobe className="mt-0.5 shrink-0 text-accent-300" /><span>{c.website}</span></li>}
            {!c.usOffice && !c.bdOffice && !c.phone && !c.email && <li>Contact details will appear here once they are entered in the company settings.</li>}
          </ul></div>
      </div>
      <div className="relative border-t border-navy-800"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs">
        <p>© {new Date().getFullYear()} {c.name}. All rights reserved.</p>
        <div className="flex items-center gap-3"><span className="text-[10px] uppercase tracking-widest">{TECH_PARTNER.line}</span><span className="flex h-10 items-center gap-2 rounded-xl bg-white px-3"><img src={TECH_PARTNER.logo} alt="" className="h-7 w-auto" /><b className="font-display text-sm text-navy-800">{TECH_PARTNER.name}</b></span></div>
      </div></div>
    </footer>
  );
}