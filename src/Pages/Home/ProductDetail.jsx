// FILE: src/Pages/Home/ProductDetail.jsx — /products/:slug  one product with all its details
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiCheck, FiChevronRight, FiSend } from 'react-icons/fi';
import { PRODUCTS, PRODUCT_COMMON as C, productBySlug } from '../../Components/constants/products';
import Icon from '../../Components/Shared/Icon';
import Photo from '../../Components/Shared/Photo';
import { BackToTop, ContactFab, Eyebrow, KnitPattern, Reveal, SiteFooter, SiteHeader } from './SiteChrome';

const Chips = ({ items, tone = 'bg-brand-50 text-brand-800 border-brand-100' }) => <div className="flex flex-wrap gap-2">{items.map((x) => <span key={x} className={`rounded-full border px-3 py-1 text-xs font-semibold ${tone}`}>{x}</span>)}</div>;
const Block = ({ icon, title, children }) => (<div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm"><h3 className="mb-3 flex items-center gap-2 font-display text-sm font-extrabold text-navy-900"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name={icon} size={16} /></span>{title}</h3>{children}</div>);
const List = ({ items }) => <ul className="space-y-1.5">{items.map((x) => <li key={x} className="flex items-start gap-2 text-sm text-ink-700"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><FiCheck size={10} /></span>{x}</li>)}</ul>;

export default function ProductDetail() {
  const { slug } = useParams(); const p = productBySlug(slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!p) return (<div className="min-h-screen bg-white"><SiteHeader /><div className="mx-auto max-w-xl px-5 pb-24 pt-40 text-center"><h1 className="font-display text-3xl font-extrabold text-navy-900">Product not found</h1><p className="mt-3 text-ink-600">This product is not in our list.</p><Link to="/#products" className="btn btn-primary mt-6"><FiArrowLeft /> All products</Link></div><SiteFooter /></div>);
  const idx = PRODUCTS.findIndex((x) => x.slug === p.slug); const others = [1, 2, 3, 4].map((k) => PRODUCTS[(idx + k) % PRODUCTS.length]);
  const quote = `/?product=${encodeURIComponent(p.name)}#contact`;
  const spec = [['Typical yarns', p.yarns], ['Constructions', p.constructions], ['Gauge', [p.gauge]], ['Styles and details', p.styles], ['Fit and length', p.fit], ['Finishing', p.finishing]];

  return (
    <div className="min-h-screen bg-white text-ink-800">
      <SiteHeader />

      <section className="relative overflow-hidden bg-brand-900 pt-16 text-white">
        <Photo name={p.photo} w={1800} blur="left" className="!absolute inset-0 h-full w-full"><div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/10" /></Photo>
        <KnitPattern id="pd" opacity={0.05} />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16">
          <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/80" aria-label="Breadcrumb"><Link to="/" className="hover:text-white">Home</Link><FiChevronRight size={12} /><Link to="/#products" className="hover:text-white">Products</Link><FiChevronRight size={12} /><span className="font-semibold text-white">{p.name}</span></nav>
          <div className="max-w-2xl animate-fade-up">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-400 text-navy-950"><Icon name={p.icon} size={26} /></span>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">{p.name}</h1>
            <p className="mt-4 text-lg text-white/90">{p.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link to={quote} className="btn btn-accent px-6 py-3 text-base"><FiSend /> Request a quotation</Link><Link to="/#products" className="btn border border-white/40 px-6 py-3 text-base text-white hover:bg-white hover:text-brand-800"><FiArrowLeft /> All products</Link></div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Reveal><div><Eyebrow>Overview</Eyebrow><p className="text-[15px] leading-relaxed text-ink-700">{p.overview}</p></div></Reveal>
          <Reveal delay={60}><div className="overflow-hidden rounded-2xl border border-ink-100 shadow-sm">
            <div className="border-b border-ink-100 bg-brand-50 px-5 py-3 font-display text-sm font-extrabold text-brand-800">Specification guide</div>
            <dl className="divide-y divide-ink-100">{spec.map(([k, v]) => <div key={k} className="grid gap-2 px-5 py-4 sm:grid-cols-4"><dt className="text-xs font-bold uppercase tracking-wide text-ink-500">{k}</dt><dd className="sm:col-span-3"><Chips items={v} /></dd></div>)}</dl>
            <p className="border-t border-ink-100 bg-ink-50 px-5 py-3 text-xs text-ink-500">These are typical ranges for this kind of garment. The exact specification of your style is written in the tech pack and the quotation.</p></div></Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal><Block icon="FiCheckCircle" title="Checks we run on this product"><List items={p.checks} /></Block></Reveal>
            <Reveal delay={60}><Block icon="FiTag" title="Trims and labels"><List items={C.trims} /></Block></Reveal>
            <Reveal><Block icon="FiPackage" title="Packing"><List items={C.packing} /></Block></Reveal>
            <Reveal delay={60}><Block icon="FiInbox" title="What to send us"><List items={C.needed} /></Block></Reveal>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Photo name={p.photo} w={800} className="aspect-square w-full rounded-2xl shadow-lg" />
          <div className="rounded-2xl bg-navy-950 p-6 text-white"><h3 className="font-display text-lg font-extrabold">Interested in {p.name.toLowerCase()}?</h3><p className="mt-2 text-sm text-ink-300">{C.note}</p><Link to={quote} className="btn btn-accent mt-5 w-full justify-center py-3">Request a quotation <FiArrowRight /></Link></div>
        </aside>
      </section>

      <section className="bg-ink-50 py-16"><div className="mx-auto max-w-7xl px-5"><Reveal><Eyebrow>How an order runs</Eyebrow><h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">From the first costing to the shipment</h2></Reveal>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">{C.flow.map(([t, d], i) => <Reveal key={t} delay={i * 70}><li className="relative h-full rounded-2xl border border-ink-100 bg-white p-5"><span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white">{i + 1}</span><b className="font-display text-sm text-navy-900">{t}</b><p className="mt-1 text-xs leading-relaxed text-ink-600">{d}</p></li></Reveal>)}</ol></div></section>

      <section className="mx-auto max-w-7xl px-5 py-16"><Reveal><Eyebrow>More from us</Eyebrow><h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">Other products</h2></Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{others.map((o) => <Link key={o.slug} to={`/products/${o.slug}`} className="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500 hover:shadow-xl"><div className="aspect-square overflow-hidden"><div className="h-full w-full transition-transform duration-700 group-hover:scale-110"><Photo name={o.photo} w={500} className="h-full w-full" /></div></div><div className="flex items-center justify-between px-3 py-3"><span className="font-display text-sm font-bold text-navy-900 group-hover:text-brand-700">{o.name}</span><FiArrowRight className="text-brand-600 transition-transform group-hover:translate-x-1" /></div></Link>)}</div></section>

      <SiteFooter />
      <ContactFab />
      <BackToTop />
    </div>
  );
}