// FILE: src/Pages/modules/DocumentsCenter.jsx   the complete list of forms & printable documents of the system
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiPlus, FiList, FiPrinter } from "react-icons/fi";
import { ENTITIES } from "../../Components/constants/schema";
import { can } from "../../Components/constants/permissions";
import { useAuth } from "../../Components/hooks/useAuth";
import PageHeader from "../../Components/Shared/PageHeader";
import SearchInput from "../../Components/Shared/SearchInput";
import Icon from "../../Components/Shared/Icon";

const GROUPS = [
  ["us", "US Office"],
  ["bd", "BD Office"],
  ["factory", "Factory"],
  ["accounts", "Accounts & Bank"],
  ["hr", "HR & Payroll"],
  ["masters", "Master data"],
  ["admin", "Administration"],
];
export default function DocumentsCenter() {
  const { module } = useParams();
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      ENTITIES.filter(
        (e) =>
          can(user.role, e.key, "view") &&
          (!q ||
            `${e.plural} ${e.label}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [user, q],
  );
  const printable =
    list.filter((e) => e.print?.title).length +
    list.reduce((n, e) => n + (e.printVariants?.length || 0), 0);
  return (
    <div className="page-enter">
      <PageHeader
        icon="FiPrinter"
        title="Forms & Documents"
        subtitle={`${list.length} forms · ${printable} printable documents   every one prints on the Farriz letterhead.`}
        actions={
          <SearchInput
            className="w-64"
            value={q}
            onChange={setQ}
            placeholder="Find a form…"
          />
        }
      />
      <div className="space-y-6">
        {GROUPS.map(([mk, title]) => {
          const items = list.filter((e) => e.module === mk);
          if (!items.length) return null;
          return (
            <section key={mk}>
              <h2 className="mb-2 font-display text-sm font-extrabold uppercase tracking-wide text-accent-700">
                {title}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 stagger">
                {items.map((e) => (
                  <div
                    key={e.key}
                    className="card card-hover flex items-start gap-3 p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon name={e.icon} size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold">
                        {e.plural}
                      </p>
                      <p className="truncate text-[11px] text-ink-500">
                        {e.print?.title || "Form"}
                        {e.printVariants
                          ? ` + ${e.printVariants.map((v) => v.label).join(", ")}`
                          : ""}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Link
                          to={`/app/${module}/${e.slug}`}
                          className="btn btn-outline btn-sm"
                        >
                          <FiList /> Open
                        </Link>
                        {can(user.role, e.key, "create") && (
                          <Link
                            to={`/app/${module}/${e.slug}/new`}
                            className="btn btn-primary btn-sm"
                          >
                            <FiPlus /> New form
                          </Link>
                        )}
                        {can(user.role, e.key, "print") && (
                          <span className="pill pill-info">
                            <FiPrinter /> printable
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
