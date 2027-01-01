export const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const jump = id => document.getElementById(id)?.scrollIntoView();

// Server se baat
export async function api(path, body) {
  const res = await fetch('/api/' + path, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).catch(() => { throw new Error('Server se rabta nahi hua'); });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Server se rabta nahi hua');
  return data;
}
