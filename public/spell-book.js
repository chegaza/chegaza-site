// ספר הכשפים: ספר תלת־ממדי שמדפדפים בו מימין לשמאל. הדף מחולק לרצועות, ולכן הוא מתעקל כמו נייר.
// הכריכה: צילום של כריכת עור אמיתית. דפי המעטפת: נייר שיש אמיתי. בלי איורים.
window.ChBook = (() => {
  const esc = s => ChRender.esc(s), N = 12;
  const GOALS = ['אהבה וזוגיות', 'ניבוי וחלומות', 'מזל', 'פרנסה ושפע', 'הגנה מעין הרע', 'הסרת כישוף', 'בריאות וריפוי', 'פריון, הריון ולידה', 'הגנה מסכנות בדרך', 'הגנה על הבית', 'מוות ואבל'];
  const goal = a => ChContent.terms(a.record.problems)[0] || '';
  const short = t => t.split(/:| ל(?=הגנ|הסר|ניבוי|גילוי|הגשמת|ריפוי|פרנס|הרחק|זימון|החזרת|שמירה|משיכת|הודעה)/)[0].trim();
  const plain = s => String(s).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');
  let recs = [], html = [], first = 5;
  function spell(a, i) {
    const r = a.record, b = String(a.body || ''), sec = (b.split(/^## (?:איך עושים|אופן הביצוע)\s*$/m)[1] || '').split(/^## /m)[0];
    const steps = [...sec.matchAll(/^\d+\.\s+(.+)$/gm)].map(m => plain(m[1])), box = [...b.matchAll(/\[\[מסגרת:\s*([^\]]+)\]\]/g)].map(m => plain(m[1]).split(';;').map(x => x.trim()));
    const ing = ChContent.terms(r.ingredients), sub = a.title.includes(':') ? a.title.split(':').slice(1).join(':').trim() : a.title.slice(short(a.title).length).trim();
    return `<div class="bp-in"><header class="bp-h"><span>${esc(goal(a))}</span><span>${esc(r.region || r.community || '')}</span></header>
      <h2>${esc(short(a.title))}</h2>${sub ? `<p class="bp-sub">${esc(sub)}</p>` : ''}
      ${ing.length ? `<p class="bp-ing"><b>מה צריך</b> ${esc(ing.join(', '))}</p>` : ''}
      ${steps.length ? `<ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : `<p class="bp-d">${esc(a.deck)}</p>`}
      ${box.map(x => `<p class="bp-box"><b>${esc(x[0])}</b> ${esc(x.slice(1).join(' '))}</p>`).join('')}
      <div class="bp-f"><a href="${ChRender.link(a)}">לטקס המלא ולמקור</a><i>${i + 1}</i></div></div>`;
  }
  function pages() {
    const half = Math.ceil(recs.length / 2), toc = (list, from, h) => `<div class="bp-in toc">${h ? '<h2>מה יש בספר</h2>' : ''}<ul>${list.map((a, i) => `<li><button type="button" data-go="${from + i}"><span>${esc(short(a.title))}</span><u></u><i>${from + i + 1}</i></button></li>`).join('')}</ul></div>`;
    const P = [
      { c: 'cov', h: '<div class="cv"><small>צ׳גזה</small><strong>ספר<br>הכשפים</strong><em>לפתיחה</em></div>' }, { c: 'mar', h: '' },
      { c: 'pg', h: `<div class="bp-in ttl"><p>ספר</p><h2>הכשפים<br>והטקסים</h2><p>${recs.length} כשפים, טקסים ומנהגים מתועדים,<br>מסקוטלנד עד אוזבקיסטן</p><p class="ttl-b">צ׳גזה</p></div>` },
      { c: 'pg', h: toc(recs.slice(0, half), 0, true) }, { c: 'pg', h: toc(recs.slice(half), half, false) },
      ...recs.map((a, i) => ({ c: 'pg', h: spell(a, i) }))];
    if (P.length % 2) P.push({ c: 'pg', h: '<div class="bp-in"></div>' });
    P[P.length - 1].h.includes('bp-f') || P.pop();
    P.push({ c: 'pg', h: '<div class="bp-in ttl"><p>הדף הזה ריק</p><h2>יש כשף<br>במשפחה?</h2><p>הדפים הבאים מחכים לטקסים שלכם.</p><p><a href="/share">לספר לנו על טקס</a></p></div>' });
    if (P.length % 2 === 0) P.push({ c: 'pg', h: '<div class="bp-in"></div>' });
    P.push({ c: 'mar', h: '' }, { c: 'mar', h: '' }, { c: 'cov back', h: '' });
    return P;
  }
  function mount(host, list) {
    if (!list.length) return;
    recs = [...list].sort((x, y) => (GOALS.indexOf(goal(x)) + 99) % 99 - (GOALS.indexOf(goal(y)) + 99) % 99 || x.title.localeCompare(y.title, 'he'));
    html = pages();
    const root = document.createElement('section'); root.className = 'sb'; root.setAttribute('aria-label', 'ספר הכשפים');
    root.innerHTML = `<div class="sb-st"><div class="sb-bk"><div class="sb-sl sb-r"></div><div class="sb-sl sb-l"></div><div class="sb-lf" aria-hidden="true"></div></div></div>
      <div class="sb-nav"><button type="button" class="sb-prev">הדף הקודם</button><button type="button" class="sb-toc">תוכן העניינים</button><button type="button" class="sb-next">הדף הבא</button></div>
      <p class="sb-cr">הכריכה: עור אדום מאוסף <a href="https://commons.wikimedia.org/wiki/File:-Red.upper_cover_(672h6).jpg" target="_blank" rel="noopener">הספרייה הבריטית</a>, CC0. הנייר הצבעוני: <a href="https://commons.wikimedia.org/wiki/File:French_curl_marbled_endpaper_from_Beaumont_and_Fletcher%27s_Comedies_and_Tragedies_(1647).jpg" target="_blank" rel="noopener">נייר שיש מספר ישן</a>, נחלת הכלל.</p>`;
    host.prepend(root);
    const $ = s => root.querySelector(s), st = $('.sb-st'), bk = $('.sb-bk'), R = $('.sb-r'), L = $('.sb-l'), lf = $('.sb-lf'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let wide, pw, ph, cur = 0, busy = false, moved = false, raf = 0, lastW = 0;
    const last = () => wide ? (html.length / 2) : mob().length - 1, mob = () => html.map((_, i) => i).filter(i => i !== 1 && i < html.length - 3);
    // מצב = מפתח (במחשב) או עמוד (בטלפון). לכל מצב: מה רואים בימין ומה בשמאל
    const right = s => wide ? html[2 * s - 1] : null, left = s => wide ? html[2 * s] : html[mob()[s]];
    const backOf = to => wide ? right(to) : null;
    const face = f => f ? `<div class="bp ${f.c}">${f.h}</div>` : '';
    const put = (el, f) => { el.style.visibility = f ? 'visible' : 'hidden'; el.innerHTML = face(f); fit(el); };
    // טקסט ארוך: מקטינים מעט עד שהוא נכנס לעמוד
    const fitted = new Map();
    const fit = el => el.querySelectorAll('.bp-in').forEach(p => { const k = p.textContent; let z = fitted.get(k); if (!z) { z = 1; while (z > .74 && (p.style.setProperty('--z', z), p.scrollHeight > p.clientHeight + 1)) z -= .03; fitted.set(k, z); } p.style.setProperty('--z', z); });
    const shift = s => wide ? (s === 0 ? pw / 2 : s === last() ? -pw / 2 : 0) : 0;
    const edge = s => { const q = last() ? s / last() : 0; bk.style.setProperty('--er', (wide ? q : 0) * 9 + 'px'); bk.style.setProperty('--el', (1 - q) * 9 + 'px'); };
    function rest() { lf.innerHTML = ''; put(R, right(cur)); put(L, left(cur)); bk.style.transform = `translateX(${shift(cur)}px)`; edge(cur);
      root.classList.toggle('closed', cur === 0); $('.sb-prev').disabled = cur === 0; $('.sb-next').disabled = cur === last(); $('.sb-toc').hidden = cur === 0; $('.sb-next').textContent = cur === 0 ? 'לפתוח את הספר' : 'הדף הבא'; }
    let strips = [], A = 0, B = 0;
    // a קטן מ־b: הדף שמתהפך נושא מלפנים את השמאלי של a, ומאחור את הימני של b
    function stage(a, b) { A = a; B = b; put(R, right(a)); put(L, left(b)); const w = pw / N, fr = face(left(a)), hd = left(a) && left(a).c.startsWith('cov'), bc = face(wide ? right(b) : { c: hd ? 'mar' : 'pg', h: '' });
      lf.innerHTML = ''; strips = []; let par = lf;
      for (let k = 0; k < N; k++) { const s = document.createElement('div'); s.className = 'sp'; s.style.cssText = `width:${w + 1.6}px;height:${ph}px;right:${k ? w : 0}px`;
        s.innerHTML = `<div class="sf"><div style="left:${-(pw - (k + 1) * w) + 1.6}px">${fr}</div><b></b></div><div class="sf bk"><div style="left:${-k * w}px">${bc}</div><b></b></div>`;
        par.append(s); par = s; strips.push({ s, b: s.querySelectorAll(':scope>.sf>b') }); }
      strips.hard = hd || (right(b) && right(b).c.includes('back')); fit(lf); }
    function pose(t) { const bend = strips.hard ? 0 : 62 * Math.sin(Math.PI * t), root0 = 180 * t + bend * (1 - t) * .55; let ang = root0;
      strips.forEach((o, k) => { const d = k ? -bend / (N - 1) : root0; if (k) ang += d; o.s.style.transform = `rotateY(${d}deg)`; const sh = Math.sin(Math.max(0, Math.min(180, ang)) * Math.PI / 180); o.b[0].style.opacity = sh * .34; o.b[1].style.opacity = sh * .22; });
      bk.style.transform = `translateX(${shift(A) + (shift(B) - shift(A)) * t}px)`; bk.style.setProperty('--sh', Math.sin(Math.PI * t)); edge(A + (B - A) * t); }
    function run(from, to, ms, done) { cancelAnimationFrame(raf); const t0 = performance.now(), go = n => { const q = Math.min(1, (n - t0) / ms), e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; pose(from + (to - from) * e); q < 1 ? raf = requestAnimationFrame(go) : done(); }; raf = requestAnimationFrame(go); }
    function to(s) { s = Math.max(0, Math.min(last(), s)); if (busy || s === cur) return; if (still) { cur = s; rest(); return; } busy = true; const f = s > cur; stage(Math.min(s, cur), Math.max(s, cur)); pose(f ? 0 : 1); run(f ? 0 : 1, f ? 1 : 0, 850, () => { cur = s; busy = false; rest(); }); }
    root.addEventListener('pointerdown', () => { moved = false; }, true);
    const stateOf = i => wide ? Math.ceil(i / 2) : mob().indexOf(i);
    root.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); return; } const g = e.target.closest('[data-go]'); if (g) { to(stateOf(first + +g.dataset.go)); return; }
      if (e.target.closest('.sb-next')) return to(cur + 1); if (e.target.closest('.sb-prev')) return to(cur - 1); if (e.target.closest('.sb-toc')) return to(stateOf(3));
      if (e.target.closest('a,button') || !e.target.closest('.sb-sl')) return; const x = e.clientX - bk.getBoundingClientRect().left; to(cur + (wide ? (x < pw ? 1 : -1) : (x < pw * .7 ? 1 : -1))); }, true);
    // דפדוף באצבע: הדף הולך עם היד
    let dn = null, dir = 0, t = 0;
    st.addEventListener('pointerdown', e => { moved = false; if (busy || e.button) return; dn = { x: e.clientX, y: e.clientY, id: e.pointerId, n: performance.now() }; dir = 0; });
    st.addEventListener('pointermove', e => { if (!dn || e.pointerId !== dn.id) return; const dx = e.clientX - dn.x; if (!dir) { if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - dn.y)) return; dir = dx > 0 ? 1 : -1; moved = true; if (cur + dir < 0 || cur + dir > last() || still) { dir = 0; dn = null; return; } st.setPointerCapture(dn.id); busy = true; stage(Math.min(cur, cur + dir), Math.max(cur, cur + dir)); }
      t = Math.max(0, Math.min(1, dir * dx / (pw * (wide ? 1.7 : .95)))); pose(dir > 0 ? t : 1 - t); });
    const up = e => { if (!dn) return; const d = dn; dn = null; if (!dir) return; const v = t / (performance.now() - d.n), ok = e.type === 'pointerup' && (t > .3 || v > .0012), p = dir > 0 ? t : 1 - t, end = ok === dir > 0 ? 1 : 0; const goal = ok ? cur + dir : cur; dir = 0; run(p, end, 180 + 520 * Math.abs(end - p), () => { cur = goal; busy = false; rest(); }); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    const key = e => { if (!root.isConnected) return removeEventListener('keydown', key); if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return; const b = root.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; if (e.key === 'ArrowLeft') to(cur + 1); if (e.key === 'ArrowRight') to(cur - 1); };
    addEventListener('keydown', key);
    function size() { const W = document.documentElement.clientWidth; if (W === lastW) return; const was = lastW ? (wide ? Math.max(0, 2 * cur) : mob()[cur]) : 0; lastW = W; wide = W > 820;
      ph = wide ? Math.max(480, Math.min(innerHeight * .8, 740)) : Math.min(innerHeight - 130, (W - 44) * 1.68, 720); pw = wide ? Math.min(ph * .74, (W - 90) / 2) : Math.min(W - 44, ph * .74); if (!wide) ph = Math.min(ph, pw * 1.72);
      fitted.clear(); cancelAnimationFrame(raf); busy = false; dn = null; root.style.setProperty('--pw', pw + 'px'); root.style.setProperty('--ph', ph + 'px'); root.classList.toggle('wide', wide); cur = lastW && was ? Math.min(last(), stateOf(was)) : 0; rest(); }
    size(); addEventListener('resize', () => root.isConnected && size()); document.fonts && document.fonts.ready.then(() => { if (!busy) { fitted.clear(); rest(); } });
    // הכריכה נרתעת קצת כשהספר נכנס למסך, כדי שיהיה ברור שאפשר לפתוח
    if (!still && 'IntersectionObserver' in window) { const io = new IntersectionObserver(x => { if (!x[0].isIntersecting) return; io.disconnect(); setTimeout(() => { if (busy || cur || dn) return; busy = true; stage(0, 1); run(0, .13, 520, () => run(.13, 0, 480, () => { busy = false; rest(); })); }, 700); }, { threshold: .6 }); io.observe(st); }
  }
  return { mount };
})();
