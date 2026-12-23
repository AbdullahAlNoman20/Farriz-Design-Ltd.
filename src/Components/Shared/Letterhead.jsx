// FILE: src/Components/Shared/Letterhead.jsx   company letterhead printed on EVERY document / report / list
import { FiPhone, FiMail, FiGlobe } from "react-icons/fi";
import { useCompany } from "../hooks/useCompany";
import { TECH_PARTNER } from "../constants/appConfig";

export default function Letterhead({ compact = false }) {
  const c = useCompany();
  return (
    <header className="mb-3">
      <div className="flex items-center gap-4 pb-3">
        <img
          src={c.logo || "/brand/farriz-logo.png"}
          alt={c.name}
          className={compact ? "h-12 w-auto" : "h-16 w-auto"}
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl font-extrabold leading-tight text-brand-800">
            {c.name}
          </h2>
          {c.tagline && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-700">
              {c.tagline}
            </p>
          )}
          {!compact && (c.usOffice || c.bdOffice) && (
            <div className="mt-1 space-y-0.5 text-[10.5px] leading-snug text-ink-600">
              {c.usOffice && <p>{c.usOffice}</p>}
              {c.bdOffice && <p>{c.bdOffice}</p>}
            </div>
          )}
        </div>
        <div className="space-y-0.5 text-right text-[10.5px] text-ink-600">
          {c.phone && (
            <p className="flex items-center justify-end gap-1.5">
              <FiPhone size={11} /> {c.phone}
            </p>
          )}
          {c.usPhone && (
            <p className="flex items-center justify-end gap-1.5">
              <FiPhone size={11} /> {c.usPhone} (US)
            </p>
          )}
          {c.email && (
            <p className="flex items-center justify-end gap-1.5">
              <FiMail size={11} /> {c.email}
            </p>
          )}
          {c.website && (
            <p className="flex items-center justify-end gap-1.5">
              <FiGlobe size={11} /> {c.website}
            </p>
          )}
        </div>
      </div>
      <div className="h-1 bg-brand-600" />
      <div className="mt-0.5 h-0.5 bg-accent-500" />
    </header>
  );
}

export function LetterFooter() {
  const c = useCompany();
  return (
    <footer className="mt-6 flex items-center justify-between gap-3 border-t border-ink-200 pt-2 text-[10px] text-ink-500">
      <span>{c.letterheadNote}</span>
      <span className="flex items-center gap-1.5">
        {TECH_PARTNER.line}:{" "}
        <img src={TECH_PARTNER.logo} alt="" className="h-4 w-auto" />{" "}
        <b className="text-navy-700">{TECH_PARTNER.name}</b>
      </span>
    </footer>
  );
}
