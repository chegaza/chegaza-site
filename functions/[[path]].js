// מגיש את עמודי המגזין כשהתוכן, הכותרת, התיאור ותמונת השיתוף כבר בתוכם.
// אם משהו נכשל כאן, הקורא מקבל את העמוד הרגיל והדפדפן בונה אותו בעצמו.
import '../lib/site.js';
import { readDoc, publicView, isLive } from '../lib/doc.js';
import { isAuthed } from '../lib/auth.js';
import { linkTerms, relatedRituals, findGloss, termPage, topicTerms, moonPage, moonYear, moonYears, moonIcs, okYear, feed } from '../lib/seo.js';

const SITE = 'https://chegaza.com', NAME = 'צ׳גזה';
const HOME_T = 'צ׳גזה · Chegaza – מגזין מיסטיקה, כישוף ומגיה';
const HOME_D = 'צ׳גזה (Chegaza) – מגזין עצמאי על מאגיה, כישוף, פולקלור, אנתרופולוגיה ותרבות, מסודר לפי מחזור הירח.';
const R = globalThis.ChRender, C = globalThis.ChContent, A = globalThis.ChArtPage, esc = R.esc;
const abs = u => /^https?:/.test(u) ? u : SITE + u;
const cut = (s, n = 158) => { s = String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…'; };
const ogOf = (key, fallback) => globalThis.ChOg[key] ? `/og/${globalThis.ChOg[key]}` : fallback || '/og/default.jpg';
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(u) })) });
const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: NAME, alternateName: ['Chegaza', 'צ\'גזה'], url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/apple-touch-icon.png' }, sameAs: ['https://www.instagram.com/chegazamagazine/'] };
const itemList = (list, url) => ({ '@type': 'CollectionPage', url: abs(url), inLanguage: 'he', isPartOf: { '@id': SITE + '/#site' }, mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: abs(R.link(a)) })) } });

function itemPage(a, draft, D) {
  const url = R.link(a), rec = R.isRec(a), r = a.record || {};
  const img = a.share || ogOf(a.id, a.art && a.art.img);
  let desc = cut(a.seo || a.deck || a.sub || (!rec && !R.hasText(a) ? `בקרוב בצ׳גזה: ${a.title}.` : '') || (rec ? [r.purpose, r.community].filter(Boolean).join('. ') : ''));
  if (rec && desc.length < 70) desc = cut([desc, [r.community || r.region, 'עם המקור ואופן הביצוע'].filter(Boolean).join(', ') + '.'].join(' '));
  const parent = rec ? ['מאגר הטקסים', '/rituals'] : [a.category, R.U.topic(a.category)];
  return { url, desc, img, type: 'article', title: a.title + (rec ? ' · מאגר הטקסים' : '') + ' · ' + NAME, share: a.title, noindex: draft, body: linkTerms(R.articleHtml(a, draft, D)) + (rec ? relatedRituals(a, D) : ''), date: a.date,
    ld: [{ '@type': 'Article', headline: a.title, description: desc, image: abs(img), datePublished: a.date, inLanguage: 'he', mainEntityOfPage: abs(url), author: ORG, publisher: ORG,
      articleSection: rec ? 'מאגר הטקסים' : a.category, ...(a.tags || rec ? { keywords: a.tags || [...C.terms(r.problems), ...C.terms(r.ingredients)].join(', ') } : {}) },
      crumbs([[NAME, '/'], parent, [a.title, url]])] };
}

