// FILE: src/Components/hooks/useCollection.js   live list of an entity (re-renders when anything saves to it)
import { useCallback, useEffect, useMemo, useState } from "react";
import { repo } from "../services/repo";
import { bus } from "../services/bus";

export function useCollection(key) {
  const [records, setRecords] = useState(() => (key ? repo.peek(key) : []));
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    if (!key) return;
    const r = await repo.list(key);
    setRecords(r);
    setLoading(false);
  }, [key]);
  useEffect(() => {
    setLoading(true);
    load();
    return bus.on("data", (d) => {
      if (!d || d.key === key) load();
    });
  }, [key, load]);
  const byId = useMemo(
    () => Object.fromEntries(records.map((r) => [r.id, r])),
    [records],
  );
  return { records, byId, loading, reload: load };
}

// load several collections at once → { orders: [...], buyers: [...] }
export function useCollections(keys) {
  const sig = keys.join("|");
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    const out = {};
    for (const k of keys) out[k] = await repo.list(k);
    setData(out);
    setLoading(false);
  }, [sig]); // eslint-disable-line
  useEffect(() => {
    load();
    return bus.on("data", (d) => {
      if (!d || keys.includes(d.key)) load();
    });
  }, [sig, load]); // eslint-disable-line
  return { data, loading, reload: load };
}
