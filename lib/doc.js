// קריאת תוכן המגזין, משותף ל־API ולעמודים
import './site.js';

const LIVE = 'https://chegaza.com';
export const isLive = request => /^(www\.)?chegaza\.com$/.test(new URL(request.url).hostname);

// מה שמותר לקוראים לקבל: בלי טיוטות, בלי כתבות ריקות, ומכתבה מתוזמנת רק כותרת ותאריך
export function publicView(doc) {
  const now = Date.now(), front = ChRender.frontList({ articles: doc.articles || [] }).map(a => a.id);
  const articles = (doc.articles || []).flatMap(a => {
    if (a.status === 'draft' || ChRender.OFF.has(a.id)) return [];
    if (new Date(a.date).getTime() > now) return [{ id: a.id, title: a.title, date: a.date, status: 'published', category: a.category, art: {} }];
    return ChRender.hasText(a) ? [a] : front.includes(a.id) ? [{ ...a, body: '' }] : []; // כתבות עמוד הבית נשארות גם בלי טקסט
  });
  const { originals, ...open } = doc; // גרסאות המקור נשארות רק בממשק העריכה
  return { ...open, articles };
}

export async function readDoc(request, env) {
  const raw = env.CHEGAZA && await env.CHEGAZA.get('content');
  if (raw) return JSON.parse(raw);
  // בתצוגה המקדימה אין תוכן שמור: מציגים את מה שכבר פורסם באתר החי, לקריאה בלבד
  const { hostname } = new URL(request.url);
  if (/\.pages\.dev$/.test(hostname)) {
    try { const r = await fetch(LIVE + '/api/content'); if (r.ok) { const d = await r.json(); if (Array.isArray(d.articles)) return d; } } catch (e) {}
  }
  return null;
}