function build(route, D, authed) {
  const works = A.published();
  switch (route.k) {
    case 'home': { const H = R.homeHtml(D); return { url: '/', title: HOME_T, share: HOME_T, desc: HOME_D, front: H.front, pages: H.pages, ld: [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: NAME, alternateName: ['Chegaza', 'צ\'גזה'], inLanguage: 'he', description: HOME_D, publisher: ORG }, ORG] }; }
    case 'item': { const a = R.findItem(D, route.id); if (!a || !(R.shown(a) || R.soon(D, a) || (authed && a.body))) return null; return itemPage(a, !R.shown(a), D); }
    case 'work': { const w = A.pages().find(x => x.slug === route.slug); if (!w) return null; const url = R.U.work(w.slug), t = `${w.titleHe}, ${w.artist}`, img = ogOf('work-' + w.slug, w.img.web);
      return { url, cls: 'ap artp', title: `${t} · אמנות · ${NAME}`, share: w.headline, desc: cut(w.seo), img, type: 'article', body: A.workHtml(w, works, R.published(D)),
        ld: [{ '@type': 'Article', headline: w.headline, description: cut(w.seo), image: [{ '@type': 'ImageObject', contentUrl: w.img.full || w.img.web, url: w.img.full || w.img.web, name: `${w.titleHe}, ${w.artist}`, creditText: w.collection, creator: { '@type': 'Person', name: w.artistOrig || w.artist }, ...(w.licenseUrl ? { license: w.licenseUrl } : {}), ...(w.fileUrl ? { acquireLicensePage: w.fileUrl } : {}) }, abs(img)], inLanguage: 'he', mainEntityOfPage: abs(url), author: ORG, publisher: ORG,
          about: { '@type': 'VisualArtwork', name: w.titleHe, alternateName: w.titleOrig, creator: { '@type': 'Person', name: w.artist, alternateName: w.artistOrig }, dateCreated: w.year, artMedium: w.technique, image: w.img.web } },
          crumbs([[NAME, '/'], ['מוזיאון', '/art'], [w.titleHe, url]])] }; }
    case 'art': return { url: '/art', cls: 'ap artp', title: `מוזיאון המגיה והמיסטיקה: מכשפות וכישוף באמנות · ${NAME}`, share: 'מוזיאון המגיה והמיסטיקה · ' + NAME, desc: cut(A.DECK), img: ogOf('art'), body: A.indexHtml(works), ld: [crumbs([[NAME, '/'], ['מוזיאון', '/art']])] };
    case 'articles': { const list = R.published(D).filter(a => !R.isRec(a)); return { url: '/articles', title: `כתבות על כישוף, מכשפות ואמונות · ${NAME}`, share: 'כתבות · ' + NAME, desc: 'תחקירים, מסות וקריאה באמנות: ההיסטוריה של המכשפות, אמונות תפלות וטקסים מהעולם.', img: ogOf('articles'), body: R.articlesHtml(D), ld: [itemList(list, '/articles'), crumbs([[NAME, '/'], ['כתבות', '/articles']])] }; }
    case 'rituals': { const list = R.rituals(D); return { url: '/rituals', title: `מאגר הכשפים והטקסים · ${NAME}`, share: 'מאגר הכשפים והטקסים', desc: cut(R.RIT_DECK.replace(/<a.*$/, '')), img: ogOf('rituals'), body: R.ritualsHtml(D), ld: [itemList(list, '/rituals'), crumbs([[NAME, '/'], ['מאגר הטקסים', '/rituals']])] }; }
    case 'goals': return { url: '/rituals/goals', title: `טקסים לפי מטרה · מאגר הטקסים · ${NAME}`, share: 'טקסים לפי מטרה', desc: 'טקסים וכשפים מתועדים לפי המטרה שלהם: אהבה, הגנה מעין הרע, ניבוי, ריפוי ועוד, עם המקור לכל אחד.', img: ogOf('rituals'), body: R.goalsHtml(D), ld: [crumbs([[NAME, '/'], ['מאגר הטקסים', '/rituals'], ['לפי מטרה', '/rituals/goals']])] };
    case 'ingredients': return { url: '/rituals/ingredients', title: `צמחים, חומרים וחפצים בטקסים · ${NAME}`, share: 'טקסים לפי מרכיב', desc: 'אינדקס הצמחים, החומרים והחפצים שמופיעים בטקסים שבמאגר צ׳גזה, עם כל הטקסים שבהם כל מרכיב מופיע.', img: ogOf('rituals'), body: R.ingredientsHtml(D), ld: [crumbs([[NAME, '/'], ['מאגר הטקסים', '/rituals'], ['לפי מרכיב', '/rituals/ingredients']])] };
    case 'goal': case 'ingredient': {
      const e = R.findTerm(C.ritualIndex(R.rituals(D), route.k === 'goal' ? 'problems' : 'ingredients'), route.term); if (!e) return null;
      const [t, list] = e, url = R.U[route.k](t), title = R.termTitle(route.k, t);
      // עמוד עם טקס אחד בלבד נשאר נגיש לקוראים, אבל לא נשלח לגוגל עד שיצטרפו אליו עוד טקסים
      return { url, title: `${title} · ${NAME}`, share: title, desc: cut(R.termDeck(route.k, t, list)), img: ogOf(route.k + '-' + R.termSlug(t), ogOf('rituals')), noindex: list.length < 2, body: R.termHtml(D, route.k, t, list), ld: [itemList(list, url), crumbs([[NAME, '/'], ['מאגר הטקסים', '/rituals'], [t, url]])] }; }
    case 'topic': { const c = R.findTopic(route.term); if (!c) return null; const list = R.topicList(D, c), url = R.U.topic(c); return { url, title: `${c} · ${NAME}`, share: `${c} · ${NAME}`, desc: `${c}: כתבות ורשומות מצ׳גזה, מגזין מיסטיקה, כישוף ומגיה.`, img: ogOf('topic-' + url.split('/').pop()), noindex: !list.length, body: R.topicHtml(D, c) + topicTerms(c), cls: 'ap tp', ld: [itemList(list, url), crumbs([[NAME, '/'], [c, url]])] }; }
    case 'glossary': { const L = R.glossary(), u = SITE + '/glossary'; return { url: '/glossary', title: `מילון מונחים: כישוף, מיסטיקה ומגיה · ${NAME}`, share: 'מילון מונחים · ' + NAME, desc: `מה זה קובן, יול, מולד ירח או גרימואר? ${L.length} מונחים מעולם הכישוף והמיסטיקה, עם הסבר, רקע ומקור לכל אחד.`, img: ogOf('glossary'), body: R.glossaryHtml(),
      ld: [{ '@type': 'DefinedTermSet', '@id': u, name: 'מילון המונחים של צ׳גזה', url: u, inLanguage: 'he', hasDefinedTerm: L.map(g => ({ '@type': 'DefinedTerm', name: g.t, ...(g.o ? { alternateName: g.o } : {}), description: g.d, url: SITE + R.U.gloss(g) })) }, crumbs([[NAME, '/'], ['מילון מונחים', '/glossary']])] }; }
    case 'term': { const g = findGloss(route.id); if (!g) return null; const p = termPage(g, D), u = abs(p.url);
      return { url: p.url, cls: 'ap tp', title: p.title, share: `${p.q}?`, desc: cut(p.desc), img: ogOf('glossary'), type: 'article', body: p.body,
        ld: [{ '@type': 'DefinedTerm', '@id': u + '#term', name: R.bare(g.t), ...(g.o ? { alternateName: g.o } : {}), description: g.d, url: u, inDefinedTermSet: SITE + '/glossary' },
          { '@type': 'Article', headline: `${p.q}?`, description: cut(p.desc), image: abs(p.img || ogOf('glossary')), inLanguage: 'he', mainEntityOfPage: u, about: { '@id': u + '#term' }, author: ORG, publisher: ORG, citation: [...g.b, ...g.s.map(x => x[0])] },
          crumbs([[NAME, '/'], ['מילון מונחים', '/glossary'], [R.bare(g.t), p.url]])] }; }
    case 'moon': return { ...moonPage(D), cls: 'ap tp', ld: [crumbs([[NAME, '/'], ['לוח הירח', '/moon']])] };
    case 'moonyear': return okYear(route.year) ? { ...moonYear(route.year, D), cls: 'ap tp', ld: [crumbs([[NAME, '/'], ['לוח הירח', '/moon'], [String(route.year), '/moon/' + route.year]])] } : null;
    case 'share': return { url: '/share', title: `יש טקס במשפחה? · ${NAME}`, share: 'יש טקס במשפחה?', desc: 'צ׳גזה מתעדת טקסים ומנהגים מתרבויות שונות, כדי שהידע הזה לא ייעלם. כאן אפשר לספר לנו על טקס מהבית.', noindex: !!route.forId, client: true };
    case 'workshops': { const service = o => ({ '@type': 'Service', name: o.name, serviceType: o.name, provider: ORG, areaServed: 'IL', url: SITE + '/workshops/' + o.id, description: o.desc, image: o.img.u });
      if (!route.id) { const d = 'סדנת כישוף לערב נשים ולקבוצות, טקס כלה אלטרנטיבי כאטרקציה למסיבת רווקות, וטקס אישי בביקור פרטי. אפשר להזמין כבר עכשיו.'; return { url: '/workshops', title: `סדנאות כישוף וטקסים להזמנה · ${NAME}`, share: 'להזמין מכשפה', desc: d, img: ogOf('workshops'), body: R.workshopsHtml(), ld: [...R.offers().map(service), crumbs([[NAME, '/'], ['סדנאות וטקסים', '/workshops']])] }; }
      const o = R.findOffer(route.id); if (!o) return null; const url = '/workshops/' + o.id;
      return { url, title: `${o.title} · ${NAME}`, share: o.title, desc: o.desc, img: ogOf(o.og), body: R.workshopsHtml(o.id),
        ld: [service(o), { '@type': 'FAQPage', mainEntity: o.faq.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x } })) }, crumbs([[NAME, '/'], ['סדנאות וטקסים', '/workshops'], [o.name, url]])] }; }
    case 'privacy': return { url: '/privacy', title: `מדיניות פרטיות · ${NAME}`, share: 'מדיניות פרטיות', desc: 'מה צ׳גזה שומרת, מה מתפרסם, ואיך אפשר לבקש שינוי או מחיקה.', client: true };
  }
  return null;
}

