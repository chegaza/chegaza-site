// העלאת תמונה (רק אחרי כניסה). נשמרת באחסון החינמי ומוגשת מ-/img/<מזהה>
import { json, isAuthed, sameOrigin } from '../../lib/auth.js';

const TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!await isAuthed(request, env)) return json({ error: 'auth' }, 401);
  const type = (request.headers.get('content-type') || '').split(';')[0];
  if (!TYPES.includes(type)) return json({ error: 'type' }, 415);
  const buf = await request.arrayBuffer();
  if (buf.byteLength > 5 * 1024 * 1024) return json({ error: 'too_large' }, 413);
  const key = crypto.randomUUID();
  await env.CHEGAZA.put('img:' + key, buf, { metadata: { type } });
  return json({ url: '/img/' + key });
}
