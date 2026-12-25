// עמודים וקישורים שנבנים רק בשרת: עמוד לכל מונח במילון, לוח הירח, קישורים פנימיים ו־RSS.
import './site.js';
const R = globalThis.ChRender, C = globalThis.ChContent, A = globalThis.ChArtPage, M = globalThis.ChAstro, { esc, bare, U } = R;
const plain = s => String(s || '').replace(/\[\[[^\]]*\]\]/g, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/\{\d+\}/g, '').replace(/[[*#]/g, ' ');
// המשפט הראשון, ואם הוא קצר מדי גם השני
const first = s => { const p = String(s).match(/.*?[.?!](?=\s|$)/g) || [String(s)]; return (p[0].length < 40 && p[1] ? p[0] + p[1] : p[0]).trim(); };

/* ---------- מילון ---------- */
// נושאים משותפים, כדי שמכל מונח אפשר יהיה להמשיך למונחים קרובים
const GROUPS = {
  year: 'wheel samhain yule imbolc ostara beltane litha lughnasadh mabon walpurgis raunacht tkufa',
  moon: 'molad blue-moon esbat rosh-chodesh triple witching-hour hecate',
  wicca: 'wicca coven sabbat esbat athame book-of-shadows circle pentagram triple wheel',
  guard: 'evil-eye hamsa nazar kamea cornicello hagstone apotropaic shabba isiriq talisman segula witch-bottle',
  jewish: 'kabbalah golem dybbuk gematria ashmedai lilith shed ov terafim hashbaa incantation-bowl kamea segula seal-solomon abracadabra lachash mandrake',
  east: 'chegaza coffee bukhur bsisa henna zar jinn qarina hamsa shabba isiriq nazar',
  babel: 'maqlu kishuf pazuzu lamashtu incantation-bowl lilith hashbaa',
  greek: 'hecate circe medea pythia sibyl pgm curse-tablet',
  hunt: 'malleus salem benandanti familiar ointment sabbat broom cunning-folk witch-bottle hand-glory coven emuna-tfela',
  tell: 'tarot scrying runes coffee palmistry ouija seance pythia sibyl chegaza volva',
  occult: 'occult alchemy grimoire sigil ouroboros seal-solomon pentagram sympathetic abracadabra kabbalah talisman',
  world: 'shaman vodou curandera babayaga volva changeling ladder indulko cunning-folk runes'
};
for (const k in GROUPS) GROUPS[k] = GROUPS[k].split(' ');
const TOPIC_G = { 'כישוף ומאגיה': ['wicca', 'occult'], 'פולקלור ומסורות': ['world', 'east'], 'נשים והיסטוריה': ['hunt', 'greek'], 'סמלים וקמעות': ['guard'] };
// איך שואלים על המונח. מה שלא כאן: ״מה זה״
const ASK = { lilith: 'מי זאת', hecate: 'מי זאת', circe: 'מי זאת', medea: 'מי זאת', lamashtu: 'מי זאת', babayaga: 'מי זאת', triple: 'מי זאת', qarina: 'מי זאת', pythia: 'מי הייתה', sibyl: 'מי הייתה', volva: 'מי הייתה', chegaza: 'מה זאת', ov: 'מי זאת', ashmedai: 'מי זה', pazuzu: 'מי זה',
  benandanti: 'מי היו', 'cunning-folk': 'מי היו', runes: 'מה הן', terafim: 'מה הם', mandrake: 'מה הם', pgm: 'מה הם', salem: 'מה היו' };
const SHORT = { chegaza: 'צ׳גזה', benandanti: 'הבננדנטי', 'cunning-folk': 'הקאנינג פולק', pythia: 'הפיתיה', sibyl: 'הסיבילה', volva: 'הוולווה', qarina: 'הקרינה', pgm: 'הפפירוסים המאגיים' };
const G = () => globalThis.ChGlossary, byId = id => G().find(g => g.id === id);
export const findGloss = id => byId(String(id).toLowerCase());
const question = g => `${ASK[g.id] || 'מה זה'} ${SHORT[g.id] || bare(g.t)}`;

// מילים שיש להן גם מובן יומיומי בעברית לא הופכות לקישור
const PLAIN = new Set(['shed', 'tkufa', 'kabbalah', 'lachash', 'kishuf', 'broom', 'shabba', 'qarina', 'golem', 'henna', 'chegaza', 'circle', 'familiar', 'yule', 'zar', 'medea', 'indulko', 'emuna-tfela', 'ov']);
const MORE_T = { kamea: ['קמעות', 'קמיע'], segula: ['סגולות'], hamsa: ['חמסות'], talisman: ['טליסמנים'], grimoire: ['גרימוארים'], hashbaa: ['השבעות'], runes: [], 'incantation-bowl': ['קערות השבעה', 'קערות ההשבעה'], jinn: ['ג׳ינים'], shaman: ['שמאנים'], 'evil-eye': ['עין רעה'] };
const rx = {};
const reOf = g => rx[g.id] || (rx[g.id] = new RegExp(`(^|[^א-ת״׳])([ושהבלמכ]{0,2})(${[bare(g.t), ...(MORE_T[g.id] || [])].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![א-ת׳])`));
const says = (g, s) => !PLAIN.has(g.id) && reOf(g).test(s);

// קישור למונח בפעם הראשונה שהוא מופיע בטקסט הרץ. לא בכותרות, לא בתוך קישור, לא במקורות
export function linkTerms(html, { skip = '', max = 7 } = {}) {
  const end = html.search(/<h2[^>]*>\s*מקורות/), body = end < 0 ? html : html.slice(0, end), tail = end < 0 ? '' : html.slice(end);
  const used = new Set([skip]); for (const m of body.matchAll(/href="\/glossary[/#]([\w-]+)"/g)) used.add(m[1]);
  let off = 0, run = 0, n = 0;
  const out = body.split(/(<[^>]+>)/).map(p => {
    if (p[0] === '<') { const m = /^<(\/?)(a|h1|h2|h3|figure|figcaption|blockquote|aside|sup|p|li)\b/.exec(p); if (m) { const d = m[1] ? -1 : 1; if (m[2] === 'p' || m[2] === 'li') run += d; else off += d; } return p; }
    if (off || !run || n >= max) return p;
    // מסמנים קודם ומחליפים בסוף, כדי שמונח לא ייכנס לתוך קישור של מונח אחר
    const hold = [];
    for (const g of G()) { if (n >= max) break; if (used.has(g.id) || PLAIN.has(g.id)) continue;
      const q = p.replace(reOf(g), (m, a, b, t) => { hold.push(`<a class="gt" href="${U.gloss(g)}">${b}${t}</a>`); return `${a}\u0001${hold.length - 1}\u0002`; });
      if (q !== p) { p = q; used.add(g.id); n++; } }
    return p.replace(/\u0001(\d+)\u0002/g, (m, i) => hold[i]);
  }).join('');
  return out + tail;
}

const row = (u, t, d) => `<li><a href="${esc(u)}"><b>${esc(t)}</b><span>${esc(d || '')}</span></a></li>`;
const list = rows => `<ul class="tlist">${rows.join('')}</ul>`;
function near(g) {
  const txt = x => bare(x.d + ' ' + (x.x || '')), mine = txt(g), score = new Map(), add = (id, n) => { if (id !== g.id && byId(id)) score.set(id, (score.get(id) || 0) + n); };
  for (const o of G()) { if (says(o, mine)) add(o.id, 5); if (says(g, txt(o))) add(o.id, 3); }
  for (const l of Object.values(GROUPS)) { const i = l.indexOf(g.id); if (i > -1) l.forEach((id, j) => add(id, 2 - Math.abs(i - j) / 20)); }
  return [...score].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => byId(id));
}
function mentions(g, D) {
  if (PLAIN.has(g.id)) return [];
  const pub = R.published(D), out = [], own = new Set((g.more || []).map(m => m[1]));
  for (const a of pub.filter(a => !R.isRec(a))) if (says(g, plain(a.body))) out.push([R.link(a), a.title, a.deck]);
  for (const a of pub.filter(R.isRec)) if (says(g, plain([a.title, a.deck, a.body, a.record.purpose].join(' ')).split('מקורות')[0])) out.push([R.link(a), a.title, a.deck]);
  for (const w of A.pages()) if (says(g, plain([w.titleHe, w.headline, ...(w.intro || []), ...(w.details || []).flatMap(d => [d.seen, d.context, d.magic]), w.insight].join(' ')))) out.push([U.work(w.slug), w.headline, `${w.titleHe}, ${w.artist}, ${w.year}`]);
  return out.filter(([u]) => !own.has(u)).slice(0, 6);
}
export function termPage(g, D) {
  const url = U.gloss(g), q = question(g), own = (g.more || []).map(([t, u]) => row(u, t, '')), here = [...own, ...mentions(g, D).map(x => row(...x))];
  const body = `<a class="back" href="/glossary">למילון המונחים</a><h1>${esc(g.t)}${g.o ? `<bdi>${esc(g.o)}</bdi>` : ''}</h1>
    <p class="tdef">${esc(g.d)}</p>${R.gFig(g).replace(' loading="lazy"', '')}<div class="bd">${g.x ? linkTerms(`<p>${esc(g.x)}</p>`, { skip: g.id, max: 5 }) : ''}</div>${R.gRefs(g)}
    ${here.length ? `<h2>עוד על זה בצ׳גזה</h2>${list(here)}` : ''}<h2>מונחים קרובים</h2>${list(near(g).map(o => row(U.gloss(o), o.t, first(o.d))))}`;
  return { url, q, title: `${q}? ${g.o && /^[\x20-\u024F’]+$/.test(g.o) && g.o.length < 16 ? `(${g.o}) ` : ''}פירוש, רקע ומקורות · צ׳גזה`, body, desc: g.d + ' ' + (g.x || ''), img: g.img ? R.gUrl(g) : '' };
}
export const topicTerms = c => { const ids = [...new Set((TOPIC_G[c] || []).flatMap(k => GROUPS[k]))].map(byId).filter(Boolean).slice(0, 14); return ids.length ? `<h2>מהמילון</h2>${list(ids.map(g => row(U.gloss(g), g.t, first(g.d))))}` : ''; };

/* ---------- טקסים קרובים ---------- */
export function relatedRituals(a, D) {
  const p = new Set(C.terms(a.record.problems)), i = new Set(C.terms(a.record.ingredients));
  const L = R.rituals(D).filter(x => x.id !== a.id).map(x => [x, C.terms(x.record.problems).filter(t => p.has(t)).length * 2 + C.terms(x.record.ingredients).filter(t => i.has(t)).length * 1.5 + (x.record.region && x.record.region === a.record.region ? 1 : 0)])
    .filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 3).map(x => x[0]);
  return L.length ? `<section class="relr"><h2>טקסים קרובים</h2><div class="rcards">${L.map(R.recCard).join('')}</div></section>` : '';
}

/* ---------- הירח ---------- */
const TZ = 'Asia/Jerusalem', DAY = 86400000;
const fmt = (d, o) => d.toLocaleString('he-IL', { timeZone: TZ, ...o });
const dDay = d => fmt(d, { day: 'numeric', month: 'long' }), dFull = d => fmt(d, { day: 'numeric', month: 'long', year: 'numeric' }), dWeek = d => fmt(d, { weekday: 'long' }), dTime = d => fmt(d, { hour: '2-digit', minute: '2-digit' });
const dHeb = d => d.toLocaleDateString('he-IL-u-ca-hebrew', { timeZone: TZ, day: 'numeric', month: 'long' });
const yearIn = d => +d.toLocaleDateString('en-CA', { timeZone: TZ, year: 'numeric' });
function events(from, to) {
  const out = []; let t = from.getTime();
  for (const kind of ['nextNew', 'nextFull']) for (t = from.getTime(); ;) { const d = M.phases(new Date(t))[kind]; if (d.getTime() > to.getTime()) break; out.push({ kind: kind === 'nextNew' ? 'new' : 'full', d: new Date(Math.round(d.getTime() / 60000) * 60000) }); t = d.getTime() + DAY; }
  return out.sort((a, b) => a.d - b.d);
}
const yearEvents = y => events(new Date(Date.UTC(y, 0, 1) - DAY), new Date(Date.UTC(y + 1, 0, 1) + DAY)).filter(e => yearIn(e.d) === y);
export const moonYears = (now = new Date()) => { const y = yearIn(now); return [y, y + 1]; };
export const okYear = y => y >= 2026 && y <= 2035;
const table = (ev, now, year) => `<table class="mt"><thead><tr><th scope="col">תאריך</th><th scope="col">יום</th><th scope="col">שעה</th><th scope="col">תאריך עברי</th></tr></thead><tbody>${ev.map(e => `<tr${e.d < now ? ' class="past"' : ''}><td><time datetime="${e.d.toISOString()}">${(year ? dFull : dDay)(e.d)}</time></td><td>${dWeek(e.d).replace('יום ', '')}</td><td>${dTime(e.d)}</td><td>${dHeb(e.d)}</td></tr>`).join('')}</tbody></table>`;
const HOW = '<p>השעות הן לפי שעון ישראל, כולל שעון קיץ. הן מחושבות באתר לפי ז׳אן מיוס, Astronomical Algorithms, ונבדקו מול <a href="https://aa.usno.navy.mil/calculated/moon/phases?year=2027" target="_blank" rel="noopener">לוח מופעי הירח של מצפה הכוכבים הימי של ארצות הברית</a>. התאריך העברי הוא זה של שעות היום. אחרי השקיעה מתחיל היום העברי הבא.</p>';
const moonRituals = D => R.rituals(D).filter(a => /(^|[^א-ת])[הבל]?(ירח|מולד)(?![א-ת])|ראש חודש/.test(plain([a.title, a.deck, a.record.when, String(a.body).split('## מקורות')[0]].join(' ')).replace(/חג המולד/g, '')));
const moonMore = D => { const r = moonRituals(D).slice(0, 6), t = ['molad', 'rosh-chodesh', 'blue-moon', 'esbat', 'triple'].map(byId).filter(Boolean);
  return `${r.length ? `<h2>טקסים לפי הירח</h2>${list(r.map(a => row(R.link(a), a.title, a.deck)))}` : ''}<h2>מונחים קרובים</h2>${list(t.map(g => row(U.gloss(g), g.t, first(g.d))))}`; };
export function moonPage(D, now = new Date()) {
  const ph = M.phases(now), pct = Math.round(M.illumination(now)), age = (now - ph.prevNew) / DAY, up = age < 14.77, ev = events(now, new Date(now.getTime() + 190 * DAY)), nf = ev.find(e => e.kind === 'full'), nn = ev.find(e => e.kind === 'new'), ys = moonYears(now);
  const name = pct < 2 ? 'במולד' : pct > 98 ? 'מלא' : up ? 'מתמלא' : 'מתמעט', at = e => `ב${dWeek(e.d)}, ${dFull(e.d)}, בשעה ${dTime(e.d)}`;
  return { url: '/moon', title: 'ירח מלא ומולד הירח: התאריכים הקרובים והירח היום · צ׳גזה', share: 'הירח היום, הירח המלא הבא והמולד הבא',
    desc: `מתי הירח המלא הבא? ${dFull(nf.d)}, ${dTime(nf.d)}. מולד הירח הבא: ${dFull(nn.d)}, ${dTime(nn.d)}. שעון ישראל, עם תאריך עברי.`,
    body: `<h1>הירח היום</h1><p class="mnow">הירח ${name}, ו־${pct}% ממנו מוארים. זה יום ${Math.floor(age) + 1} במחזור.</p>
      <h2>מתי הירח המלא הבא?</h2><p class="tdef">${at(nf)}.</p><h2>מתי מולד הירח הבא?</h2><p class="tdef">${at(nn)}.</p>
      <h2>הירחים המלאים הקרובים</h2>${table(ev.filter(e => e.kind === 'full'), now, true)}<h2>המולדות הקרובים</h2>${table(ev.filter(e => e.kind === 'new'), now, true)}
      <p class="mlinks">${ys.map(y => `<a href="/moon/${y}">לוח הירח המלא של ${y}</a>`).join('')}</p>
      <h2>מולד בשמיים ומולד בלוח</h2><div class="bd"><p>המולד שכאן הוא הרגע שבו הירח נמצא בין כדור הארץ לשמש, ולכן לא רואים אותו. הלוח העברי משתמש במולד ממוצע, ולכן השעה שמכריזים עליה בבית הכנסת יכולה להיות שונה בכמה שעות, וראש חודש לא תמיד חל ביום המולד.</p>${HOW}</div>${moonMore(D)}` };
}
export function moonYear(y, D, now = new Date()) {
  const ev = yearEvents(y), full = ev.filter(e => e.kind === 'full'), nw = ev.filter(e => e.kind === 'new'), others = [y - 1, y + 1].filter(x => okYear(x) && x <= yearIn(now) + 1);
  return { url: '/moon/' + y, noindex: !moonYears(now).includes(y), title: `ירח מלא ${y} ומולד הירח ${y}: כל התאריכים, שעון ישראל · צ׳גזה`, share: `לוח הירח של ${y}`,
    desc: `כל הירחים המלאים והמולדות של ${y} לפי שעון ישראל, עם שעה ותאריך עברי. הראשון: ירח מלא ב־${dFull(full[0].d)}. אפשר להוסיף הכול ליומן.`,
    body: `<a class="back" href="/moon">הירח היום</a><h1>לוח הירח ${y}</h1><p class="tdef">ב־${y} יש ${full.length} ירחים מלאים ו־${nw.length} מולדות. כל השעות לפי שעון ישראל.</p>
      <p class="mlinks"><a href="/moon/${y}.ics" download>להוסיף את כל התאריכים ליומן</a>${others.map(x => `<a href="/moon/${x}">לוח הירח ${x}</a>`).join('')}</p>
      <h2>ירח מלא ${y}</h2>${table(full, now)}<h2>מולד הירח ${y}</h2>${table(nw, now)}
      <h2>איך חושבו השעות</h2><div class="bd">${HOW}</div>${moonMore(D)}` };
}
export function moonIcs(y) {
  const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chegaza//Moon//HE', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:לוח הירח ${y}`,
    ...yearEvents(y).flatMap(e => ['BEGIN:VEVENT', `UID:${e.kind}-${z(e.d)}@chegaza.com`, `DTSTAMP:${y}0101T000000Z`, `DTSTART:${z(e.d)}`, 'DURATION:PT15M', 'TRANSP:TRANSPARENT', `SUMMARY:${e.kind === 'full' ? 'ירח מלא' : 'מולד הירח'}`, `URL:https://chegaza.com/moon/${y}`, 'END:VEVENT']), 'END:VCALENDAR', ''].join('\r\n');
}

/* ---------- RSS ---------- */
export function feed(D, site) {
  const L = R.published(D).slice(0, 40);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>צ׳גזה</title><link>${site}/</link><description>מגזין מיסטיקה, כישוף ומגיה</description><language>he</language><atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>\n${L.map(a => `<item><title>${esc(a.title)}</title><link>${esc(site + R.link(a))}</link><guid isPermaLink="true">${esc(site + R.link(a))}</guid><pubDate>${new Date(a.date).toUTCString()}</pubDate><description>${esc(a.deck || '')}</description></item>`).join('\n')}\n</channel></rss>\n`;
}
