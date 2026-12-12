export async function onRequestGet({ params, env }) {
  const key = String(params.key || '');
  if (!/^[0-9a-f-]{36}$/.test(key)) return new Response('Not found', { status: 404 });
  const { value, metadata } = await env.CHEGAZA.getWithMetadata('img:' + key, { type: 'arrayBuffer' });
  if (!value) return new Response('Not found', { status: 404 });
  return new Response(value, { headers: { 'content-type': (metadata && metadata.type) || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
}
