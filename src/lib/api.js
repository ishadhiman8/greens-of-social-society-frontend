const CONFIGURED_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

const IS_LOCAL_HOST =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const API_BASE_URL = IS_LOCAL_HOST ? '' : CONFIGURED_BASE_URL;

export function getApiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

export function getMediaUrl(src) {
  if (!src) return '';
  if (src.startsWith('/upload/') || src.startsWith('/uploads/')) {
    return `${API_BASE_URL}${src}`;
  }
  return src;
}

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(getApiUrl(path), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, payload };
}
