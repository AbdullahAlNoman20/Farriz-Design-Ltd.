// FILE: src/Components/hooks/useCompany.js   live company profile used by the letterhead & sidebar
import { useEffect, useState } from "react";
import { dataStore } from "../services/dataStore";
import { bus } from "../services/bus";
import { COMPANY_SEED } from "../constants/appConfig";

// placeholder text from the seed ("[Street, City…]", 0000 numbers, your-domain.com) is treated as empty, so it is never printed or shown
const PLACEHOLDER = /\[|0000|your-domain|update in Company Settings/i;
const clean = (c) =>
  Object.fromEntries(
    Object.entries(c).map(([k, v]) => [
      k,
      typeof v === "string" && PLACEHOLDER.test(v) ? "" : v,
    ]),
  );

export function useCompany() {
  const [company, setCompany] = useState(clean(COMPANY_SEED));
  useEffect(() => {
    let alive = true;
    const load = async () => {
      await dataStore.load("company", "company.json");
      const rec = dataStore.getById("company", "company");
      if (alive) setCompany(clean({ ...COMPANY_SEED, ...(rec || {}) }));
    };
    load();
    const off = bus.on("data", (d) => {
      if (!d || d.key === "company") load();
    });
    return () => {
      alive = false;
      off();
    };
  }, []);
  return company;
}
