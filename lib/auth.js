// כניסה לממשק העריכה: סיסמה אחת (ADMIN_PASSWORD) שמוגדרת בלוח הבקרה של Cloudflare
const enc = new TextEncoder();
const COOKIE = 'chegaza_session';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 יום

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers } });
}
export async function passwordOk(env, given) {
  if (!env.ADMIN_PASSWORD || typeof given !== 'string') return false;
  const norm = v => String(v).normalize('NFC').trim();
  return safeEqual(await hmac('pw', norm(given)), await hmac('pw', norm(env.ADMIN_PASSWORD)));
}
export async function sessionCookie(env) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const sig = await hmac(env.ADMIN_PASSWORD, 'session:' + exp);
  return `${COOKIE}=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${MAX_AGE}`;
}
export function clearCookie() { return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`; }
export async function isAuthed(request, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const m = (request.headers.get('cookie') || '').match(new RegExp(COOKIE + '=(\\d+)\\.([0-9a-f]{64})'));
  if (!m || +m[1] < Date.now() / 1000) return false;
  return safeEqual(m[2], await hmac(env.ADMIN_PASSWORD, 'session:' + m[1]));
}
export function sameOrigin(request) {
  const o = request.headers.get('origin'); if (!o) return true;
  return o === new URL(request.url).origin;
}
