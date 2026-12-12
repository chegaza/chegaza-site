// עדויות מגולשים: שליחה פתוחה לכולם, קריאה ומחיקה רק אחרי כניסה. שום עדות לא מתפרסמת מעצמה.
import { json, isAuthed, sameOrigin } from '../../lib/auth.js';

const FIELDS = { name: 200, orig: 200, how: 6000, words: 3000, lang: 200, purpose: 1500, materials: 1500, when: 1500,
  community: 300, country: 200, learned: 500, practices: 40, witness: 200, publishAs: 40, contact: 300, email: 200, secret: 3000 };
const MAX_PER_DAY = 5;
const REC_KEYS = ['orig', 'purpose', 'community', 'originTestimony', 'originHistoric', 'period', 'materials', 'when', 'learned', 'practices'];

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  const text = await request.text();
  if (text.length > 40_000) return json({ error: 'too_large' }, 413);
  let body; try { body = JSON.parse(text); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (body.website) return json({ ok: true }); // מלכודת לבוטים
  const t = {};
  for (const [k, max] of Object.entries(FIELDS)) t[k] = String(body[k] ?? '').trim().slice(0, max);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.email)) return json({ error: 'email' }, 400);
  t.updates = body.updates === true;
  const forRecord = /^[a-z0-9_]{2,40}$/.test(body.forRecord || '') ? body.forRecord : '';
  const fill = {};
  if (forRecord && body.fill && typeof body.fill === 'object') for (const k of REC_KEYS) { const v = String(body.fill[k] ?? '').trim().slice(0, 1500); if (v) fill[k] = v; }
  if (forRecord) { if (!Object.keys(fill).length && !t.how) return json({ error: 'missing' }, 400); }
  else if (!t.name || !t.how) return json({ error: 'missing' }, 400);
  if (body.consent !== true) return json({ error: 'consent' }, 400);
  if (!['full', 'first', 'anon'].includes(t.publishAs)) t.publishAs = 'anon';
  const ip = request.headers.get('cf-connecting-ip') || 'x', day = new Date().toISOString().slice(0, 10);
  const rk = 'rl:' + await sha(ip + day), n = +(await env.CHEGAZA.get(rk) || 0);
  if (n >= MAX_PER_DAY) return json({ error: 'rate' }, 429);
  await env.CHEGAZA.put(rk, String(n + 1), { expirationTtl: 60 * 60 * 26 });
  const id = Date.now().toString(36) + '-' + crypto.randomUUID().slice(0, 8);
  await env.CHEGAZA.put('sub:' + id, JSON.stringify({ id, receivedAt: new Date().toISOString(), consent: true, ...t, ...(forRecord ? { forRecord, fill } : {}) }));
  return json({ ok: true });
}

export async function onRequestGet({ request, env }) {
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const list = await env.CHEGAZA.list({ prefix: 'sub:' });
  const items = (await Promise.all(list.keys.map(k => env.CHEGAZA.get(k.name)))).filter(Boolean).map(s => JSON.parse(s));
  items.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  return json({ items });
}

export async function onRequestDelete({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[a-z0-9-]{6,40}$/.test(id)) return json({ error: 'bad_id' }, 400);
  await env.CHEGAZA.delete('sub:' + id);
  return json({ ok: true });
}
