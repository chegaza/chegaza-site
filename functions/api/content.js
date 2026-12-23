// תוכן המגזין: קריאה לכולם (רק מה שפורסם), כתיבה רק אחרי כניסה
import { json, isAuthed, sameOrigin } from '../../lib/auth.js';
import { publicView, readDoc } from '../../lib/doc.js';

const KEY = 'content';

export async function onRequestGet({ request, env }) {
  const doc = await readDoc(request, env);
  if (!doc) return json({ empty: true });
  return json(await isAuthed(request, env) ? doc : publicView(doc));
}

export async function onRequestPut({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const text = await request.text();
  if (text.length > 5_000_000) return json({ error: 'too_large' }, 413);
  let doc; try { doc = JSON.parse(text); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (!Array.isArray(doc.articles) || !Array.isArray(doc.messages)) return json({ error: 'bad_shape' }, 400);
  doc.savedAt = new Date().toISOString(); doc.demo = false;
  await env.CHEGAZA.put(KEY, JSON.stringify(doc));
  // גיבוי לפי יום, כדי ששום גרסה לא תלך לאיבוד
  await env.CHEGAZA.put('backup:' + doc.savedAt.slice(0, 10), JSON.stringify(doc), { expirationTtl: 60 * 60 * 24 * 90 });
  return json({ ok: true, savedAt: doc.savedAt });
}