function head(p) {
  const img = abs(p.img || ogOf('default')), own = /\/og\/|\/img\//.test(img) && img.startsWith(SITE);
  const m = (k, v, a = 'property') => v ? `<meta ${a}="${k}" content="${esc(v)}">` : '';
  return [`<title>${esc(p.title)}</title>`, m('description', p.desc, 'name'), p.noindex ? m('robots', 'noindex, follow', 'name') : m('robots', 'max-image-preview:large', 'name'),
    p.noindex ? '' : `<link rel="canonical" href="${esc(abs(p.url))}">`,
    m('og:site_name', 'צ׳גזה · Chegaza'), m('og:locale', 'he_IL'), m('og:type', p.type || 'website'), m('og:title', p.share || p.title), m('og:description', p.desc), m('og:url', abs(p.url)), m('og:image', p.origin && own ? img.replace(SITE, p.origin) : img),
    own ? m('og:image:width', '1200') + m('og:image:height', '630') : '', p.date ? m('article:published_time', p.date) : '', m('twitter:card', 'summary_large_image', 'name'),
    p.ld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': p.ld }).replace(/</g, '\\u003c')}</script>` : '', '<script>window.CHEGZA_SSR = 1;</script>'].filter(Boolean).join('\n');
}

function fillShell(shell, p, D) {
  // קובץ המילון כבד, ונחוץ בדפדפן רק בעמוד המילון
  if (p.url !== '/glossary') shell = shell.replace(/<script src="\/glossary(-bowl)?\.js[^>]*><\/script>\n?/g, '');
  const put = (s, k, v) => s.replace(k, () => v);
  // מדור בלי כתבות לא מופיע בתפריט. הוא חוזר לבד כשמתפרסמת בו הכתבה הראשונה
  for (const c of C.CATEGORIES) if (!R.topicList(D, c).length) shell = shell.replace(new RegExp(`<a href="${R.U.topic(c)}">[^<]*</a>`), '');
  let s = shell.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, () => head(p));
  if (p.front !== undefined) return put(put(s, '<!--FRONT-->', p.front), '<!--PAGES-->', p.pages);
  s = s.replace('<div class="moonrow"', '<div class="moonrow" hidden').replace('<section class="front"', '<section class="front" hidden').replace('<div id="pages"', '<div id="pages" hidden').replace('<section class="daily"', '<section class="daily" hidden');
  s = s.replace(/<div class="mast"><h1>([\s\S]*?)<\/h1>/, (m, x) => `<div class="mast"><div class="logo">${x}</div>`); // כותרת ראשית אחת בכל עמוד
  return p.client ? s : put(s, '<!--PAGE-->', `<article id="apage" class="${p.cls || 'ap'}">${p.body}</article>`);
}

function sitemap(D) {
  const urls = [['/'], ['/articles'], ['/rituals'], ['/rituals/goals'], ['/rituals/ingredients'], ['/art'], ['/share'], ['/workshops'], ...R.offers().map(o => ['/workshops/' + o.id, '', o.img.u]), ['/glossary'], ['/moon'], ...moonYears().map(y => ['/moon/' + y])];
  const all = R.published(D), rits = R.rituals(D);
  for (const a of all) urls.push([R.link(a), a.date, a.art && a.art.img]);
  for (const w of A.pages()) urls.push([R.U.work(w.slug), '', w.img.web]);
  for (const g of R.glossary()) urls.push([R.U.gloss(g), '', g.img && R.gUrl(g)]);
  for (const c of C.CATEGORIES) if (all.some(a => a.category === c)) urls.push([R.U.topic(c)]);
  for (const [k, f] of [['goal', 'problems'], ['ingredient', 'ingredients']]) for (const [t, l] of C.ritualIndex(rits, f)) if (l.length > 1) urls.push([R.U[k](t)]);
  const day = d => { const x = new Date(d); return d && !isNaN(x) ? `<lastmod>${x.toISOString().slice(0, 10)}</lastmod>` : ''; };
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(([u, d, i]) => `<url><loc>${esc(SITE + u)}</loc>${day(d)}${i ? `<image:image><image:loc>${esc(abs(i))}</image:loc></image:image>` : ''}</url>`).join('\n')}\n</urlset>\n`;
}

export async function onRequest(ctx) {
  const { request, env, next } = ctx, url = new URL(request.url);
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  if (url.hostname === 'www.chegaza.com') return new Response(null, { status: 301, headers: { location: SITE + url.pathname + url.search } });
  const ics = url.pathname.match(/^\/moon\/(20\d\d)\.ics$/); if (ics && okYear(+ics[1])) return new Response(moonIcs(+ics[1]), { headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `attachment; filename="chegaza-moon-${ics[1]}.ics"`, 'cache-control': 'public, max-age=86400' } });
  const rss = url.pathname === '/feed.xml', map = rss || url.pathname === '/sitemap.xml', route = map ? { k: 'map' } : R.route(url.pathname, url.search);
  if (route.k === 'none') return next();
  try {
    const authed = await isAuthed(request, env);
    const raw = await readDoc(request, env); if (!raw) throw new Error('no content');
    const D = R.merge(authed ? raw : publicView(raw));
    if (rss) return new Response(feed(D, SITE), { headers: { 'content-type': 'application/rss+xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    if (map) return new Response(sitemap(D), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    // מדורים כלליים בלי כתבות: אל המוזיאון ואל המאגר, שבהם התוכן נמצא
    if (route.k === 'topic') { const c = R.findTopic(route.term), to = { 'אמנות ותרבות': '/art', 'טקסים ומחזוריות': '/rituals' }[c]; if (to && !R.topicList(D, c).length) return new Response(null, { status: 302, headers: { location: to } }); }
    let p = build(route, D, authed);
    // כתובת ישנה או כתובת שהשתנתה: מעבר קבוע לכתובת החדשה
    if (p && !(route.k === 'home')) {
      const now = decodeURI(url.pathname), want = decodeURI(p.url);
      if (route.old || now !== want) {
        const q = new URLSearchParams(url.search); ['a', 'art', 'rituals', 'c', 'share', 'privacy'].forEach(k => q.delete(k));
        if (route.k === 'goal' || route.k === 'ingredient') { q.delete('problem'); q.delete('ingredient'); }
        const s = q.toString(); return new Response(null, { status: p.noindex && route.k === 'item' ? 302 : 301, headers: { location: encodeURI(want) + (s ? '?' + s : '') } });
      }
    }
    const status = p ? 200 : 404;
    if (!p) p = { url: url.pathname, title: `העמוד לא נמצא · ${NAME}`, desc: '', noindex: true, body: R.MISSING };
    p.origin = isLive(request) ? SITE : url.origin;
    const shell = await (await env.ASSETS.fetch(new URL('/', url))).text();
    const h = { 'content-type': 'text/html; charset=utf-8', 'cache-control': authed ? 'private, no-store' : 'public, max-age=0, must-revalidate' };
    if (!isLive(request)) h['x-robots-tag'] = 'noindex';
    return new Response(fillShell(shell, p, D), { status, headers: h });
  } catch (e) {
    console.error('page', e && e.stack || e);
    return env.ASSETS.fetch(new URL('/', url));
  }
}
