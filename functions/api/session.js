import { json, isAuthed, passwordOk, sessionCookie, clearCookie, sameOrigin } from '../../lib/auth.js';

// GET: האם מחוברת. POST: כניסה. DELETE: יציאה
export async function onRequestGet({ request, env }) {
  return json({ authed: await isAuthed(request, env), configured: !!env.ADMIN_PASSWORD && !!env.CHEGAZA });
}
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  let body = {}; try { body = await request.json(); } catch (e) {}
  if (!await passwordOk(env, body.password)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ ok: false }, 401);
  }
  return json({ ok: true }, 200, { 'set-cookie': await sessionCookie(env) });
}
export async function onRequestDelete() {
  return json({ ok: true }, 200, { 'set-cookie': clearCookie() });
}
