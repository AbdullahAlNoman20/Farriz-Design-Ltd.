// FILE: src/Components/layout/Topbar.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiSearch,
  FiVolume2,
  FiVolumeX,
  FiLogOut,
  FiChevronDown,
  FiGrid,
  FiSidebar,
} from "react-icons/fi";
import { MODULES, MODULE_LIST } from "../constants/modules";
import { ROLE_LABELS } from "../constants/roles";
import { useAuth } from "../hooks/useAuth";
import { useCollections } from "../hooks/useCollection";
import { getPrefs, setPrefs } from "../utils/notificationPrefs";
import { initials } from "../utils/format";
import NotificationBell from "../Shared/NotificationBell";
import Icon from "../Shared/Icon";

function GlobalSearch() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const box = useRef();
  const { data } = useCollections([
    "orders",
    "styles",
    "buyers",
    "shipments",
    "samples",
  ]);
  useEffect(() => {
    const h = (e) =>
      box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    const pick = (k, slug, fields, text) =>
      (data[k] || [])
        .filter((r) =>
          fields.some((f) =>
            String(r[f] || "")
              .toLowerCase()
              .includes(s),
          ),
        )
        .slice(0, 4)
        .map((r) => ({ id: r.id, slug, kind: k, text: text(r) }));
    return [
      ...pick(
        "orders",
        "orders",
        ["orderNo", "poNo", "styleNo", "orderTitle"],
        (r) => `${r.orderNo} · ${r.styleNo || ""} · PO ${r.poNo || " "}`,
      ),
      ...pick(
        "styles",
        "styles",
        ["styleNo", "description"],
        (r) => `${r.styleNo}   ${r.description || ""}`,
      ),
      ...pick("buyers", "buyers", ["name", "code", "brand"], (r) => r.name),
      ...pick(
        "shipments",
        "shipments",
        ["shipNo", "invoiceNo", "blNo"],
        (r) => `${r.shipNo} · ${r.invoiceNo || ""}`,
      ),
      ...pick(
        "samples",
        "samples",
        ["sampleNo", "styleNo", "awbNo"],
        (r) => `${r.sampleNo} · ${r.stage || ""}`,
      ),
    ];
  }, [q, data]);
  return (
    <div ref={box} className="relative hidden w-full max-w-sm md:block">
      <FiSearch
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-300"
        size={16}
      />
      <input
        className="input rounded-xl bg-ink-50 pl-9"
        placeholder="Search order, PO, style, buyer, shipment…"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
      />
      {open && q.trim().length >= 2 && (
        <ul className="absolute left-0 right-0 z-50 mt-1 max-h-80 animate-scale-in overflow-y-auto rounded-xl border border-ink-100 bg-white p-1">
          {results.length === 0 && (
            <li className="px-3 py-4 text-center text-sm text-ink-400">
              No matches
            </li>
          )}
          {results.map((r) => (
            <li key={r.kind + r.id}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-brand-50"
                onClick={() => {
                  setOpen(false);
                  setQ("");
                  navigate(`/go/${r.slug}/${r.id}`);
                }}
              >
                <span className="truncate">{r.text}</span>
                <span className="pill pill-neutral">{r.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Topbar({ moduleSlug, onMenu, onCollapse, pageTitle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const mod = MODULES[moduleSlug];
  const [sound, setSound] = useState(getPrefs().sound);
  const [menu, setMenu] = useState(false);
  const [mods, setMods] = useState(false);
  const box = useRef();
  useEffect(() => {
    const h = (e) =>
      box.current &&
      !box.current.contains(e.target) &&
      (setMenu(false), setMods(false));
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <header className="no-print sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-100 bg-white/95 px-4 backdrop-blur-sm">
      <button
        className="btn-icon lg:hidden"
        onClick={onMenu}
        aria-label="Open menu"
      >
        <FiMenu size={20} />
      </button>
      <button
        className="btn-icon hidden lg:inline-flex"
        onClick={onCollapse}
        aria-label="Collapse sidebar"
      >
        <FiSidebar size={18} />
      </button>
      <div className="hidden min-w-0 sm:block">
        <p className="text-[10px] font-bold uppercase tracking-widest text-accent-600">
          {mod.label}
        </p>
        <p className="truncate font-display text-sm font-extrabold text-ink-900">
          {pageTitle}
        </p>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 justify-center">
        <GlobalSearch />
      </div>
      <div ref={box} className="flex items-center gap-1">
        {user?.role === "admin" && (
          <div className="relative">
            <button
              className="btn btn-outline btn-sm"
              onClick={() => {
                setMods((m) => !m);
                setMenu(false);
              }}
            >
              <FiGrid /> <span className="hidden sm:inline">Modules</span>
            </button>
            {mods && (
              <div className="absolute right-0 z-50 mt-2 w-64 animate-scale-in rounded-2xl border border-ink-100 bg-white p-1.5">
                {MODULE_LIST.map((m) => (
                  <Link
                    key={m.slug}
                    to={`/app/${m.slug}/dashboard`}
                    onClick={() => setMods(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-brand-50 ${m.slug === moduleSlug ? "bg-brand-50 font-bold text-brand-700" : ""}`}
                  >
                    <Icon name={m.icon} />
                    <span>
                      <b className="block leading-tight">{m.label}</b>
                      <span className="text-[11px] text-ink-400">{m.sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
        <button
          className="btn-icon h-10 w-10"
          title={sound ? "Sound on" : "Sound off"}
          onClick={() => {
            const v = !sound;
            setSound(v);
            setPrefs({ sound: v });
          }}
        >
          {sound ? <FiVolume2 size={19} /> : <FiVolumeX size={19} />}
        </button>
        <NotificationBell allPath={`/app/${moduleSlug}/notifications`} />
        <div className="relative">
          <button
            className="flex items-center gap-2 rounded-xl py-1 pl-1 pr-2 transition-colors hover:bg-ink-50"
            onClick={() => {
              setMenu((m) => !m);
              setMods(false);
            }}
          >
            {user?.photo ? (
              <img
                src={user.photo}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ background: user?.avatarColor || "#0f8a3c" }}
              >
                {initials(user?.name)}
              </span>
            )}
            <span className="hidden text-left leading-tight md:block">
              <b className="block text-sm">{user?.name}</b>
              <span className="text-[11px] text-ink-400">
                {ROLE_LABELS[user?.role]}
              </span>
            </span>
            <FiChevronDown className="hidden text-ink-400 md:block" />
          </button>
          {menu && (
            <div className="absolute right-0 z-50 mt-2 w-56 animate-scale-in rounded-2xl border border-ink-100 bg-white p-1.5">
              <div className="px-3 py-2">
                <p className="truncate text-sm font-bold">{user?.name}</p>
                <p className="truncate text-xs text-ink-400">{user?.email}</p>
              </div>
              <button
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-600 transition-colors hover:bg-rose-50"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <FiLogOut /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
