// תמונות המילון: האתר מביא אותן פעם אחת מוויקימדיה ושומר עותק במטמון, כדי שלא ייחסמו כשנטענות הרבה יחד.
// מביאים רק תמונות שרשומות ב־glossary.js.
import '../../public/glossary.js';

export async function onRequestGet({ params, request, waitUntil }) {
  const g = globalThis.ChGlossary.find(x => x.id === params.id), src = g && g.img && g.img.u;
  if (!src || src[0] === '/') return new Response('not found', { status: 404 });
  const cache = caches.default, key = new Request(new URL(request.url).origin + '/gimg/' + g.id + (g.img.v ? '?v=' + g.img.v : ''));
  const hit = await cache.match(key); if (hit) return hit;
  for (let i = 0; i < 3; i++) {
    const r = await fetch(src, { headers: { 'user-agent': 'ChegazaMagazine/1.0 (https://chegaza.com; info@chegaza.com)' }, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 2592000, '400-599': 0 } } });
    const type = r.headers.get('content-type') || '';
    if (r.ok && type.startsWith('image/')) {
      const out = new Response(r.body, { headers: { 'content-type': type, 'cache-control': 'public, max-age=2592000' } });
      waitUntil(cache.put(key, out.clone())); return out;
    }
    await new Promise(f => setTimeout(f, 400 * (i + 1)));
  }
  return new Response(null, { status: 302, headers: { location: src, 'cache-control': 'no-store' } });
}
