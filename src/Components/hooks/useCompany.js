// FILE: src/Components/hooks/useCompany.js — live company profile used by the letterhead & sidebar
import { useEffect, useState } from 'react';
import { dataStore } from '../services/dataStore';
import { bus } from '../services/bus';
import { COMPANY_SEED } from '../constants/appConfig';

export function useCompany() {
  const [company, setCompany] = useState(COMPANY_SEED);
  useEffect(() => {
    let alive = true;
    const load = async () => { await dataStore.load('company', 'company.json'); const rec = dataStore.getById('company', 'company'); if (alive) setCompany({ ...COMPANY_SEED, ...(rec || {}) }); };
    load(); const off = bus.on('data', (d) => { if (!d || d.key === 'company') load(); });
    return () => { alive = false; off(); };
  }, []);
  return company;
}
