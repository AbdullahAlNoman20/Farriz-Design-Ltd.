// FILE: src/Components/Shared/ChangeLog.jsx   "was → now" history of one record
import { useEffect, useState } from "react";
import { dataStore } from "../services/dataStore";
import { readLogs } from "../services/activityLog";
import { fmtDateTime } from "../utils/format";
import { bus } from "../services/bus";
import EmptyState from "./EmptyState";

export default function ChangeLog({ entityKey, recordId }) {
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    const load = async () => {
      await dataStore.load("activityLogs", "activityLogs.json");
      setLogs(
        readLogs().filter(
          (l) => l.entity === entityKey && l.recordId === recordId,
        ),
      );
    };
    load();
    return bus.on("data", load);
  }, [entityKey, recordId]);
  if (!logs.length)
    return (
      <EmptyState
        icon="FiClock"
        title="No history yet"
        text="Every creation, correction and synchronisation of this record is listed here."
      />
    );
  return (
    <ol className="relative ml-3 space-y-4 border-l-2 border-ink-100 py-2 pl-5">
      {logs.map((l) => (
        <li key={l.id} className="relative animate-fade-up">
          <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand-600" />
          <p className="text-sm text-ink-800">
            <b>{l.userName}</b> {l.action} this record{" "}
            <span className="text-xs text-ink-400">· {fmtDateTime(l.at)}</span>
          </p>
          {l.note && <p className="text-xs text-ink-500">{l.note}</p>}
          {l.changes?.length > 0 && (
            <table className="mt-2 w-full max-w-2xl border-collapse text-xs">
              <thead>
                <tr>
                  <th className="th">Field</th>
                  <th className="th">Was</th>
                  <th className="th">Now</th>
                </tr>
              </thead>
              <tbody>
                {l.changes.map((c, i) => (
                  <tr key={i}>
                    <td className="td font-semibold">{c.label}</td>
                    <td className="td text-rose-700 line-through decoration-rose-300">
                      {c.from}
                    </td>
                    <td className="td font-semibold text-brand-700">{c.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </li>
      ))}
    </ol>
  );
}
