// מעביר את תמונת הירח של NASA מאותו מקור, כדי שאפשר יהיה לצייר אותה בתמונת הסטורי
export async function onRequestGet({ request }) {
  const u = new URL(request.url).searchParams.get('u') || '';
  let t; try { t = new URL(u); } catch (e) { return new Response('bad url', { status: 400 }); }
  if (t.protocol !== 'https:' || !['svs.gsfc.nasa.gov', 'assets.science.nasa.gov'].includes(t.hostname) || !/\.(jpg|jpeg|png)$/i.test(t.pathname)) return new Response('not allowed', { status: 403 });
  const r = await fetch(t.toString(), { cf: { cacheTtl: 86400, cacheEverything: true } });
  if (!r.ok) return new Response('upstream ' + r.status, { status: 502 });
  return new Response(r.body, { headers: { 'content-type': r.headers.get('content-type') || 'image/jpeg', 'cache-control': 'public, max-age=86400' } });
}
