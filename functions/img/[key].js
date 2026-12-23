export async function onRequestGet({ request, params, env }) {
  const key = String(params.key || '');
  if (!/^[0-9a-f-]{36}$/.test(key)) return new Response('Not found', { status: 404 });
  const preview = /\.pages\.dev$/.test(new URL(request.url).hostname), away = () => preview ? Response.redirect('https://chegaza.com/img/' + key, 302) : new Response('Not found', { status: 404 });
  if (!env.CHEGAZA) return away();
  const { value, metadata } = await env.CHEGAZA.getWithMetadata('img:' + key, { type: 'arrayBuffer' });
  if (!value) return away();
  return new Response(value, { headers: { 'content-type': (metadata && metadata.type) || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
}
