import axios from 'axios';

// In dev, Vite's proxy (vite.config.js) forwards /api to the local backend.
// In production (e.g. Netlify), there is no such proxy, so the deployed
// backend's URL must be provided via VITE_API_URL at build time.
const baseURL = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({ baseURL });

export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || fallback;
}
