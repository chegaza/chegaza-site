// מדור האמנות: עמוד המדור (/?art) ועמוד יצירה (/?art=slug). הנתונים ב־art/works.js.
window.ChArtPage = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TOPICS = ['מכשפות וכישוף', 'טקסים ופולקלור', 'חיזוי עתידות', 'אלכימיה', 'קמעות והגנה', 'אסטרולוגיה וגרמי שמיים', 'צמחים ושיקויים', 'מיתולוגיה', 'כתבי יד מאגיים', 'מאגיה בתרבויות העולם'];
  const LIVE = typeof location === 'undefined' || /^(www\.)?chegaza\.com$/.test(location.hostname);
  // טיוטות לא מוצגות באתר החי בשום מקרה, רק בתצוגה המקדימה
  const visible = list => (list || []).filter(w => w.status === 'published' || !LIVE);
  const ref = t => esc(t).replace(/\{(\d+)\}/g, (m, n) => `<sup class="aref"><a href="#src-${n}" aria-label="מקור ${n}">${n}</a></sup>`);
  const url = w => '/artwork/' + encodeURIComponent(w.slug);
  const creditLine = w => [w.titleHe, w.artist, w.year].filter(Boolean).join(', ');
  // חיתוך מהקובץ המקורי: מיכל בגודל הפרט, והתמונה המלאה ממוקמת בתוכו. בלי עיבוד ובלי השלמה.
  const lab = (w, k, d) => (w.labels && k in w.labels) ? w.labels[k] : d;
  const lb = (w, k, d) => { const v = lab(w, k, d); return v ? `<b>${esc(v)}</b> ` : ''; };
  const crop = (w, d, i, lazy) => { const [x, y, cw, ch] = d.rect, r = (cw * w.img.w) / (ch * w.img.h);
    return `<button type="button" class="acrop" data-zoom="${i}" style="aspect-ratio:${r.toFixed(4)}" aria-label="הגדלה: ${esc(d.title)}"><img src="${esc(w.img.full)}" alt="${esc(d.title)}: ${esc(d.seen.replace(/\{\d+\}/g, ''))}"${lazy ? ' loading="lazy"' : ''} decoding="async" style="width:${(100 / cw).toFixed(3)}%;left:${(-x / cw * 100).toFixed(3)}%;top:${(-y / ch * 100).toFixed(3)}%"></button>`; };
  const meta = (w) => [
    ['שם היצירה', `${esc(w.titleHe)} <span lang="en" dir="ltr">(${esc(w.titleOrig)})</span>`],
    ['אמן', `${esc(w.artist)}${w.artistOrig ? ` <span lang="en" dir="ltr">${esc(w.artistOrig)}</span>` : ''}${w.artistDates ? ` (<bdi dir="ltr">${esc(w.artistDates)}</bdi>)` : ''}`],
    ['שנה', esc(w.year).replace(/\d+–\d+/g, m => `<bdi dir="ltr">${m}</bdi>`)], ['טכניקה', esc(w.technique)], ['מידות', esc(w.dims)],
    ['אוסף', `${esc(w.collection)}${w.accession ? `, מס׳ <bdi>${esc(w.accession)}</bdi>` : ''}${w.creditLine ? `. ${esc(w.creditLine)}` : ''}`],
    ['רישיון', `${w.licenseUrl ? `<a href="${esc(w.licenseUrl)}" target="_blank" rel="noopener">${esc(w.license)}</a>` : esc(w.license)}`],
    ['קובץ', w.fileUrl ? `<a href="${esc(w.fileUrl)}" target="_blank" rel="noopener">${esc(w.fileSource || 'למקור')}</a>` : '']
  ].filter(([, v]) => v && v.replace(/<[^>]+>/g, '').trim());

  function zoom(html, cap) {
    const box = document.createElement('div'); box.className = 'zbox azb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'תמונה מוגדלת');
    box.innerHTML = `<button type="button" aria-label="סגירה">×</button>${html}<p></p>`; box.querySelector('p').textContent = cap || '';
    const close = () => { box.remove(); document.removeEventListener('keydown', k); }, k = e => { if (e.key === 'Escape') close(); };
    box.addEventListener('click', close); document.addEventListener('keydown', k); document.body.append(box); box.querySelector('button').focus();
  }

  const DECK = 'יצירות על כישוף, מאגיה ופולקלור מתקופות ומתרבויות שונות, עם הסיפור, השאלות והמקורות של כל אחת.';
  // הקיר: תמונות צמודות מקצה לקצה, ועל כל אחת פס דק עם הקרדיט. לחיצה מובילה לעמוד היצירה.
  const wallWorks = works => [...works, ...(window.ChArtWall || [])];
  const ltr = h => h.replace(/\d+–\d+/g, m => `<bdi dir="ltr">${m}</bdi>`);
  const strip = w => `<span class="astrip"><em>${esc(w.hook || w.headline)}</em><b>${esc(w.titleHe)}</b><span>${ltr(esc([w.artist, w.year].filter(Boolean).join(', ')))}</span><small>${esc(w.collection)} · ${esc(w.license.replace(/ \(.*\)/, ''))}</small></span>`;
  // כל יצירה מופיעה שלמה, בלי חיתוך: היצירות מתחלקות לשורות מאוזנות, וכל שורה ממלאת את הרוחב בגובה אחיד.
  function rowsOf(list) {
    const r = list.map(w => w.img.w / w.img.h), sum = [0]; r.forEach(x => sum.push(sum[sum.length - 1] + x));
    const n = list.length, k = Math.max(1, Math.min(n, Math.round(sum[n] / 3.3))), best = [[0]], cut = [[]];
    for (let j = 1; j <= k; j++) { best[j] = []; cut[j] = []; for (let i = j; i <= n; i++) { best[j][i] = Infinity;
      for (let t = j - 1; t < i; t++) { const c = Math.max(best[j - 1][t] === undefined ? Infinity : best[j - 1][t], sum[i] - sum[t]); if (c < best[j][i]) { best[j][i] = c; cut[j][i] = t; } } } }
    const w = []; for (let j = k, i = n; j > 0; j--) { const t = cut[j][i]; for (let x = t; x < i; x++) w[x] = r[x] / (sum[i] - sum[t]) * 100; i = t; }
    return w;
  }
  function wall(list) {
    const width = rowsOf(list);
    return `<div class="awall">${list.map((w, i) => { const tile = w.img.tile || w.img.web.replace(/\/\d+px-/, '/500px-'), big = w.wide ? 1280 : /\/1280px-/.test(w.img.web) ? 1280 : Math.min(960, w.img.w);
      return `<a href="${url(w)}" style="--w:${(Math.floor(width[i] * 1000) / 1000).toFixed(3)}%;--r:${(w.img.w / w.img.h).toFixed(5)}"><img src="${esc(w.img.web)}" srcset="${esc(tile)} 500w, ${esc(w.img.web)} ${big}w" sizes="(max-width:700px) 100vw, ${Math.ceil(width[i])}vw" width="${w.img.w}" height="${w.img.h}" alt=""${i > 4 ? ' loading="lazy"' : ''} decoding="async">${strip(w)}</a>`; }).join('')}</div>`;
  }
  const wallHtml = (works, limit) => wall(wallWorks(works).slice(0, limit || undefined));
  const indexHtml = list => `<div class="artwrap"><h1 class="vh">אמנות</h1>${wallHtml(list)}</div>`;
  function index(host, works) { document.title = 'אמנות · צ׳גזה'; host.innerHTML = indexHtml(visible(works)); }
  // עמוד קצר ליצירה מהקיר: התמונה, הקרדיט, הסיפור והמקורות, ואחריהם עוד חמש יצירות
  function shortHtml(w, works) {
    const all = wallWorks(works), at = all.findIndex(x => x.slug === w.slug), more = [...all.slice(at + 1), ...all.slice(0, at)].filter(x => !x.wide).slice(0, 5);
    return `<div class="artwrap"><header class="ah"><h1>${esc(w.headline)}</h1></header>
      <figure class="awork"><div class="aimg" style="--ar:${(w.img.w / w.img.h).toFixed(4)}"><img src="${esc(w.img.full)}" width="${w.img.w}" height="${w.img.h}" alt="${esc(w.alt)}" data-zoom="full" fetchpriority="high"></div>
      <figcaption><dl class="acredit">${meta(w).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></figcaption></figure>
      <div class="atext">${w.intro.map(p => `<p>${ref(p)}</p>`).join('')}</div>
      <section class="atext asrc"><h2>מקורות</h2><ol>${w.sources.map((s, i) => `<li id="src-${i + 1}"><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ol></section>
      <section class="amoreart"><h2>עוד יצירות</h2>${wall(more)}</section></div>`;
  }

  // גוף העמוד כטקסט, משותף לדפדפן ולשרת
  function workHtml(w, all, articles) {
    if (!w.details) return shortHtml(w, all);
    const cap = `פרט מתוך ${w.titleHe}, ${w.artist}, ${w.year}`;
    const rel = (w.related || []).map(s => all.find(x => x.slug === s)).filter(Boolean).slice(0, 3);
    const arts = (articles || []).filter(a => a.type !== 'רשומת ארכיון' && /אמנות|כישוף/.test(a.category || '')).slice(0, 3);
    return `<div class="artwrap">${w.status !== 'published' ? '<div class="draftbar">טיוטה לבדיקה. היא מוצגת רק בתצוגה המקדימה, לא באתר החי.</div>' : ''}
      <header class="ah"><h1>${esc(w.headline)}</h1></header>
      <figure class="awork" id="awork"><div class="aimg" style="--ar:${(w.img.w / w.img.h).toFixed(4)}"><img src="${esc(w.img.web)}" width="${w.img.w}" height="${w.img.h}" alt="${esc(w.alt)}" data-zoom="full">
        ${w.details.map((d, i) => `<a class="adot" href="#d${i + 1}" style="left:${((d.rect[0] + d.rect[2] / 2) * 100).toFixed(2)}%;top:${((d.rect[1] + d.rect[3] / 2) * 100).toFixed(2)}%" aria-label="פרט ${i + 1}: ${esc(d.title)}">${i + 1}</a>`).join('')}</div>
        <figcaption><dl class="acredit">${meta(w).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></figcaption></figure>
      <button type="button" class="alook" aria-pressed="false" aria-controls="awork">להתבונן מקרוב</button>
      <div class="atext">${w.intro.map(p => `<p>${ref(p)}</p>`).join('')}</div>
      <section class="anat"><h2>אנטומיה של היצירה</h2>
      ${w.details.map((d, i) => `<article class="adet" id="d${i + 1}"><figure class="az">${crop(w, d, i, i > 0)}<figcaption>${esc(cap)}</figcaption></figure>
        <div class="adtx"><span class="anum">${i + 1}</span><h3>${esc(d.title)}</h3><span class="akt">${esc(d.kt)}</span>
        <p>${lb(w,'seen','מה רואים.')}${ref(d.seen)}</p><p>${lb(w,'context','ההקשר.')}${ref(d.context)}</p>${d.magic ? `<p>${lb(w,'magic','הקשר למאגיה.')}${ref(d.magic)}</p>` : ''}
        <a class="aback" href="#awork">↑ חזרה ליצירה</a></div></article>`).join('')}</section>
      <div class="atext ains"><h2>${esc(lab(w,'insight','מה נשאר אחרי ההתבוננות'))}</h2><p>${ref(w.insight)}</p></div>
      <section class="atext asrc"><h2>מקורות</h2><ol>${w.sources.map((s, i) => `<li id="src-${i + 1}">${s.u ? `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>` : esc(s.t)}</li>`).join('')}</ol>
      <p class="akey">סוגי הידע בפרטים: פרקטיקה מתועדת, דימוי אמנותי, סמל דתי, מסורת ספרותית, פרשנות מחקרית.</p></section>
      ${w.status !== 'published' && w.verify ? `<aside class="averify"><h2>לבדיקה לפני פרסום</h2><ul>${Object.values(w.verify).map(v => `<li>${esc(v)}</li>`).join('')}</ul></aside>` : ''}
      </div>${ChRender.nextHtml({ articles: articles || [] }, w.slug)}`;
  }
  function work(host, works, slug, articles) {
    const all = visible(works), w = wallWorks(all).find(x => x.slug === slug);
    if (!w) { host.innerHTML = '<a class="back" href="/art">למדור האמנות</a><p>היצירה לא נמצאה, או שעוד לא פורסמה.</p>'; return; }
    document.title = `${w.titleHe}, ${w.artist} · אמנות · צ׳גזה`;
    const md = document.querySelector('meta[name="description"]'); if (md && w.seo) md.setAttribute('content', w.seo);
    const cap = `פרט מתוך ${w.titleHe}, ${w.artist}, ${w.year}`;
    host.innerHTML = workHtml(w, all, articles);
    const fig = host.querySelector('#awork'), btn = host.querySelector('.alook');
    if (btn) btn.addEventListener('click', () => { const on = !fig.classList.contains('look'); fig.classList.toggle('look', on); btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? 'להסתיר את המספרים' : 'להתבונן מקרוב'; if (on) fig.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    host.addEventListener('click', e => {
      const z = e.target.closest('[data-zoom]'); if (!z) return;
      if (z.dataset.zoom === 'full') { zoom(`<img src="${esc(w.img.full)}" alt="${esc(w.alt)}">`, creditLine(w)); return; }
      const d = w.details[+z.dataset.zoom], [x, y, cw, ch] = d.rect, r = (cw * w.img.w) / (ch * w.img.h);
      zoom(`<div class="acrop zbig" style="aspect-ratio:${r.toFixed(4)};width:min(94vw,calc((100vh - 110px) * ${r.toFixed(4)}))"><img src="${esc(w.img.full)}" alt="${esc(d.title)}" style="width:${(100 / cw).toFixed(3)}%;left:${(-x / cw * 100).toFixed(3)}%;top:${(-y / ch * 100).toFixed(3)}%"></div>`, `${d.title}. ${cap}`);
    });
  }
  return { pages: () => wallWorks((window.ChArtWorks || []).filter(w => w.status === 'published')), index, wallHtml, work, workHtml, indexHtml, creditLine, DECK, works: () => window.ChArtWorks || [], published: () => (window.ChArtWorks || []).filter(w => w.status === 'published') };
})();

// השוואת תצוגות: קיים רק בענף ההשוואה, לא מיועד לאתר החי
if (typeof document !== 'undefined' && document.addEventListener) {
  const V = [['1', 'טקסט על היצירה'], ['2', 'טקסט מתחת ליצירה']];
  const set = v => { const w = document.querySelector('.artp .awall'); if (!w) return; w.classList.toggle('under', v === '2'); document.querySelectorAll('.vsw button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); };
  const init = () => { if (!/^\/art\/?$/.test(location.pathname) || document.querySelector('.vsw')) return;
    const n = document.createElement('div'); n.className = 'vsw'; n.setAttribute('role', 'group'); n.setAttribute('aria-label', 'אפשרויות תצוגה');
    n.innerHTML = V.map(([k, t]) => `<button type="button" data-v="${k}">${t}</button>`).join('');
    n.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { set(b.dataset.v); history.replaceState(null, '', '/art?text=' + b.dataset.v); } });
    document.body.append(n); set(new URLSearchParams(location.search).get('text') === '2' ? '2' : '1'); };
  window.addEventListener('load', () => setTimeout(init, 300));
}
