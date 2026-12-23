// הרשמה לניוזלטר: פתוחה לכולם, קריאה ומחיקה רק אחרי כניסה
import { json, isAuthed, sameOrigin } from '../../lib/auth.js';

const MAX_PER_DAY = 10;

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  const text = await request.text(); if (text.length > 2000) return json({ error: 'too_large' }, 413);
  let body; try { body = JSON.parse(text); } catch (e) {}
  if (!body || typeof body !== 'object') return json({ error: 'bad_json' }, 400);
  if (body.website) return json({ ok: true }); // מלכודת לבוטים
  const email = String(body.email ?? '').trim().toLowerCase().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: 'email' }, 400);
  const rk = 'rln:' + await sha((request.headers.get('cf-connecting-ip') || 'x') + new Date().toISOString().slice(0, 10)), n = +(await env.CHEGAZA.get(rk) || 0);
  if (n >= MAX_PER_DAY) return json({ error: 'rate' }, 429);
  await env.CHEGAZA.put(rk, String(n + 1), { expirationTtl: 60 * 60 * 26 });
  const id = await sha(email); // מזהה לפי המייל, כדי שהרשמה כפולה לא תיצור שתי רשומות
  if (!await env.CHEGAZA.get('nl:' + id)) await env.CHEGAZA.put('nl:' + id, JSON.stringify({ id, email, receivedAt: new Date().toISOString() }));
  return json({ ok: true });
}

export async function onRequestGet({ request, env }) {
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const list = await env.CHEGAZA.list({ prefix: 'nl:' });
  const items = (await Promise.all(list.keys.map(k => env.CHEGAZA.get(k.name)))).filter(Boolean).map(s => JSON.parse(s));
  items.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  return json({ items });
}

export async function onRequestDelete({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[a-z0-9-]{6,40}$/.test(id)) return json({ error: 'bad_id' }, 400);
  await env.CHEGAZA.delete('nl:' + id);
  return json({ ok: true });
}
