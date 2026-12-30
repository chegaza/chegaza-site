/* צ׳גזה – כל מה שבונה את העמודים. הקובץ רץ גם בדפדפן וגם בשרת (functions/[[path]].js),
   כדי שגוגל, וואטסאפ והקוראים יקבלו בדיוק את אותו עמוד. לא להשתמש כאן ב־document. */
globalThis.ChRender = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- כתובות ---------- */
  // כתובת באנגלית לכתבות שכבר באוויר. בכתבה חדשה ממלאים "כתובת הכתבה" בממשק העריכה, והשדה הזה גובר.
  const SLUGS = {
    p1_1797086739515: 'history-of-the-word-witchcraft',
    p2_1797086739515: 'who-called-my-belief-superstition',
    p3_1797086739515: 'rituals-around-the-world',
    p4_1797086739515: 'the-unnamed-healer',
    p5_1797086739515: 'witchcraft-and-psychology',
    p6_1797086739515: 'ethics-of-witchcraft',
    a37_1: 'why-chegaza',
    r001: 'water-after-departure'
  };
  const cleanSlug = s => String(s || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const slugOf = a => cleanSlug(a.slug) || SLUGS[a.id] || (/^rd_/.test(a.id) ? cleanSlug(a.id.slice(3)) : a.id);
  const termSlug = t => String(t).trim().replace(/[\s/,]+/g, '-').replace(/-+/g, '-');
  const enc = encodeURIComponent;
  const isRec = a => a.type === 'רשומת ארכיון';
  const TOPIC_SLUGS = { 'כישוף ומאגיה': 'witchcraft', 'פולקלור ומסורות': 'folklore', 'נפש ותודעה': 'mind', 'נשים והיסטוריה': 'women-and-history', 'אמנות ותרבות': 'art-and-culture', 'סמלים וקמעות': 'symbols-and-amulets', 'טקסים ומחזוריות': 'rituals-and-cycles', 'טורים אישיים': 'columns' };
  const U = {
    item: a => (isRec(a) ? '/ritual/' : '/article/') + enc(slugOf(a)),
    work: slug => '/artwork/' + enc(slug),
    goal: t => '/rituals/goal/' + enc(termSlug(t)),
    ingredient: t => '/rituals/ingredient/' + enc(termSlug(ChContent.canon(t))),
    topic: c => '/topic/' + (TOPIC_SLUGS[c] || enc(termSlug(c))),
    gloss: g => '/glossary/' + g.id,
    fill: a => '/share?for=' + enc(a.id)
  };
  // מהכתובת לסוג העמוד. מכיר גם את הכתובות הישנות (/?a=…), כדי ששום קישור שכבר שותף לא יישבר.
  function route(pathname, search) {
    const q = new URLSearchParams(search || ''); let p; try { p = decodeURIComponent(pathname); } catch (e) { p = pathname; }
    p = p.replace(/\/+$/, '') || '/';
    if (p === '/' || p === '/index.html') {
      if (q.get('a')) return { k: 'item', id: q.get('a'), old: true };
      if (q.has('share')) return { k: 'share', forId: q.get('for'), old: true };
      if (q.has('privacy')) return { k: 'privacy', old: true };
      if (q.has('art')) return q.get('art') ? { k: 'work', slug: q.get('art'), old: true } : { k: 'art', old: true };
      if (q.has('rituals') || q.get('problem') || q.get('ingredient')) {
        const v = q.get('rituals'), others = ['q', 'kind', 'region', 'cls'].some(x => q.get(x)), pr = q.get('problem'), ing = q.get('ingredient');
        if (v === 'problems') return { k: 'goals', old: true }; if (v === 'ingredients') return { k: 'ingredients', old: true };
        if (pr && !ing && !others) return { k: 'goal', term: pr, old: true }; if (ing && !pr && !others) return { k: 'ingredient', term: ing, old: true };
        return { k: 'rituals', old: true };
      }
      if (q.get('c')) return { k: 'topic', term: q.get('c'), old: true };
      return { k: 'home' };
    }
    const one = { '/rituals': 'rituals', '/rituals/goals': 'goals', '/rituals/ingredients': 'ingredients', '/art': 'art', '/articles': 'articles', '/privacy': 'privacy', '/workshops': 'workshops', '/glossary': 'glossary' }[p]; if (one) return { k: one };
    if (p === '/moon') return { k: 'moon' };
    const of = p.match(/^\/workshops\/([^/]+)$/); if (of) return { k: 'workshops', id: of[1] };
    if (p === '/share') return { k: 'share', forId: q.get('for') };
    let m;
    if ((m = p.match(/^\/(?:article|ritual)\/([^/]+)$/))) return { k: 'item', id: m[1] };
    if ((m = p.match(/^\/artwork\/([^/]+)$/))) return { k: 'work', slug: m[1] };
    if ((m = p.match(/^\/rituals\/(goal|ingredient)\/([^/]+)$/))) return { k: m[1], term: m[2] };
    if ((m = p.match(/^\/glossary\/([^/]+)$/))) return { k: 'term', id: m[1] };
    if ((m = p.match(/^\/moon\/(20\d\d)$/))) return { k: 'moonyear', year: +m[1] };
    if ((m = p.match(/^\/topic\/([^/]+)$/))) return { k: 'topic', term: m[1] };
    return { k: 'none' };
  }
  const findItem = (D, id) => D.articles.find(a => a.id === id) || D.articles.find(a => slugOf(a) === id) || D.articles.find(a => SLUGS[a.id] === id);
  const findTerm = (idx, s) => idx.find(([t]) => t === s || termSlug(t) === s) || idx.find(([t]) => t === ChContent.canon(String(s).replace(/-/g, ' ')));
  const findTopic = s => ChContent.CATEGORIES.find(c => c === s || TOPIC_SLUGS[c] === s);

  /* ---------- מה מוצג לקוראים ---------- */
  // כתבה בלי טקסט, או שהטקסט שלה הוא רק שורת [טיוטה], לא מוצגת לקוראים גם אם סומנה "לפרסום".
  const hasText = a => isRec(a) || String(a.body || '').split('\n').some(l => { const t = l.trim(); return t && !/^\[\s*(טיוטה|להשלמה)/.test(t) && !/^##\s/.test(t) && !/^\[\[/.test(t); });
  const shown = a => ChContent.state(a) === 'published' && hasText(a);
  const POS = { top: '50% 12%', center: '50% 50%', bottom: '50% 88%' };
  const colItems = a => (a.art && Array.isArray(a.art.collage) ? a.art.collage : []).filter(x => x && /^(https:\/\/|\/)/.test(x.u)).slice(0, 4);
  // גדלים קטנים יותר לתמונות מוויקימדיה, כדי שהטלפון לא יוריד קובץ גדול מהצורך
  const sset = (u, sizes) => { const m = /\/thumb\/.*\/(\d+)px-[^/]*$/.exec(u || ''); if (!m || +m[1] <= 500) return '';
    return ` srcset="${[500, 960, 1280].filter(w => w <= +m[1]).map(w => `${esc(u.replace(/\/\d+px-(?=[^/]*$)/, `/${w}px-`))} ${w}w`).join(', ')}" sizes="${sizes}"`; };
  const soonK = (a, k) => hasText(a) ? k : 'בקרוב · ' + k;
  const artBox = (a, label, sizes = '(max-width:900px) 46vw, 260px') => colItems(a).length ? `<div class="art has mini n${colItems(a).length}">${colItems(a).map(x => `<img src="${esc(x.u)}"${sset(x.u, '(max-width:900px) 24vw, 130px')} alt="${esc(x.l || '')}">`).join('')}</div>` : a.art && a.art.img
    ? `<div class="art has"><img src="${esc(a.art.img)}"${sset(a.art.img, sizes)} alt="${esc(a.art.work || a.title)}" style="object-position:${POS[a.art.pos] || (/^\d+% \d+%$/.test(a.art.pos || '') ? a.art.pos : POS.top)}"></div>`
    : `<div class="art">[${esc(label)}]</div>`;
  const cr = a => { const t = ChContent.credit(a.art || {}); return t ? `<div class="cr">${esc(t)}</div>` : '<div class="cr">[קרדיט: אמן, יצירה, שנה, מקור, רישיון]</div>'; };
  const link = a => U.item(a);
  const COL = /^\[\[\s*קולאז׳?\s*:\s*([\s\S]+)\]\]$/;
  const IMG = /^\[\[\s*תמונה(\s+רחבה|\s+צד)?\s*:\s*(\S+)\s*(?:\|\s*([\s\S]*?))?\s*\]\]$/;
  const QUO = /^\[\[\s*ציטוט\s*:\s*([\s\S]+?)\s*(?:\|\s*([\s\S]*?))?\s*\]\]$/;
  const BOX = /^\[\[\s*מסגרת\s*:\s*([\s\S]+?)\]\]$/;
  const collageHtml = (items, credit) => `<figure class="collage n${items.length}"><div class="cg">${items.map(x => `<figure class="ci"><img src="${esc(x.u)}" alt="${esc(x.l || '')}" loading="lazy">${x.l ? `<span>${esc(x.l)}</span>` : ''}</figure>`).join('')}</div>${credit ? `<figcaption>${inl(credit)}</figcaption>` : ''}</figure>`;
  const inl = t => esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)(?:[^()\s]|\([^()\s]*\))+)\)/g, (m, x, u) => /^\/(?!\/)|^https:\/\/(www\.)?chegaza\.(com|pages\.dev)\//.test(u) ? `<a href="${u}">${x}</a>` : `<a href="${u}" target="_blank" rel="noopener">${x}</a>`);
  const CTA = /^\[\[\s*סטריפ\s*:\s*([\s\S]+?)\]\]$/;
  const capHtml = (c, link) => c || link ? `<figcaption>${c ? esc(c) : ''}${link ? `${c ? ' · ' : ''}<a href="${esc(link)}" target="_blank" rel="noopener">למקור</a>` : ''}</figcaption>` : '';
  const REC_F = [['orig','שם בשפת המקור'],['purpose','מטרה כפי שמוגדרת במסורת'],['community','קהילה או מסורת משפחתית'],['originTestimony','ארץ המוצא של מוסרת העדות'],['originHistoric','מוצא היסטורי של המנהג'],['period','תקופת התיעוד'],['materials','חומרים וחפצים'],['when','זמנים ותנאים'],['learned','ממי נלמד'],['practices','האם מקיימת בעצמה'],['witness','מוסרת העדות'],['collected','מועד איסוף העדות']];
  const recNo = r => String(r && r.no || '').padStart(3, '0');
  const unk = v => /^(לא ידוע|להשלמה)/.test(v || '');
  const REC_SHOWN = ['purpose', 'community', 'period', 'materials', 'when'];
  const recHtml = r => !REC_F.some(([k]) => r[k] && !REC_SHOWN.includes(k) && !/^להשלמה/.test(r[k])) ? '' : `<table class="rec">${REC_F.filter(([k]) => r[k] && !REC_SHOWN.includes(k) && !/^להשלמה/.test(r[k])).map(([k, l]) => `<tr><th>${l}</th><td${unk(r[k]) ? ' class="unk"' : ''}>${esc(r[k])}</td></tr>`).join('')}</table>`;
  // מאגר הטקסים: קישורים לאינדקס הבעיות ולאינדקס המרכיבים
  const termUrl = (kind, t) => kind === 'problem' ? U.goal(t) : U.ingredient(t);
  // תצוגת מתכון: תגיות, עובדות בקצרה, רשימת מצרכים, וכרטיס במאגר
  const recBadges = r => [r.kind, r.cls].filter(Boolean).length ? `<div class="rbadges">${[r.kind, r.cls].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div>` : '';
  const recFacts = r => { const f = [['למה', r.purpose], ['איפה', r.community || r.region], ['מתי', r.when], ['תקופת התיעוד', r.period], ['מקור התיעוד', r.source]].filter(([, v]) => v && !unk(v));
    return f.length ? `<div class="rfacts">${f.map(([l, v]) => `<div${l === 'מקור התיעוד' ? ' class="fs"' : ''}><b>${l}</b><span>${esc(v)}</span></div>`).join('')}</div>` : ''; };
  const iart = t => window.ChArt ? ChArt.html(t) : '';
  // בתיבת ״מה צריך״ לא מציגים משפט שעוד מחכה להשלמה, וגם לא משפט שרק חוזר על המרכיב היחיד ברשימה.
  const recIngr = r => { const g = ChContent.terms(r.ingredients); if (!g.length && !r.materials) return '';
    const m = (r.materials || '').split(/(?<=\.)\s+/).filter(x => !/להשלמה|^לא ידוע/.test(x)).join(' ').trim(), mOk = m && !g.includes(m.replace(/\.$/, ''));
    return `<aside class="ringbox"><h2>מה צריך</h2>${g.length ? `<ul>${g.map(t => `<li><a href="${termUrl('ingredient', t)}">${iart(t)}<span>${esc(t)}</span></a></li>`).join('')}</ul>` : ''}${mOk ? `<p>${esc(m)}</p>` : ''}</aside>`; };
  const recCard = a => { const r = a.record, p = ChContent.terms(r.problems), g = ChContent.terms(r.ingredients);
    return `<a class="rcard" href="${link(a)}">${r.kind ? `<span class="rk">${esc(r.kind)}</span>` : ''}<b>${esc(a.title)}</b>${g.length ? `<span class="ingrow" aria-label="מה צריך: ${esc(g.join(', '))}">${g.map(t => iart(t) || `<span class="ri">${esc(t)}</span>`).join('')}</span>` : ''}${a.deck ? `<p>${esc(a.deck)}</p>` : ''}<span class="rm">${esc([r.region || r.community, r.cls].filter(Boolean).join(' · '))}</span>${p.length ? `<span class="rf">${esc(p.join(' · '))}</span>` : ''}</a>`; };
  const recTags = r => { const p = ChContent.terms(r.problems), g = ChContent.terms(r.ingredients);
    return p.length || g.length ? `<div class="rtags">${p.length ? `<p><b>מטרה</b>${p.map(t => `<a href="${termUrl('problem', t)}">${esc(t)}</a>`).join('')}</p>` : ''}${g.length ? `<p><b>מרכיבים</b>${g.map(t => `<a href="${termUrl('ingredient', t)}">${esc(t)}</a>`).join('')}</p>` : ''}</div>` : ''; };
  function bodyHtml(a) {
    const lines = String(a.body || '').replace(/\r/g, '').split('\n');
    const blocks = []; let cur = [];
    const flush = () => { if (cur.length) blocks.push(cur.join('\n').trim()); cur = []; };
    for (const l of lines) { const t = l.trim(); if (!t) { flush(); continue; } if (IMG.test(t) || COL.test(t) || QUO.test(t) || BOX.test(t) || CTA.test(t) || t.startsWith('## ')) { flush(); blocks.push(t); continue; } cur.push(t); }
    flush();
    // משפטים שעוד מחכים להשלמה לא מוצגים לקוראים (הם נשארים ברשומה), וגם לא כותרת שנשארה בלי תוכן.
    const TBD = /^(?:[-*]\s*|\d+\.\s*)?\[?\s*להשלמה/;
    const kept = blocks.map(b => b.startsWith('## ') ? b : b.split('\n').filter(x => !TBD.test(x.trim())).join('\n').trim()).filter(Boolean)
      .filter((b, i, arr) => !b.startsWith('## ') || (i + 1 < arr.length && !arr[i + 1].startsWith('## ')));
    let out = [], n = 0;
    for (const b of kept) {
      const m = b.match(IMG);
      if (m) { const url = m[2], kind = (m[1] || '').trim(); if (!/^(https:\/\/|\/)/.test(url)) continue;
        const cls = kind === 'רחבה' ? 'wide' : kind === 'צד' ? 'side' : /column|tall/i.test(url) ? 'tall' : '';
        out.push(`<figure${cls ? ` class="${cls}"` : ''}><img src="${esc(url)}" alt="${esc((m[3] || '').replace(/\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)/g, '$1'))}" loading="lazy">${m[3] ? `<figcaption>${inl(m[3])}</figcaption>` : ''}</figure>`); continue; }
      const qm = b.match(QUO);
      if (qm) { out.push(`<blockquote class="pull">״${esc(qm[1])}״${qm[2] ? `<cite>${inl(qm[2])}</cite>` : ''}</blockquote>`); continue; }
      const bm = b.match(BOX);
      if (bm) { const [t0, ...rest] = bm[1].split(';;').map(x => x.trim()).filter(Boolean); out.push(`<aside class="box"><h3>${esc(t0)}</h3>${rest.map(x => `<p>${inl(x)}</p>`).join('')}</aside>`); continue; }
      const cm = b.match(COL);
      if (cm) { const parts = cm[1].split(';;').map(x => x.trim()).filter(Boolean); let credit = '';
        const items = parts.filter(x => { if (x.startsWith('קרדיט:')) { credit = x.slice(6).trim(); return false; } return true; }).map(x => { const [u, l] = x.split('|').map(y => (y || '').trim()); return { u, l }; }).filter(x => /^(https:\/\/|\/)/.test(x.u)).slice(0, 4);
        out.push(collageHtml(items, credit)); continue; }
      const ct = b.match(CTA);
      if (ct) { const ps = ct[1].split(';;').map(x => x.trim()).filter(Boolean); const last = ps.pop() || ''; const [bl, bu] = last.split('|').map(x => (x || '').trim());
        out.push(`<aside class="cta"><h3>${esc(ps.shift() || '')}</h3>${ps.map(x => `<p>${inl(x)}</p>`).join('')}${/^(\/|https:\/\/)/.test(bu || '') ? `<a class="ctabtn" href="${esc(bu)}">${esc(bl)}</a>` : ''}</aside>`); continue; }
      if (b.startsWith('## ')) { const h = b.slice(3), pm = h.match(/^(.{1,30}?)\s+\|\s+(.+)$/); out.push(pm ? `<h2 class="stop"><span class="place">${esc(pm[1])}</span><span class="st">${esc(pm[2])}</span></h2>` : `<h2>${esc(h)}</h2>`); continue; }
      const ls = b.split('\n');
      if (ls.every(x => /^\d+\. /.test(x))) { out.push(`<ol class="steps">${ls.map(x => `<li>${inl(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`); continue; }
      if (ls.every(x => /^- /.test(x))) { out.push(`<ul class="src">${ls.map(x => `<li>${inl(x.slice(2))}</li>`).join('')}</ul>`); continue; }
      out.push(`<p>${inl(b).replace(/\n/g, '<br>')}</p>`); n++;
      if (n === 2 && a.quote && !a.ed && !/\[\[\s*ציטוט/.test(a.body || '')) out.push(`<div class="pull">״${esc(a.quote)}״</div>`);
    }
    return out.join('');
  }
  // שדות אינדקס לרשומות שנשמרו בשרת בלי בעיה ומרכיב. מה שממלאים בממשק העריכה גובר.
  const FILL = { r001: { kind: 'אמונה עממית ומנהג', region: 'לוב', problems: ['הגנה מסכנות בדרך'], ingredients: ['מים'] } };
  // ניסוח מעודכן לשדה שנשמר בשרת. מחליף רק את הנוסח הישן, כך שעריכה חדשה בממשק העריכה גוברת.
  const FIX = { r001: { when: ['לפני יציאה מהבית לטיול', 'לפני יציאה מהבית לנסיעה מרוחקת או ממושכת'] } };
  // תיקון ניסוח בגוף כתבה שנשמרה בשרת. מחליף רק את הנוסח הישן, כך שעריכה חדשה בממשק העריכה גוברת.
  const TXT = { p1_1797086739515: [['כדאי לדייק בהשפעה שלו, כי היא לא פשוטה.', 'כדאי לבחון בזהירות את ההשפעה שלו, כי היא לא פשוטה.'], ['בנינווה במאה השביעית לפני הספירה.', 'בנינווה במאה השביעית לפני הספירה.\n\n[[תמונה: /media/maqlu-tablet-3-k2728-tall.jpg | הלוח השלישי של מקלו, ״שריפה״. נינווה, הספרייה של אשורבניפל, המאה ה־7 לפנה״ס, חימר. המוזיאון הבריטי, לונדון, K.2728. צילום: מתוך Robert W. Rogers, The Religion of Babylonia and Assyria, ניו יורק, 1908. Public Domain. [למקור](https://commons.wikimedia.org/wiki/File:The_religion_of_Babylonia_and_Assyria_especially_in_its_relations_to_Israel_%281908%29_%2814595837520%29.jpg)]]']] };
  const txt = a => { const t = TXT[a.id]; if (!t || typeof a.body !== 'string') return a; let b = a.body; for (const [o, n] of t) b = b.split(o).join(n); return b === a.body ? a : { ...a, body: b }; };
  const fill = a0 => { const a = txt(a0), f = a.record && FILL[a.id], x = a.record && FIX[a.id]; if (!f && !x) return a; const r = { ...a.record };
    for (const k in f || {}) if (!r[k] || (Array.isArray(r[k]) && !r[k].length)) r[k] = f[k];
    for (const k in x || {}) if (r[k] === x[k][0]) r[k] = x[k][1]; return { ...a, record: r }; };
  // הטקסים ממקורות בדוקים מוצגים גם כשאינם שמורים בשרת. עותק שנשמר בממשק העריכה, לפי אותו מזהה, גובר עליהם.
  // כתבות שהוסרו זמנית מהאתר לבקשת יפעת. הטקסט נשמר בשרת ובממשק העריכה. להחזרה: למחוק מכאן את המזהה, ולהחזיר את ״על המגזין״ לתחתית האתר.
  const OFF = new Set(['a37_1']);
  function merge(d00) {
    const d0 = globalThis.ChEdits ? ChEdits.doc(d00) : d00, d = { ...d0, articles: d0.articles.map(fill).map(a => OFF.has(a.id) ? { ...a, status: 'draft' } : a) }, have = new Set(d.articles.map(a => a.id));
    const extra = (globalThis.ChResearch || []).filter(a => !have.has(a.id)).map(a => ({ ...(globalThis.ChEdits ? ChEdits.article(a) : a), status: 'published' }));
    return extra.length ? { ...d, articles: [...d.articles, ...extra] } : d;
  }
  const published = D => D.articles.filter(shown).sort((x, y) => new Date(y.date) - new Date(x.date));
  // ארבע הכתבות הראשונות בעמוד הבית מופיעות גם כשהטקסט שלהן עוד לא מוכן, כמו באתר המקורי
  const frontList = D => { const all = D.articles.filter(a => !isRec(a) && ChContent.state(a) === 'published').sort((x, y) => new Date(y.date) - new Date(x.date)), c = all.find(a => a.cover) || all[0]; return c ? [c, ...all.filter(a => a !== c).slice(0, 3)] : []; };
  const soon = (D, a) => !hasText(a) && frontList(D).some(x => x.id === a.id);
  const rituals = D => published(D).filter(a => isRec(a) && a.record).sort((x, y) => x.title.localeCompare(y.title, 'he'));

  /* ---------- עמוד הבית ---------- */
  const works = () => (globalThis.ChArtWorks || []).filter(w => w.status === 'published');
  const minutes = a => Math.max(1, Math.round(String(a.body || '').split('## מקורות')[0].replace(/\[\[[^\]]*\]\]/g, '').split(/\s+/).length / 190));
  const pic = (u, alt, pos, eager) => `<div class="pic"><img src="${esc(u)}"${sset(u, '(max-width:900px) 94vw, 440px')} alt="${esc(alt || '')}" style="object-position:${pos || POS.top}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`;
  const posOf = a => POS[a.art && a.art.pos] || (/^\d+% \d+%$/.test((a.art && a.art.pos) || '') ? a.art.pos : POS.top);
  const picOf = (a, eager) => a.art && a.art.img ? pic(a.art.img, a.art.work || a.title, posOf(a), eager) : colItems(a)[0] ? pic(colItems(a)[0].u, colItems(a)[0].l, '', eager) : '';
  // הפסקה הראשונה של הכתבה, כדי שאפשר יהיה להתחיל לקרוא כבר בעמוד הבית
  const opening = (a, n = 1) => String(a.body || '').split(/\n\s*\n/).map(x => x.trim()).filter(x => x && !/^(\[|#|-)/.test(x)).slice(0, n).map(x => `<p>${esc(x.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'))}</p>`).join('');
  const ritRow = a => { const r = a.record, g = ChContent.terms(r.ingredients).map(iart).filter(Boolean)[0]; return `<li><a href="${link(a)}"><span class="ri">${g || ''}</span><span><b>${esc(a.title)}</b><small>${esc(a.deck || '')}</small></span></a></li>`; };
  function homeHtml(D) {
    // החלק הראשון של העמוד (שער, שתי כתבות וציטוט) הוא המבנה המקורי. לא משנים אותו.
    const pub = published(D), vis = pub.filter(a => !isRec(a)), recs = rituals(D), W = works();
    const top = frontList(D), cover = top[0], duo = top.slice(1, 3), third = top[3], more = vis.filter(a => !top.includes(a));
    const front = !cover ? '<p class="col">עוד לא פורסמו כתבות.</p>' :
      `<a class="story col lead" href="${link(cover)}">${artBox(cover, 'יצירת השער', '(max-width:900px) 92vw, 640px')}${cr(cover)}
        <span class="kick">${esc(soonK(cover, cover.type + ' · ' + cover.category))}</span><h2>${esc(cover.title)}</h2><p>${esc(cover.deck)}</p></a>
       <div class="col side">${duo.length ? `<div class="duo">${duo.map(a => `<a class="story small" href="${link(a)}">${artBox(a, 'יצירה')}<span class="kick">${esc(soonK(a, a.category))}</span><h3>${esc(a.title)}</h3><p>${esc(a.deck)}</p></a>`).join('')}</div>` : ''}
        ${cover.quote ? `<div class="quote">״${esc(cover.quote)}״<span>מתוך מאמר השער</span></div>` : ''}
        ${third ? `<a class="story small" href="${link(third)}"><span class="kick">${esc(soonK(third, third.type))}</span><h3>${esc(third.title)}</h3><p>${esc(third.deck)}</p></a>` : ''}</div>`;
    const w = W[0], art = w && globalThis.ChArtPage ? `<section class="artf artwall"><h2 class="vh">מוזיאון המגיה והמיסטיקה</h2>${ChArtPage.wallHtml(W, 10)}<p class="awf"><a href="/art">לכל היצירות</a></p></section>` : '';
    const grid = more.length ? `<section class="more">${more.map(a => `<a class="sto" href="${link(a)}"><h3>${esc(a.title)}</h3>${picOf(a)}<p class="deck">${esc(a.deck)}</p></a>`).join('')}</section>` : '';
    const pick = [...recs.filter(a => /^(r001|rd_(witch-bottle|raunacht-13-wishes|havdalah-smoke|apple-mirror|sef-indulko|lying-in-circle|ru-ice-hole))$/.test(a.id)), ...recs].filter((a, i, l) => l.indexOf(a) === i).slice(0, 8);
    const arch = recs.length ? `<section class="arch"><div class="sec-h"><h2>מאגר הטקסים</h2><p>טקסים וכשפים מתועדים, כל אחד עם המקור שלו.</p></div><ul class="ritl">${pick.map(ritRow).join('')}</ul><p class="arch-f"><a href="/rituals">לכל ${recs.length} הטקסים</a><a href="/glossary">מילון מונחים</a><a href="/moon">לוח הירח</a><a href="/share">יש טקס במשפחה? לספר לנו</a></p></section>` : '';
    return { front, pages: art + grid + arch };
  }
  // כל הכתבות, עם המדורים שיש בהם משהו לקרוא
  const storyRow = (u, t, img, d) => `<a class="sto row" href="${u}"><h2>${esc(t)}</h2>${img}<p class="deck">${esc(d)}</p></a>`;
  function articlesHtml(D) { const vis = published(D).filter(a => !isRec(a));
    return `<h1>כתבות</h1><div class="rows">${vis.map(a => storyRow(link(a), a.title, picOf(a), a.deck)).join('')}${works().map(w => storyRow(U.work(w.slug), w.headline, pic(w.img.web, w.alt, '50% 33%'), `${w.titleHe}, ${w.artist}, ${w.year}`)).join('')}</div>`; }
  function nextHtml(D, id) { const L = [...published(D).filter(a => !isRec(a) && a.id !== id).map(a => [link(a), a.title, picOf(a), a.deck]), ...works().filter(w => w.slug !== id).map(w => [U.work(w.slug), w.headline, pic(w.img.web, w.alt, '50% 33%'), `${w.titleHe}, ${w.artist}`])].slice(0, 3);
    return L.length ? `<section class="next"><h2>עוד לקרוא</h2><div class="more">${L.map(([u, t, i, d]) => `<a class="sto" href="${u}"><h3>${esc(t)}</h3>${i}<p class="deck">${esc(d)}</p></a>`).join('')}</div></section>` : ''; }

  /* ---------- טקסים וסדנאות ---------- */
  const offers = () => globalThis.ChOffers || [];
  const findOffer = id => offers().find(o => o.id === id);
  const ASK = () => [...offers().map(o => o.name), 'משהו אחר'];
  const WHO = `<h2>המכשפה</h2><p>יפעת גיא באה משושלת של נשים מטריפולי, שהעבירו את הטקסים שלהן מאם לבת. סבתה הייתה צ׳גזה, מגדת עתידות, וקראה את הבאות באבנים ובצדפים.</p>
      <p>בבית שבו גדלה שרפו בוכור, שפכו מים אחרי מי שיצא לדרך, וכשנשברו שתי כוסות שברו גם שלישית. אף אחת לא קראה לזה כישוף.</p>
      <p>היום היא קוראת לזה בשם. היא מכשפה, מובילת טקסים וחוקרת עצמאית, ומייסדת צ׳גזה. את הלחשים והטקסים שהיא אוספת מתרבויות שונות היא שומרת ב<a href="/rituals">מאגר של צ׳גזה</a>. וכשהיא נכנסת לבית, השושלת נכנסת איתה.</p>
      <p class="snote">הטקסים הם פרקטיקה תרבותית ואישית. אין בהם הבטחה לתוצאה, והם לא מחליפים טיפול רפואי או נפשי.</p>`;
  const orderForm = sel => `<h2 id="order" class="lp-o">להזמנה</h2><form id="workForm" class="sform" novalidate>
      <div class="sf"><label for="w_what">מה מזמינים?</label><select id="w_what">${ASK().map(x => `<option${x === sel ? ' selected' : ''}>${x}</option>`).join('')}</select></div>
      <div class="sf"><label for="w_name">שם</label><input type="text" id="w_name" autocomplete="name" required></div>
      <div class="sf"><label for="w_email">מייל</label><input type="email" id="w_email" dir="ltr" autocomplete="email" required></div>
      <div class="sf"><label for="w_msg">כמה מילים</label><small>מתי, איפה, ומה חשוב לדעת. אפשר להשאיר גם טלפון.</small><textarea id="w_msg"></textarea></div>
      <label class="opt"><input type="checkbox" id="w_updates"> אשמח לקבל גם את הניוזלטר של צ׳גזה</label>
      <input type="text" id="w_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="sbtn">שליחה</button><p id="wMsg" class="smsg" aria-live="polite"></p>
      <p class="snote">הפרטים נשמרים רק כדי לחזור אליך. <a href="/privacy">מדיניות הפרטיות</a></p></form>`;
  const offerCard = o => `<a class="sto" href="/workshops/${o.id}"><h2>${esc(o.name)}</h2>${pic(o.img.u, o.img.alt, o.img.pos)}<p class="deck">${esc(o.card)}</p><span class="go">לכל הפרטים</span></a>`;
  function workshopsHtml(id) { const o = findOffer(id);
    if (!o) return `<h1>להזמין מכשפה</h1><p class="deck">סדנת כישוף, טקס כלה אלטרנטיבי וטקס אישי. אפשר להזמין כבר עכשיו.</p>
      <div class="more lp-m">${offers().map(offerCard).join('')}</div><div class="bd">${WHO}</div>${orderForm()}`;
    return `<a class="back" href="/workshops">להזמין מכשפה</a><h1>${esc(o.name)}</h1><p class="deck">${esc(o.deck)}</p><p class="lp-c"><a class="lp-b" href="#order">${esc(o.cta)}</a></p>
      <figure class="lp-h"><img src="${esc(o.img.u)}"${sset(o.img.u, '(max-width:1080px) 94vw, 1080px')} alt="${esc(o.img.alt)}" style="object-position:${o.img.pos}" fetchpriority="high">${capHtml(o.img.cap, o.img.src)}</figure>
      <div class="bd">${o.intro.map(x => `<p>${esc(x)}</p>`).join('')}<h2>${o.stepsT}</h2><ol class="steps">${o.steps.map(([t, x]) => `<li><b>${esc(t)}.</b> ${esc(x)}</li>`).join('')}</ol>
      <h2>${o.forT}</h2><p>${esc(o.forP)}</p><h2>שאלות שעולות</h2>${o.faq.map(([q, x]) => `<h3>${esc(q)}</h3><p>${esc(x)}</p>`).join('')}${WHO}</div>${orderForm(o.name)}
      <section class="next"><h2>אפשר להזמין גם</h2><div class="more lp-2">${offers().filter(x => x !== o).map(offerCard).join('')}</div></section>`; }

  /* ---------- כתבה או רשומת טקס ---------- */
  function articleHtml(a, isDraft, D) {
    if (D && soon(D, a)) { const c = ChContent.credit(a.art || {}); return `<header class="ah"><h1>${esc(a.title)}</h1></header>${colItems(a).length ? collageHtml(colItems(a), c) : ''}<div class="ai">${a.deck ? `<p class="deck">${esc(a.deck)}</p>` : ''}<p class="by">הכתבה הזאת עדיין בכתיבה.</p></div>${nextHtml(D, a.id)}`; }
    const c = ChContent.credit(a.art || {}), R = isRec(a) && a.record, bar = isDraft ? '<div class="draftbar">טיוטה: גלויה רק לך כשאת מחוברת לממשק העריכה. לא מפורסמת באתר.</div>' : '';
    if (!R) { const hero = colItems(a).length ? collageHtml(colItems(a), c) : a.art && a.art.img && !/^\s*\[\[\s*קולאז/.test(a.body || '') ? `<figure class="hero"><img src="${esc(a.art.img)}" alt="${esc(a.art.work || a.title)}" fetchpriority="high">${capHtml(c, a.art.link)}</figure>` : '';
      return `${bar}<header class="ah"><h1>${esc(a.title)}</h1></header>${hero}<div class="ai"><p class="deck">${esc(a.sub || a.deck || '')}</p><p class="by">${esc(a.type)}. ${minutes(a) === 1 ? 'דקת קריאה' : minutes(a) + ' דקות קריאה'}.</p></div><div class="bd">${bodyHtml(a)}</div>${D ? nextHtml(D, a.id) : ''}`; }
    return `${bar}<a class="back" href="/rituals">למאגר הטקסים</a><h1>${esc(a.title)}</h1>${ChContent.terms(R.ingredients).length ? `<div class="ingrow ingtop" aria-label="מה צריך">${ChContent.terms(R.ingredients).map(t => iart(t)).join('')}</div>` : ''}${a.deck ? `<p class="deck">${esc(a.deck)}</p>` : ''}
      <div class="rcp">${recIngr(R)}<div><div class="bd">${bodyHtml(a)}</div></div></div>
      ${recFacts(R)}${recTags({ problems: R.problems })}${recHtml(R)}${REC_F.some(([k]) => R[k] && /^(לא ידוע|להשלמה)/.test(R[k])) ? `<a class="fillbtn" href="${U.fill(a)}">המנהג מוכר לך? אפשר לעזור להשלים את מה שחסר</a>` : ''}
      <p class="sharebox">גרסה אחרת של המנהג, או טקס אחר מהבית? <a href="/share">אפשר לספר לנו</a>. ומי שרוצה טקס משלו יכול <a href="/workshops">להזמין ביקור</a>.</p>`;
  }

  /* ---------- מאגר הטקסים ומדורים ---------- */
  const NOTE = '<p class="rnote">הטקסים המופיעים באתר הם טקסים מתועדים עם מקור בדוק. כשפים שכללו פגיעה בבעלי חיים לא נכנסו למאגר צ׳גזה.</p>';
  const NOTE_NAV = cur => `<nav class="idxnav" aria-label="דרכים לעיין במאגר">${[['rituals', '/rituals', 'כל הטקסים'], ['goals', '/rituals/goals', 'לפי מטרה'], ['ingredients', '/rituals/ingredients', 'לפי מרכיב'], ['glossary', '/glossary', 'מילון']].map(([k, u, t]) => `<a href="${u}"${k === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
  const ritHead = (cur, title, deck, top) => `${top ? '' : '<a class="back" href="/rituals">למאגר הטקסים</a>'}<h1>${esc(title)}</h1>${deck ? `<p class="deck">${deck}</p>` : ''}${NOTE}${NOTE_NAV(cur)}`;
  const cards = list => `<div class="rcards">${list.map(recCard).join('')}</div>`;
  const RIT_DECK = 'טקסים, כשפים ומנהגים, כל אחד עם הסיבה שבגללה עשו אותו, מה צריך, איך עשו אותו ומאיפה התיעוד. <a href="/share">יש טקס במשפחה? אפשר לספר לנו</a>';
  const row = a => `<a class="arow" href="${link(a)}"><span class="at"><b>${esc(a.title)}</b><small>${esc(isRec(a) ? (a.record.community || '') : (a.deck || ''))}</small></span>${isRec(a) && a.record.cls ? `<span class="rcls">${esc(a.record.cls)}</span>` : ''}</a>`;
  function goalsHtml(D) { const idx = ChContent.ritualIndex(rituals(D), 'problems');
    return ritHead('goals', 'טקסים לפי מטרה', 'למה עשו את הטקס: המטרה או הבקשה, כפי שהיא מוגדרת במסורת שבה תועד.')
      + (idx.length ? idx.map(([t, list]) => `<h2><a class="tl" href="${U.goal(t)}">${esc(t)}</a><span class="tn">${list.length}</span></h2>${cards(list)}`).join('') : '<p class="anone">עוד אין רשומות שסווגו לפי מטרה.</p>'); }
  function ingredientsHtml(D) { const idx = ChContent.ritualIndex(rituals(D), 'ingredients'), groups = new Map();
    for (const e of idx) { const ch = (e[0].match(/[\p{L}]/u) || ['#'])[0].toUpperCase(); if (!groups.has(ch)) groups.set(ch, []); groups.get(ch).push(e); }
    return ritHead('ingredients', 'טקסים לפי מרכיב', 'צמחים, חומרים וחפצים שמופיעים בטקסים שבמאגר. לחיצה על מרכיב מציגה את כל הטקסים שבהם הוא מופיע.')
      + (idx.length ? `<div class="letters">${[...groups.keys()].map(l => `<a href="#L-${l.charCodeAt(0)}">${esc(l)}</a>`).join('')}</div>` + [...groups.entries()].map(([l, es]) => `<h2 id="L-${l.charCodeAt(0)}">${esc(l)}</h2><ul class="terms">${es.map(([t, list]) => `<li><a href="${U.ingredient(t)}">${iart(t)}${esc(t)}</a><span>${list.length}</span></li>`).join('')}</ul>`).join('') : '<p class="anone">עוד אין רשומות שסומנו בהן מרכיבים.</p>'); }
  // עמוד נושא: כל הטקסים של מטרה אחת או של מרכיב אחד
  const termTitle = (kind, t) => kind === 'goal' ? `${t}: טקסים ומנהגים` : `${t} בטקסים ובכישוף`;
  const termDeck = (kind, t, list) => { const reg = [...new Set(list.map(a => a.record.region).filter(Boolean))], n = list.length === 1 ? 'טקס מתועד אחד' : `${list.length} טקסים מתועדים`;
    return `${n} ${kind === 'goal' ? 'שהמטרה שלהם היא ' + t : 'שמופיע בהם המרכיב ' + t}${reg.length ? `. אזורי התיעוד: ${reg.slice(0, 6).join(', ')}` : ''}. לכל טקס מצורף המקור.`.replace('אחד שהמטרה שלהם', 'אחד שהמטרה שלו').replace('אחד שמופיע בהם', 'אחד שמופיע בו'); };
  function termHtml(D, kind, t, list) { const field = kind === 'goal' ? 'problems' : 'ingredients', rest = ChContent.ritualIndex(rituals(D), field).filter(([x]) => x !== t).sort((x, y) => y[1].length - x[1].length).slice(0, 10);
    return ritHead('', termTitle(kind, t), esc(termDeck(kind, t, list))) + cards(list)
      + (rest.length ? `<div class="rtags"><p><b>${kind === 'goal' ? 'מטרות נוספות' : 'מרכיבים נוספים'}</b>${rest.map(([x]) => `<a href="${kind === 'goal' ? U.goal(x) : U.ingredient(x)}">${esc(x)}</a>`).join('')}</p></div>` : ''); }
  const ritualsPage = (n, inner) => ritHead('rituals', 'מאגר הכשפים והטקסים', RIT_DECK, true) + inner;
  const ritualsHtml = D => { const recs = rituals(D); return ritualsPage(recs.length, cards(recs)); };
  /* ---------- מילון המונחים (glossary.js) ---------- */
  const bare = t => String(t).replace(/[\u0591-\u05C7]/g, '');
  const glossary = () => [...(globalThis.ChGlossary || [])].sort((x, y) => bare(x.t).localeCompare(bare(y.t), 'he'));
  const gSrc = ([n, u]) => !u ? esc(n) : u[0] === '/' ? `<a href="${esc(u)}">${esc(n)}</a>` : `<a href="${esc(encodeURI(decodeURI(u)))}" target="_blank" rel="noopener">${esc(n)}</a>`;
  const gUrl = g => g.img.u[0] === '/' ? g.img.u : '/gimg/' + g.id;
  const gFig = g => g.img ? `<figure class="gf${g.img.tall ? ' tall' : ''}"><img src="${esc(gUrl(g))}" alt="${esc(g.img.c)}" loading="lazy"><figcaption>${esc(g.img.c)}. ${esc(g.img.p)}. <a href="${esc(g.img.l)}" target="_blank" rel="noopener">לקובץ</a></figcaption></figure>` : '';
  const gRefs = g => `${g.b.length ? `<p class="gs"><b>ספרים:</b> ${g.b.map(b => `<bdi>${esc(b)}</bdi>`).join(' · ')}</p>` : ''}<p class="gs"><b>מקור:</b> ${g.s.map(gSrc).join(' · ')}</p>`;
  function glossaryHtml() {
    const groups = new Map(); for (const g of glossary()) { const l = bare(g.t)[0]; if (!groups.has(l)) groups.set(l, []); groups.get(l).push(g); }
    return `<div class="glos"><h1>מילון מונחים</h1><p class="g-hint">סובבו את הקערה באצבע או בעכבר, או לחצו על מונח</p>
      <details class="g-all" open><summary>חיפוש וכל ${glossary().length} המונחים לפי א״ב</summary>
      <label class="vh" for="gsrch">חיפוש במילון</label><input type="search" id="gsrch" class="asrch" placeholder="חיפוש מילה" autocomplete="off">
      <nav class="letters" aria-label="לפי אות">${[...groups.keys()].map(l => `<a href="#L-${l.charCodeAt(0)}">${esc(l)}</a>`).join('')}</nav><p id="gnone" class="anone" aria-live="polite"></p>
      ${[...groups.entries()].map(([l, list]) => `<section class="gl"><h2 id="L-${l.charCodeAt(0)}">${esc(l)}</h2><dl>${list.map(g => `<div class="ge" id="${g.id}" data-q="${esc(bare([g.t, g.o, g.alt].filter(Boolean).join(' ')).toLowerCase())}"><dt><a href="${U.gloss(g)}">${esc(g.t)}</a>${g.o ? ` <bdi>${esc(g.o)}</bdi>` : ''}${gFig(g)}</dt><dd><p>${esc(g.d)}</p>${g.x ? `<p class="g-x">${esc(g.x)}</p>` : ''}${g.more ? `<p class="gm">${g.more.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p>` : ''}${gRefs(g)}</dd></div>`).join('')}</dl></section>`).join('')}</details>
      <p class="sharebox">חסרה כאן מילה? אפשר לכתוב לנו: <a href="mailto:info@chegaza.com">info@chegaza.com</a></p></div>`;
  }
  const topicList = (D, c) => published(D).filter(a => a.category === c);
  const topicHtml = (D, c) => `<a class="back" href="/articles">לכל הכתבות</a><h1>${esc(c)}</h1><div class="arows">${topicList(D, c).map(row).join('') || '<p>המדור הזה עוד מחכה לכתבה הראשונה שלו. בינתיים אפשר לקרוא את <a href="/articles">כל הכתבות</a> או לעיין ב<a href="/rituals">מאגר הטקסים</a>.</p>'}</div>`;
  const MISSING = '<h1>העמוד לא נמצא</h1><p>אולי הכתבה עוד לא פורסמה, או שהכתובת השתנתה. אפשר להמשיך אל <a href="/rituals">מאגר הטקסים</a>.</p>';

  return { esc, U, route, slugOf, cleanSlug, termSlug, SLUGS, findItem, findTerm, findTopic, hasText, shown, soon, frontList, OFF, merge, published, rituals, colItems, artBox, cr, link, isRec, REC_F, recNo, termUrl, recCard, iart, bodyHtml, homeHtml, articlesHtml, nextHtml, minutes, picOf, workshopsHtml, offers, findOffer, articleHtml, ritHead, RIT_DECK, ritualsPage, row, goalsHtml, ingredientsHtml, termTitle, termDeck, termHtml, ritualsHtml, topicList, topicHtml, glossary, glossaryHtml, bare, gUrl, gFig, gRefs, MISSING };
})();
