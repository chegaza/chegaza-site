/* צ׳גזה – קערת המילון: כל המילים כתובות בספירלה, כמו בקערות ההשבעה מבבל. לחיצה על מילה מסובבת אליה את הקערה ופותחת את הפירוש. */
globalThis.ChBowl = (() => {
  const { esc, gFig, gRefs } = ChRender, L = ChRender.glossary(), by = id => L.findIndex(g => g.id === id);
  const bare = t => String(t).replace(/[\u0591-\u05C7]/g, '');
  const more = g => (g.more || []).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('');
  const entry = g => `<h2 class="lk-t">${esc(g.t)}${g.o ? ` <bdi>${esc(g.o)}</bdi>` : ''}</h2>${gFig(g)}<p class="lk-d">${esc(g.d)}</p>${g.x ? `<p class="lk-x">${esc(g.x)}</p>` : ''}${more(g) ? `<p class="gm">${more(g)}</p>` : ''}${gRefs(g)}<p class="gm"><a href="/glossary/${g.id}">${esc(g.t)}: לעמוד המלא</a></p>`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. קערת ההשבעה: כל המילים כתובות בספירלה, כמו בקערות מבבל */
  function bowl(host) {
    const S = 'http://www.w3.org/2000/svg', cv = document.createElement('canvas').getContext('2d'), fs = 21, gap = 24, r0 = 44;
    host.innerHTML = `<div class="bowl"><svg viewBox="-230 -230 460 460" role="group" aria-label="המילים כתובות בספירלה"><circle r="227" class="b-rim"/><circle r="222" class="b-in"/><g class="b-spin"></g><circle r="18" class="b-eye"/></svg></div><div class="b-out" aria-live="polite"></div>`;
    const spin = host.querySelector('.b-spin'), out = host.querySelector('.b-out'), svg = host.querySelector('svg');
    cv.font = `700 ${fs}px "Frank Ruhl Libre",serif`;
    let th = 0; const at = [], rad = t => r0 + gap * t / (2 * Math.PI);
    L.forEach((g, i) => { const el = document.createElementNS(S, 'g'); el.setAttribute('class', 'b-w'); el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', g.t); el.dataset.i = i; const a0 = th; let pts = '';
      for (const ch of bare(g.t)) { const w = ch === ' ' ? 5 : cv.measureText(ch).width + .5, r = rad(th), mid = th + w / r / 2;
        if (ch !== ' ') { const t = document.createElementNS(S, 'text'); t.textContent = ch; t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', fs); t.setAttribute('transform', `rotate(${-mid * 180 / Math.PI}) translate(0 ${-rad(mid)})`); el.append(t); } th += w / r; }
      for (let k = 0; k <= 8; k++) { const a = a0 + (th - a0) * k / 8, r = rad(a) + fs * .32; pts += `${k ? 'L' : 'M'}${(-Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }
      const hit = document.createElementNS(S, 'path'); hit.setAttribute('d', pts); hit.setAttribute('class', 'b-hit'); el.prepend(hit);
      at.push((a0 + th) / 2); const sep = 13 / rad(th); const dot = document.createElementNS(S, 'circle'); const da = th + sep / 2, dr = rad(da) + fs * .28; dot.setAttribute('cx', -Math.sin(da) * dr); dot.setAttribute('cy', -Math.cos(da) * dr); dot.setAttribute('r', 1.6); dot.setAttribute('class', 'b-dot'); spin.append(el, dot); th += sep; });
    // הספירלה ממלאת את הקערה בדיוק
    const fit = 219 / (rad(th) + fs * .8); host.querySelector('.b-eye').setAttribute("r", 30 * fit);
    spin.setAttribute('transform', `scale(${fit})`);
    /* הסיבוב. pos היא הזווית המצטברת לאורך הספירלה, לכן סיבוב רצוף עובר על כל המונחים בזה אחר זה, מהמרכז לשפה, וחוזר להתחלה */
    const pos = at.map(t => t * 180 / Math.PI), n = L.length, P = 360 * Math.ceil((pos[n - 1] - pos[0] + 8) / 360), words = [...spin.querySelectorAll('.b-w')];
    let deg = 0, base = 0, cur = -1, late = 0, raf = 0;
    const put = anim => { svg.style.transition = anim && !still ? 'transform 1.1s cubic-bezier(.3,.1,.2,1)' : 'none'; svg.style.transform = `rotate(${deg}deg)`; };
    const show = () => { clearTimeout(late); out.innerHTML = entry(L[cur]); };
    const mark = (i, wait) => { if (i === cur) return; if (cur > -1) words[cur].classList.remove('on'); cur = i; words[i].classList.add('on'); clearTimeout(late); if (wait) late = setTimeout(show, 160); else show(); };
    const gapTo = i => { const d = (((pos[i] - deg) % P) + P) % P; return d > P / 2 ? d - P : d; };
    const near = () => { let best = 0, m = 1e9; for (let i = 0; i < n; i++) { const d = Math.abs(gapTo(i)); if (d < m) { m = d; best = i; } } return best; };
    const halt = () => { cancelAnimationFrame(raf); raf = 0; svg.classList.remove('live'); };
    // לחיצה: הדרך הקצרה אל המילה. אחרי ההגעה הזווית המצטברת מתעדכנת למקום האמיתי בספירלה
    const pick = (i, anim) => { halt(); const d = ((pos[i] - deg) % 360 + 540) % 360 - 180; deg += d; put(anim); mark(i); base = pos[i] - deg; };
    // base הוא כפולה של 360: ההפרש בין הזווית שעל המסך לבין המקום בספירלה
    const sync = () => { deg += base; base = 0; put(false); };
    const turn = d => { deg += d; put(false); mark(near(), true); };
    // בסוף הסיבוב המילה הקרובה מתיישבת למעלה
    const settle = v => { let last = performance.now(); svg.classList.add('live');
      const step = t => { const dt = Math.min(40, t - last); last = t; if (Math.abs(v) > .02 && !still) { turn(v * dt); v *= Math.pow(.996, dt); raf = requestAnimationFrame(step); return; }
        const d = gapTo(cur); if (Math.abs(d) < .05 || still) { deg += d; put(false); halt(); show(); return; } deg += d * Math.min(1, dt / 90); put(false); raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); };
    const mid = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    let drag = null, moved = false;
    svg.addEventListener('pointerdown', e => { if (!e.isPrimary || e.button) return; halt(); const c = mid(); drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, x0: e.clientX, y0: e.clientY, mode: '', v: 0, c, touch: e.pointerType !== 'mouse' }; moved = false; });
    addEventListener('pointermove', e => { if (!drag || !e.isPrimary) return; const g = drag, c = g.mode === 'spin' ? g.c : mid();
      if (!g.mode) { const dx = e.clientX - g.x0, dy = e.clientY - g.y0; if (Math.hypot(dx, dy) < 6) return; moved = true;
        // באצבע: תנועה לאורך ההיקף מסובבת, ותנועה אל המרכז או ממנו גוללת את העמוד
        const rx = g.x0 - c[0], ry = g.y0 - c[1], along = Math.abs(rx * dy - ry * dx), across = Math.abs(rx * dx + ry * dy);
        g.mode = g.touch && Math.abs(dy) > Math.abs(dx) && (along < across || Math.hypot(rx, ry) < 45) ? 'scroll' : 'spin'; g.c = c; g.x = g.x0; g.y = g.y0; if (g.mode === 'spin') { sync(); svg.classList.add('live'); } }
      const dt = Math.max(1, e.timeStamp - g.t);
      if (g.mode === 'scroll') { const dy = g.y - e.clientY; scrollBy({ top: dy, behavior: 'instant' }); g.v = .7 * dy / dt + .3 * g.v; }
      else { const A = (x, y) => Math.atan2(y - g.c[1], x - g.c[0]) * 180 / Math.PI, d = ((A(e.clientX, e.clientY) - A(g.x, g.y)) % 360 + 540) % 360 - 180; turn(Math.max(-25, Math.min(25, d))); g.v = .7 * d / dt + .3 * g.v; }
      g.x = e.clientX; g.y = e.clientY; g.t = e.timeStamp; });
    const end = e => { if (!drag || !e.isPrimary) return; const g = drag; drag = null; const v = e.timeStamp - g.t > 80 ? 0 : g.v;
      if (g.mode === 'spin') settle(Math.max(-.7, Math.min(.7, v)));
      else if (g.mode === 'scroll' && !still) { let s = v, last = performance.now(); const glide = t => { const dt = Math.min(40, t - last); last = t; scrollBy({ top: s * dt, behavior: 'instant' }); s *= Math.pow(.997, dt); raf = Math.abs(s) > .03 ? requestAnimationFrame(glide) : 0; }; raf = requestAnimationFrame(glide); } };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    spin.addEventListener('click', e => { const w = e.target.closest('.b-w'); if (w && !moved) pick(+w.dataset.i, true); });
    spin.addEventListener('keydown', e => { const w = e.target.closest('.b-w'); if (!w) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+w.dataset.i, true); } });
    const fromHash = () => by(decodeURIComponent(location.hash.slice(1))); pick(fromHash() > -1 ? fromHash() : by('coven'), false);
// קישור ישיר למונח (/glossary#golem) מגיע לקערה, והרשימה נשארת סגורה
    const land = anim => { const i = fromHash(); if (i > -1) { host.nextElementSibling.open = false; pick(i, anim); host.scrollIntoView({ block: 'start' }); } };
    addEventListener('hashchange', () => land(true)); if (document.readyState === 'complete') setTimeout(land, 60); else addEventListener('load', () => setTimeout(land, 60));
  }

  // הקערה באה אחרי הכותרת. הרשימה המלאה, עם החיפוש, נשארת סגורה מתחתיה
  function start(glos) {
    const host = document.createElement('div'), all = glos.querySelector('.g-all'); host.className = 'lk'; all.before(host); all.open = false;
    (document.fonts ? document.fonts.load('700 21px "Frank Ruhl Libre"', 'אבג').catch(() => {}) : Promise.resolve()).then(() => bowl(host));
  }
  return { start };
})();
