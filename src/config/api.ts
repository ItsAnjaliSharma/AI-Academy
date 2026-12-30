/// <reference types="vite/client" />
const BASE = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/$/, '') || '';

export function apiUrl(path: string): string {
  return `${BASE}${path}`;
}
