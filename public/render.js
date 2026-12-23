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
    ingredient: t => '/rituals/ingredient/' + enc(termSlug(t)),
    topic: c => '/topic/' + (TOPIC_SLUGS[c] || enc(termSlug(c))),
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
    const one = { '/rituals': 'rituals', '/rituals/goals': 'goals', '/rituals/ingredients': 'ingredients', '/art': 'art', '/privacy': 'privacy', '/workshops': 'workshops' }[p]; if (one) return { k: one };
    if (p === '/share') return { k: 'share', forId: q.get('for') };
    let m;
    if ((m = p.match(/^\/(?:article|ritual)\/([^/]+)$/))) return { k: 'item', id: m[1] };
    if ((m = p.match(/^\/artwork\/([^/]+)$/))) return { k: 'work', slug: m[1] };
    if ((m = p.match(/^\/rituals\/(goal|ingredient)\/([^/]+)$/))) return { k: m[1], term: m[2] };
    if ((m = p.match(/^\/topic\/([^/]+)$/))) return { k: 'topic', term: m[1] };
    return { k: 'none' };
  }
  const findItem = (D, id) => D.articles.find(a => a.id === id) || D.articles.find(a => slugOf(a) === id) || D.articles.find(a => SLUGS[a.id] === id);
  const findTerm = (idx, s) => idx.find(([t]) => t === s || termSlug(t) === s);
  const findTopic = s => ChContent.CATEGORIES.find(c => c === s || TOPIC_SLUGS[c] === s);

  /* ---------- מה מוצג לקוראים ---------- */
  // כתבה בלי טקסט, או שהטקסט שלה הוא רק שורת [טיוטה], לא מוצגת לקוראים גם אם סומנה "לפרסום".
  const hasText = a => isRec(a) || String(a.body || '').split('\n').some(l => { const t = l.trim(); return t && !/^\[\s*(טיוטה|להשלמה)/.test(t) && !/^##\s/.test(t) && !/^\[\[/.test(t); });
  const shown = a => ChContent.state(a) === 'published' && hasText(a);
  const POS = { top: '50% 12%', center: '50% 50%', bottom: '50% 88%' };
  const colItems = a => (a.art && Array.isArray(a.art.collage) ? a.art.collage : []).filter(x => x && /^(https:\/\/|\/)/.test(x.u)).slice(0, 4);
  const artBox = (a, label) => colItems(a).length ? `<div class="art has mini n${colItems(a).length}">${colItems(a).map(x => `<img src="${esc(x.u)}" alt="${esc(x.l || '')}">`).join('')}</div>` : a.art && a.art.img
    ? `<div class="art has"><img src="${esc(a.art.img)}" alt="${esc(a.art.work || a.title)}" style="object-position:${POS[a.art.pos] || (/^\d+% \d+%$/.test(a.art.pos || '') ? a.art.pos : POS.top)}"></div>`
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
  const recIngr = r => { const g = ChContent.terms(r.ingredients);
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
      if (n === 2 && a.quote && !/\[\[\s*ציטוט/.test(a.body || '')) out.push(`<div class="pull">״${esc(a.quote)}״</div>`);
    }
    return out.join('');
  }
  // שדות אינדקס לרשומות שנשמרו בשרת בלי בעיה ומרכיב. מה שממלאים בממשק העריכה גובר.
  const FILL = { r001: { kind: 'אמונה עממית ומנהג', region: 'לוב', problems: ['הגנה מסכנות בדרך'], ingredients: ['מים'] } };
  // ניסוח מעודכן לשדה שנשמר בשרת. מחליף רק את הנוסח הישן, כך שעריכה חדשה בממשק העריכה גוברת.
  const FIX = { r001: { when: ['לפני יציאה מהבית לטיול', 'לפני יציאה מהבית לנסיעה מרוחקת או ממושכת'] } };
  // תיקון ניסוח בגוף כתבה שנשמרה בשרת. מחליף רק את הנוסח הישן, כך שעריכה חדשה בממשק העריכה גוברת.
  const TXT = { p1_1797086739515: [['כדאי לדייק בהשפעה שלו, כי היא לא פשוטה.', 'כדאי לבחון בזהירות את ההשפעה שלו, כי היא לא פשוטה.'], ['בנינווה במאה השביעית לפני הספירה.', 'בנינווה במאה השביעית לפני הספירה.\n\n[[תמונה: /media/maqlu-tablet-3-k2728-tall.jpg | הלוח השלישי של מקלו, ״שריפה״. נינווה, הספרייה של אשורבניפל, המאה ה־7 לפנה״ס, חימר. המוזיאון הבריטי, לונדון, K.2728. צילום: מתוך Robert W. Rogers, The Religion of Babylonia and Assyria, ניו יורק, 1908. Public Domain. [למקור](https://commons.wikimedia.org/wiki/File:The_religion_of_Babylonia_and_Assyria_especially_in_its_relations_to_Israel_%281908%29_%2814595837520%29.jpg)]]']] };
  // כותרת שהשתנתה. מחליף רק את הכותרת הישנה, כך שכותרת חדשה בממשק העריכה גוברת.
  const TITLES = { p2_1797086739515: ['האמונה התפלה שגדלת עליה היא בעצם כישוף', 'מי קרא לאמונה שלי תפלה?'] };
  const ttl = a => TITLES[a.id] && a.title === TITLES[a.id][0] ? { ...a, title: TITLES[a.id][1] } : a;
  const txt = a => { const t = TXT[a.id]; if (!t || typeof a.body !== 'string') return a; let b = a.body; for (const [o, n] of t) b = b.split(o).join(n); return b === a.body ? a : { ...a, body: b }; };
  const fill = a0 => { const a = txt(ttl(a0)), f = a.record && FILL[a.id], x = a.record && FIX[a.id]; if (!f && !x) return a; const r = { ...a.record };
    for (const k in f || {}) if (!r[k] || (Array.isArray(r[k]) && !r[k].length)) r[k] = f[k];
    for (const k in x || {}) if (r[k] === x[k][0]) r[k] = x[k][1]; return { ...a, record: r }; };
  // הטקסים ממקורות בדוקים מוצגים גם כשאינם שמורים בשרת. עותק שנשמר בממשק העריכה, לפי אותו מזהה, גובר עליהם.
  function merge(d0) {
    const d = { ...d0, articles: d0.articles.map(fill) }, have = new Set(d.articles.map(a => a.id));
    const extra = (globalThis.ChResearch || []).filter(a => !have.has(a.id)).map(a => ({ ...a, status: 'published' }));
    return extra.length ? { ...d, articles: [...d.articles, ...extra] } : d;
  }
  const published = D => D.articles.filter(shown).sort((x, y) => new Date(y.date) - new Date(x.date));
  const rituals = D => published(D).filter(a => isRec(a) && a.record).sort((x, y) => x.title.localeCompare(y.title, 'he'));

  /* ---------- עמוד הבית ---------- */
  function homeHtml(D, works) {
    const pub = published(D), vis = pub.filter(a => !isRec(a)), recs = pub.filter(a => isRec(a) && a.record).sort((x, y) => (x.record.no || 0) - (y.record.no || 0));
    const cover = vis.find(a => a.cover) || vis[0], others = vis.filter(a => a !== cover), duo = others.slice(0, 2);
    // כשיש מעט כתבות, הרביעית מקבלת מקום גדול ב"עוד מהגיליון" במקום שורת טקסט בצד
    const third = others.length > 3 ? others[2] : null, restAll = others.slice(third ? 3 : 2);
    const front = !cover ? '<p class="col">עוד לא פורסמו כתבות.</p>' :
      `<a class="story col lead" href="${link(cover)}">${artBox(cover, 'יצירת השער · גדולה, כמו תצלום בעמוד הראשון')}${cr(cover)}
        <span class="kick">${esc(cover.type)} · ${esc(cover.category)}</span><h2>${esc(cover.title)}</h2><p>${esc(cover.deck)}</p></a>
       <div class="col side">${duo.length ? `<div class="duo">${duo.map(a => `<a class="story small" href="${link(a)}">${artBox(a, 'יצירה')}<span class="kick">${esc(a.category)}</span><h3>${esc(a.title)}</h3><p>${esc(a.deck)}</p></a>`).join('')}</div>` : ''}
        ${cover.quote ? `<div class="quote">״${esc(cover.quote)}״<span>מתוך מאמר השער</span></div>` : ''}
        ${third ? `<a class="story small" href="${link(third)}"><span class="kick">${esc(third.type)}</span><h3>${esc(third.title)}</h3><p>${esc(third.deck)}</p></a>` : ''}</div>`;
    const hasImg = a => colItems(a).length || (a.art && a.art.img);
    const lead2 = restAll.find(hasImg) || restAll[0], list = restAll.filter(a => a !== lead2);
    const soon = D.articles.filter(a => ChContent.state(a) === 'scheduled').sort((x, y) => new Date(x.date) - new Date(y.date)).slice(0, 3);
    const wBig = !lead2 && (works || [])[0];
    const artCards = (works || []).slice(wBig ? 1 : 0, wBig ? 3 : 2).map(w => `<a class="story sidecard" href="${U.work(w.slug)}"><div class="art has"><img src="${esc(w.img.web)}" alt="${esc(w.alt)}" loading="lazy" style="object-position:${POS.top}"></div><div><span class="kick">אמנות</span><h3>${esc(w.headline)}</h3><p>${esc([w.titleHe, w.artist, w.year].filter(Boolean).join(', '))}</p></div></a>`);
    const sideCard = a => `<a class="story sidecard" href="${link(a)}">${hasImg(a) ? artBox(a, '') : ''}<div><span class="kick">${esc(a.category)}</span><h3>${esc(a.title)}</h3>${a.deck ? `<p>${esc(a.deck)}</p>` : ''}</div></a>`;
    const gridCard = a => `<a class="story gcard" href="${link(a)}">${hasImg(a) ? artBox(a, '') : ''}<span class="kick">${esc(a.category)}</span><h3>${esc(a.title)}</h3>${a.deck ? `<p>${esc(a.deck)}</p>` : ''}</a>`;
    const nSide = Math.max(0, 3 - artCards.length), side = [...artCards, ...list.slice(0, nSide).map(sideCard)], grid = list.slice(nSide);
    const big = lead2 ? `<a class="story big" href="${link(lead2)}"><span class="kick">${esc(lead2.category)}</span><h3>${esc(lead2.title)}</h3>${hasImg(lead2) ? artBox(lead2, 'יצירה') + cr(lead2) : ''}${lead2.deck ? `<p class="bdeck">${esc(lead2.deck)}</p>` : ''}</a>`
      : wBig ? `<a class="story big" href="${U.work(wBig.slug)}"><span class="kick">אמנות</span><h3>${esc(wBig.headline)}</h3><div class="art has"><img src="${esc(wBig.img.web)}" alt="${esc(wBig.alt)}" style="object-position:50% 38%"></div><div class="cr">${esc([wBig.titleHe, wBig.artist, wBig.year].filter(Boolean).join(', '))}</div></a>` : '';
    const more = big || side.length || soon.length ? `<section class="page"><div class="pg-h"><div><h2>עוד מהגיליון</h2></div></div>
      <div class="spread${!big ? ' solo' : side.length ? '' : ' one'}">${big}
      ${side.length ? `<div class="rest">${side.join('')}</div>` : ''}</div>
      ${grid.length ? `<div class="mgrid">${grid.map(gridCard).join('')}</div>` : ''}
      ${soon.length ? `<div class="soonrow"><span class="kick">בקרוב</span>${soon.map(a => `<span class="soon-t">${esc(a.title)}</span>`).join('')}</div>` : ''}</section>` : '';
    const arch = recs.length ? `<section class="page arch"><div class="pg-h"><div><h2>מאגר הכשפים והטקסים</h2><p class="pg-sub">רשומות תיעוד של טקסים, כשפים ומנהגים, עם המקור והקהילה של כל אחד.</p><p class="pg-sub rnote">הטקסים המופיעים באתר הם טקסים מתועדים עם מקור בדוק. כשפים שכללו פגיעה בבעלי חיים לא נכנסו למאגר צ׳גזה.</p></div><a class="sharelink" href="/share">יש טקס במשפחה? אפשר לספר לנו ←</a></div>
      <div class="rcards">${recs.slice(0, 6).map(recCard).join('')}</div>${recs.length > 6 ? `<p><a class="sharelink" href="/rituals">לכל ${recs.length} הטקסים במאגר ←</a></p>` : ''}</section>` : '';
    const wsec = `<section class="page"><div class="pg-h"><div><h2>טקסים וסדנאות</h2></div><a class="sharelink" href="/workshops">לכל הפרטים ←</a></div>${offers()}</section>`;
    return { front, pages: more + wsec + arch };
  }

  /* ---------- טקסים וסדנאות ---------- */
  const OFFERS = [
    ['אפשר להזמין עכשיו', 'טקס אישי', 'ביקור פרטי שכולל טקס, מתוך הפרקטיקות הוותיקות ביותר שתועדו.', 'ritual'],
    ['בהכנה', 'סדנה לקבוצה', 'ערב על כישוף ועל ההיסטוריה של המכשפות. למסיבות רווקות ולערבי נשים.', 'group']];
  const offers = () => `<div class="rcards">${OFFERS.map(([k, t, p, h]) => `<a class="rcard" href="/workshops#${h}"><span class="rk">${k}</span><b>${t}</b><p>${p}</p></a>`).join('')}</div>`;
  const ASK = ['טקס אישי', 'סדנה למסיבת רווקות', 'סדנה לערב נשים', 'סדנה לקבוצה אחרת'];
  function workshopsHtml() {
    const f = (id, label, help, type = 'text', req) => `<div class="sf"><label for="w_${id}">${label}${req ? ' <span class="req">(חובה)</span>' : ''}</label>${help ? `<small>${help}</small>` : ''}${type === 'area' ? `<textarea id="w_${id}"></textarea>` : `<input type="${type}" id="w_${id}"${type === 'email' ? ' dir="ltr" autocomplete="email"' : ''}${req ? ' required' : ''}>`}</div>`;
    return `<a class="back" href="/">→ לעמוד הראשון</a><span class="kick">צ׳גזה מחוץ למסך</span><h1>טקסים וסדנאות</h1>
      <p class="deck">ביקור פרטי עם טקס, וסדנאות על כישוף ועל ההיסטוריה של המכשפות.</p>
      <div class="bd">
      <h2 id="ritual">טקס אישי</h2><div class="rbadges"><span>אפשר להזמין עכשיו</span></div>
      <p>ביקור פרטי שכולל טקס, מתוך הפרקטיקות הוותיקות ביותר שתועדו. אנשים וקהילות קיימו אותן במשך אלפי שנים: כדי להגן על הבית, לפני יציאה לדרך, כשנולד ילד, כשהיה צריך להיפרד.</p>
      <p>הטקס נבחר לפי מה שקורה עכשיו בחיים, ומגיע עם הסיפור שלו: מאיפה הוא, מי קיים אותו ומה ביקשו ממנו.</p>
      <h2 id="group">סדנה לקבוצה</h2><div class="rbadges"><span>בהכנה, אפשר להשאיר פרטים</span></div>
      <p>ערב על המכשפה. מי היא הייתה בקהילה שלה, למה התחילו לפחד ממנה, ומה עשו נשים בעולם העתיק כשכמעט לא היו להן אפשרויות בחירה. את ההיסטוריה מספרים לפי המקורות, ואחריה עוברים לפרקטיקה וטקס שעושים יחד.</p>
      <p>מתאים למסיבות רווקות ולערבי נשים, וגם לקבוצות שפשוט סקרניות.</p>
      <p class="snote">הטקסים כאן הם פרקטיקה תרבותית ואישית. אין בהם הבטחה לתוצאה, והם לא מחליפים טיפול רפואי או נפשי.</p></div>
      <form id="workForm" class="sform" novalidate><h2>לתיאום ולשאלות</h2>
      <div class="sf"><label for="w_what">מה מעניין אותך?</label><select id="w_what">${ASK.map(x => `<option>${x}</option>`).join('')}</select></div>
      ${f('name', 'שם', '', 'text', true)}${f('email', 'מייל', '', 'email', true)}${f('phone', 'טלפון', 'לא חובה.', 'tel')}
      ${f('when', 'מתי, בערך?', 'תאריך או תקופה. אפשר גם "עוד לא יודעים".')}${f('where', 'איפה?', 'עיר או אזור.')}${f('people', 'כמה משתתפים?', 'לסדנאות.')}
      ${f('msg', 'עוד משהו שכדאי לדעת?', '', 'area')}
      <label class="opt"><input type="checkbox" id="w_updates"> אשמח לקבל מצ׳גזה עדכונים במייל על סדנאות וכתבות חדשות. (לא חובה.)</label>
      <input type="text" id="w_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="snote">הפרטים נשמרים רק כדי לחזור אליך. <a href="/privacy">מדיניות הפרטיות</a>. אפשר גם לכתוב ישירות אל <a href="mailto:info@chegaza.com">info@chegaza.com</a>.</p>
      <button type="submit" class="sbtn">שליחה</button><p id="wMsg" class="smsg" aria-live="polite"></p></form>`;
  }

  /* ---------- כתבה או רשומת טקס ---------- */
  function articleHtml(a, isDraft) {
    const c = ChContent.credit(a.art || {}), R = isRec(a) && a.record;
    return `${isDraft ? '<div class="draftbar">טיוטה: גלויה רק לך כשאת מחוברת לממשק העריכה. לא מפורסמת באתר.</div>' : ''}<a class="back" href="/">→ לעמוד הראשון</a>${R ? `<span class="kick">מאגר הכשפים והטקסים</span>${recBadges(R)}` : `<span class="kick">${esc(a.type)} · ${esc(a.category)}</span>`}
      <h1>${esc(a.title)}</h1>${a.sub || a.deck ? `<p class="deck">${esc(a.sub || a.deck)}</p>` : ''}${R && ChContent.terms(R.ingredients).length ? `<div class="ingrow ingtop" aria-label="מה צריך">${ChContent.terms(R.ingredients).map(t => iart(t)).join('')}</div>` : ''}${R ? recFacts(R) + recTags({ problems: R.problems }) + (REC_F.some(([k]) => R[k] && /^(לא ידוע|להשלמה)/.test(R[k])) ? `<a class="fillbtn" href="${U.fill(a)}">המנהג מוכר לך? אפשר לעזור להשלים את מה שחסר ←</a>` : '') : ''}
      ${colItems(a).length ? collageHtml(colItems(a), c) : a.art && a.art.img && !/^\s*\[\[\s*קולאז/.test(a.body || '') ? `<figure class="hero"><img src="${esc(a.art.img)}" alt="${esc(a.art.work || a.title)}">${capHtml(c, a.art.link)}</figure>` : ''}
      ${R ? `<div class="rcp">${recIngr(R)}<div><div class="bd">${bodyHtml(a)}</div>${recHtml(R)}</div></div>` : `<div class="bd">${bodyHtml(a)}</div>`}${R ? '<p class="sharebox">גרסה אחרת של המנהג הזה, או טקס אחר מהבית? <a href="/share">אפשר לספר לנו</a></p>' : ''}${a.tags ? `<p class="tags">${a.tags.split(',').map(t => t.trim()).filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}`;
  }

  /* ---------- מאגר הטקסים ומדורים ---------- */
  const NOTE = '<p class="rnote">הטקסים המופיעים באתר הם טקסים מתועדים עם מקור בדוק. כשפים שכללו פגיעה בבעלי חיים לא נכנסו למאגר צ׳גזה.</p>';
  const ritHead = (cur, title, deck, top) => `<a class="back" href="${top ? '/' : '/rituals'}">→ ${top ? 'לעמוד הראשון' : 'למאגר הטקסים'}</a><span class="kick">${top ? 'טקסים' : 'מאגר הכשפים והטקסים'}</span><h1>${esc(title)}</h1>${deck ? `<p class="deck">${deck}</p>` : ''}${NOTE}<nav class="idxnav" aria-label="דרכים לעיין במאגר">${[['rituals', '/rituals', 'כל הטקסים'], ['goals', '/rituals/goals', 'לפי מטרה'], ['ingredients', '/rituals/ingredients', 'לפי מרכיב']].map(([k, u, t]) => `<a href="${u}"${k === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
  const cards = list => `<div class="rcards">${list.map(recCard).join('')}</div>`;
  const RIT_DECK = 'טקסים, כשפים ומנהגים, כל אחד עם הסיבה שבגללה עשו אותו, מה צריך, איך עשו אותו ומאיפה התיעוד. <a href="/share">יש טקס במשפחה? אפשר לספר לנו</a>';
  const row = a => `<a class="arow" href="${link(a)}"><span class="at"><b>${esc(a.title)}</b><small>${esc(isRec(a) ? (a.record.community || '') : (a.deck || ''))}</small></span>${isRec(a) && a.record.cls ? `<span class="rcls">${esc(a.record.cls)}</span>` : ''}</a>`;
  function goalsHtml(D) { const idx = ChContent.ritualIndex(rituals(D), 'problems');
    return ritHead('goals', 'טקסים לפי מטרה', 'למה עשו את הטקס: המטרה או הבקשה, כפי שהיא מוגדרת במסורת שבה תועד.')
      + (idx.length ? idx.map(([t, list]) => `<h2><a class="tl" href="${U.goal(t)}">${esc(t)}</a><span class="tn">${list.length}</span></h2>${cards(list)}`).join('') : '<p class="anone">עוד אין רשומות שסווגו לפי מטרה.</p>'); }
  function ingredientsHtml(D) { const idx = ChContent.ritualIndex(rituals(D), 'ingredients'), groups = new Map();
    for (const e of idx) { const ch = (e[0].match(/[\p{L}]/u) || ['#'])[0].toUpperCase(); if (!groups.has(ch)) groups.set(ch, []); groups.get(ch).push(e); }
    return ritHead('ingredients', 'טקסים לפי מרכיב', 'צמחים, חומרים וחפצים שמופיעים בטקסים שבמאגר. לחיצה על מרכיב מציגה את כל הטקסים שבהם הוא מופיע.')
      + (idx.length ? `<div class="letters">${[...groups.keys()].map(l => `<a href="#L-${enc(l)}">${esc(l)}</a>`).join('')}</div>` + [...groups.entries()].map(([l, es]) => `<h2 id="L-${enc(l)}">${esc(l)}</h2><ul class="terms">${es.map(([t, list]) => `<li><a href="${U.ingredient(t)}">${iart(t)}${esc(t)}</a><span>${list.length}</span></li>`).join('')}</ul>`).join('') : '<p class="anone">עוד אין רשומות שסומנו בהן מרכיבים.</p>'); }
  // עמוד נושא: כל הטקסים של מטרה אחת או של מרכיב אחד
  const termTitle = (kind, t) => kind === 'goal' ? `${t}: טקסים ומנהגים` : `${t} בטקסים ובכישוף`;
  const termDeck = (kind, t, list) => { const reg = [...new Set(list.map(a => a.record.region).filter(Boolean))], n = list.length === 1 ? 'טקס מתועד אחד' : `${list.length} טקסים מתועדים`;
    return `${n} ${kind === 'goal' ? 'שהמטרה שלהם היא ' + t : 'שמופיע בהם המרכיב ' + t}${reg.length ? `. אזורי התיעוד: ${reg.slice(0, 6).join(', ')}` : ''}. לכל טקס מצורף המקור.`.replace('אחד שהמטרה שלהם', 'אחד שהמטרה שלו').replace('אחד שמופיע בהם', 'אחד שמופיע בו'); };
  function termHtml(D, kind, t, list) { const field = kind === 'goal' ? 'problems' : 'ingredients', rest = ChContent.ritualIndex(rituals(D), field).filter(([x]) => x !== t).sort((x, y) => y[1].length - x[1].length).slice(0, 10);
    return ritHead('', termTitle(kind, t), esc(termDeck(kind, t, list))) + cards(list)
      + (rest.length ? `<div class="rtags"><p><b>${kind === 'goal' ? 'מטרות נוספות' : 'מרכיבים נוספים'}</b>${rest.map(([x]) => `<a href="${kind === 'goal' ? U.goal(x) : U.ingredient(x)}">${esc(x)}</a>`).join('')}</p></div>` : ''); }
  const ritualsHtml = D => { const recs = rituals(D); return ritHead('rituals', 'מאגר הכשפים והטקסים', RIT_DECK, true) + cards(recs); };
  const topicList = (D, c) => published(D).filter(a => a.category === c);
  const topicHtml = (D, c) => `<a class="back" href="/">→ לעמוד הראשון</a><span class="kick">מדור</span><h1>${esc(c)}</h1><div class="arows">${topicList(D, c).map(row).join('') || '<p>עוד אין כתבות במדור הזה.</p>'}</div>`;
  const MISSING = '<a class="back" href="/">→ לעמוד הראשון</a><h1>העמוד לא נמצא</h1><p>אולי הכתבה עוד לא פורסמה, או שהכתובת השתנתה. אפשר להמשיך אל <a href="/rituals">מאגר הטקסים</a>.</p>';

  return { esc, U, route, slugOf, cleanSlug, termSlug, SLUGS, findItem, findTerm, findTopic, hasText, shown, merge, published, rituals, colItems, artBox, cr, link, isRec, REC_F, recNo, termUrl, recCard, iart, bodyHtml, homeHtml, workshopsHtml, ASK, articleHtml, ritHead, RIT_DECK, row, goalsHtml, ingredientsHtml, termTitle, termDeck, termHtml, ritualsHtml, topicList, topicHtml, MISSING };
})();
