// FILE: src/Components/services/api.js
// ONE axios instance. `/data/*.json` seeds (local mode) and the REST backend (remote mode) both go through here.
import axios from 'axios';
import { APP } from '../constants/appConfig';

export const seedApi = axios.create({ baseURL: import.meta.env.VITE_DATA_BASE_URL || '/data', timeout: 10000, headers: { Accept: 'application/json' } });
seedApi.interceptors.response.use((r) => (r.data === undefined || r.data === null ? Promise.reject(new Error('Empty response from data source.')) : r));

export const remoteApi = axios.create({ baseURL: APP.apiBaseUrl, timeout: 15000, headers: { Accept: 'application/json', 'Content-Type': 'application/json' } });
// Attach the JWT / session token here when the backend is ready:
remoteApi.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('farriz_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default seedApi;
