// FILE: src/Pages/Home/Home.jsx   public home page of Farriz Design Ltd. (information only: no cart, no ordering)
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiMenu,
  FiX,
  FiCheck,
  FiLogIn,
} from "react-icons/fi";
import { PORTFOLIO as P } from "../../Components/constants/portfolio";
import { TECH_PARTNER } from "../../Components/constants/appConfig";
import { useCompany } from "../../Components/hooks/useCompany";
import Photo from "../../Components/Shared/Photo";

const Heading = ({ eyebrow, children, light }) => (
  <div className="mb-8">
    <p
      className={`mb-1 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-accent-300" : "text-accent-600"}`}
    >
      {eyebrow}
    </p>
    <h2
      className={`font-display text-3xl font-extrabold leading-tight ${light ? "text-white" : "text-navy-900"}`}
    >
      {children}
    </h2>
  </div>
);

export default function Home() {
  const c = useCompany();
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [
    ["About", "#about"],
    ["Products", "#products"],
    ["Services", "#services"],
    ["Process", "#process"],
    ["Contact", "#contact"],
  ];
  const contacts = [
    ["US office", c.usOffice, c.usPhone],
    ["Bangladesh office", c.bdOffice, c.phone],
    ["Online", c.website, c.email],
  ].filter(([, a, p]) => a || p);

  return (
    <div className="min-h-screen bg-white text-ink-800">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "border-b border-ink-100 bg-white" : "bg-transparent"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-12 items-center rounded-xl bg-white px-2">
              <img
                src={c.logo || "/brand/farriz-logo.png"}
                alt={c.name}
                className="h-10 w-auto"
              />
            </span>
            <span
              className={`hidden font-display text-lg font-extrabold sm:block ${scrolled ? "text-brand-800" : "text-white"}`}
            >
              {c.name}
            </span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map(([l, h]) => (
              <a
                key={l}
                href={h}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${scrolled ? "text-ink-700 hover:bg-brand-50" : "text-white/90 hover:bg-white/10"}`}
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn btn-accent">
              <FiLogIn /> Sign in
            </Link>
            <button
              className={`btn-icon lg:hidden ${scrolled ? "" : "text-white hover:bg-white/10"}`}
              onClick={() => setNav((n) => !n)}
              aria-label="Menu"
            >
              {nav ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
        {nav && (
          <nav className="border-t border-ink-100 bg-white px-5 py-3 lg:hidden">
            {links.map(([l, h]) => (
              <a
                key={l}
                href={h}
                onClick={() => setNav(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-brand-50"
              >
                {l}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="relative h-[34rem] sm:h-[38rem]">
        <Photo name="hero" w={1800} className="absolute inset-0 h-full w-full">
          <div className="absolute inset-0 bg-navy-950/65" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pt-16 text-white">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent-300">
              {P.hero.eyebrow}
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl">
              {P.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {P.hero.text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-accent px-6 py-3 text-base">
                {P.hero.cta1}
              </a>
              <Link
                to="/login"
                className="btn border border-white/50 px-6 py-3 text-base text-white hover:bg-white hover:text-brand-800"
              >
                <FiLogIn /> {P.hero.cta2}
              </Link>
            </div>
          </div>
        </Photo>
      </section>

      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2"
      >
        <Photo name="about" className="h-80 rounded-2xl sm:h-[26rem]" />
        <div>
          <Heading eyebrow="About us">{P.about.title}</Heading>
          {P.about.paras.map((t) => (
            <p
              key={t}
              className="mb-4 text-[15px] leading-relaxed text-ink-600"
            >
              {t}
            </p>
          ))}
          <ul className="mt-5 space-y-2">
            {P.about.points.map((x) => (
              <li
                key={x}
                className="flex items-start gap-2 text-sm font-medium text-ink-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <FiCheck size={12} />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="products" className="bg-ink-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Heading eyebrow="Products">What we source</Heading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {P.products.map(([key, name]) => (
              <figure
                key={key}
                className="m-0 overflow-hidden rounded-xl border border-ink-100 bg-white"
              >
                <Photo name={key} w={600} className="aspect-square w-full" />
                <figcaption className="px-3 py-2.5 font-display text-sm font-bold text-navy-900">
                  {name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20">
        <Heading eyebrow="Services">What we do for buyers</Heading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {P.services.map((s) => (
            <article
              key={s.title}
              className="overflow-hidden rounded-xl border border-ink-100 bg-white"
            >
              <Photo name={s.photo} w={800} className="h-44 w-full" />
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {s.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="bg-ink-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Heading eyebrow="Process">From brief to shipment</Heading>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {P.steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-4 rounded-xl border border-ink-100 bg-white p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white">
                  {i + 1}
                </span>
                <span>
                  <b className="block font-display text-sm text-navy-900">
                    {s.title}
                  </b>
                  <span className="mt-1 block text-sm text-ink-600">
                    {s.text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <Heading eyebrow="Compliance and quality">
            What we check before goods ship
          </Heading>
          <ul className="space-y-3">
            {P.compliance.map((x) => (
              <li
                key={x}
                className="flex items-center gap-3 rounded-lg border border-ink-100 px-4 py-3 text-sm font-medium"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <FiCheck size={13} />
                </span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <Photo name="compliance" className="h-80 rounded-2xl sm:h-[24rem]" />
      </section>

      <section className="border-y border-ink-100 bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
            Buyers we have worked with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {P.buyers.map((b) => (
              <span
                key={b}
                className="rounded-lg border border-ink-100 px-6 py-3 font-display font-extrabold tracking-wide text-ink-600"
              >
                {b}
              </span>
            ))}
          </div>
          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-[0.2em] text-accent-600">
            Markets
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {P.markets.map((m) => (
              <span key={m} className="pill pill-info px-3 py-1.5 text-xs">
                <FiGlobe /> {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-navy-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold">
              {P.cta.title}
            </h2>
            <p className="mt-4 text-white/80">{P.cta.text}</p>
            {c.email && (
              <a
                href={`mailto:${c.email}`}
                className="btn btn-accent mt-6 px-7 py-3 text-base"
              >
                <FiMail /> {c.email}
              </a>
            )}
          </div>
          {contacts.length > 0 && (
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {contacts.map(([t, a, p]) => (
                <div
                  key={t}
                  className="rounded-xl border border-navy-700 bg-navy-900 p-5"
                >
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-400 text-navy-950">
                    <FiMapPin size={18} />
                  </span>
                  <h3 className="font-display font-bold">{t}</h3>
                  {a && <p className="mt-1 text-sm text-ink-300">{a}</p>}
                  {p && (
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-accent-300">
                      <FiPhone size={14} /> {p}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-navy-800 bg-navy-950 py-8 text-ink-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 items-center rounded-xl bg-white px-2">
              <img
                src={c.logo || "/brand/farriz-logo.png"}
                alt=""
                className="h-9 w-auto"
              />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                {c.name}
              </p>
              <p className="text-xs">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest">
              {TECH_PARTNER.line}
            </span>
            <span className="flex h-11 items-center gap-2 rounded-xl bg-white px-3">
              <img src={TECH_PARTNER.logo} alt="" className="h-8 w-auto" />
              <b className="font-display text-sm text-navy-800">
                {TECH_PARTNER.name}
              </b>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
