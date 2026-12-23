/* צ׳גזה – כשפים לאור נר: החומרים של כל הטקסים מפוזרים בחושך, והאצבע או העכבר מזיזים את האור. לחיצה על חומר מגלה את הטקסים שלו, ובחירה בטקס אוספת את כל החומרים שלו אל האור. */
globalThis.ChCandle = (() => {
  const { esc, link } = ChRender, still = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = 2 * Math.PI, BARE = 'בלי חומרים';
  const PAPER = '239,232,218', INK = '#1A1714', RED = '#9E2A26', DARK = '#12100D';
  const ing = a => { const g = ChContent.terms(a.record.ingredients).filter(t => ChArt.has(t)); return g.length ? g : [BARE]; };
  const goals = a => ChContent.terms(a.record.problems);
  const mix = (a, b, k) => a + (b - a) * k;
  // מיקום קבוע אבל לא מסודר: אותו שם נותן תמיד אותו מספר
  const rnd = (s, k) => { let h = 2166136261 ^ k; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ h >>> 15) >>> 0) / 4294967296; };

  function start(host, all) {
    const count = {}; all.forEach(a => goals(a).forEach(g => { count[g] = (count[g] || 0) + 1; }));
    host.innerHTML = `<p class="c-ask"><label for="cgoal">מה מבקשים?</label> <select id="cgoal"><option value="">הכול</option>${Object.keys(count).sort((x, y) => x.localeCompare(y, 'he')).map(g => `<option value="${esc(g)}">${esc(g)} (${count[g]})</option>`).join('')}</select></p>
      <div class="c-stage"><canvas role="img" aria-label="החומרים של הטקסים, מפוזרים בחושך. כל הטקסים מופיעים גם ברשימה שבהמשך העמוד"></canvas></div>
      <div class="c-out" aria-live="polite"></div><p class="c-go"><button type="button" class="c-pick">שהנר יבחר</button><button type="button" class="c-back" hidden>להחשיך ולחפש שוב</button></p>`;
    const cv = host.querySelector('canvas'), stage = cv.parentNode, out = host.querySelector('.c-out'), sel = host.querySelector('select'), back = host.querySelector('.c-back');
    const X = cv.getContext('2d'), LC = document.createElement('canvas'), L = LC.getContext('2d');
    const names = [...new Set(all.flatMap(ing))].sort((x, y) => rnd(x, 7) - rnd(y, 7));
    const items = names.map(t => ({ t, x: 0, y: 0, s: 0, a: 0, tx: 0, ty: 0, ts: 0, ta: 0, r: (rnd(t, 3) - .5) * .4, p: rnd(t, 5) * TAU }));
    let W = 0, H = 0, D = 1, list = all, mode = 'dark', star = null, raf = 0, seen = true, touched = -1e9, tour = null, last = 0;
    const lamp = { x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0 }, base = () => Math.min(W * .3, 185);

    /* שתי גרסאות לכל איור: כמו שהוא, באור, וקווים בהירים בחושך */
    items.forEach(o => { if (o.t === BARE) { const mk = c => { const k = document.createElement('canvas'); k.width = k.height = 192; const g = k.getContext('2d'); g.fillStyle = c; g.beginPath(); g.arc(96, 96, 62, 0, TAU); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(122, 84, 54, 0, TAU); g.fill(); return k; }; o.lit = mk('#7C8A56'); o.dim = mk('#C9BE9E'); return; }
      const im = new Image(); im.onload = () => { const k = document.createElement('canvas'); k.width = k.height = 192; const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 192, 192); const px = g.getImageData(0, 0, 192, 192), d = px.data;
        for (let i = 0; i < d.length; i += 4) { const dark = 1 - (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; d[i + 3] = Math.min(255, d[i + 3] * dark * 2); d[i] = 222; d[i + 1] = 211; d[i + 2] = 180; } g.putImageData(px, 0, 0); o.lit = im; o.dim = k; wake(); }; im.src = ChArt.src(o.t); });

    function scatter() {
      const on = new Set(list.flatMap(ing)), S = items.filter(o => on.has(o.t)), n = S.length; let c = Math.max(1, Math.round(Math.sqrt(n * W / H))); if (n < 4 && W < H) c = Math.min(c, 2); const rows = Math.ceil(n / c), ch = (H - 24) / rows;
      items.forEach(o => { if (!on.has(o.t)) { o.ta = 0; o.live = false; } });
      S.forEach((o, i) => { const row = Math.floor(i / c), inRow = row === rows - 1 ? n - c * (rows - 1) : c, w = (W - 16) / inRow, z = Math.min((W - 16) / c, ch), s = Math.min(z * .98, 150);
        const jx = Math.max(0, w - s) * .5 + z * .06, jy = Math.max(0, ch - s) * .5 + z * .06;
        o.live = true; o.tx = 8 + w * (i % c + .5) + (rnd(o.t, 11) - .5) * 2 * jx; o.ty = 12 + ch * (row + .5) + (rnd(o.t, 13) - .5) * 2 * jy; o.ts = s * (.86 + rnd(o.t, 17) * .2); o.ta = 1; });
      star = null; lamp.tr = base();
    }
    /* החומרים שנבחרו מתאספים במרכז, והשאר נדחקים אל החושך */
    function gather(set) {
      const m = Math.min(W, H), cx = W / 2, cy = H / 2, k = set.length, s = m * ({ 1: .5, 2: .36, 3: .31, 4: .28, 5: .25 }[k] || .215), R = k === 1 ? 0 : m * (k === 2 ? .2 : k < 5 ? .245 : .3);
      items.forEach(o => { const i = set.indexOf(o.t); if (i > -1) { const t = (k === 2 ? Math.PI / 2 : 0) + i * TAU / k; o.tx = cx + Math.sin(t) * R; o.ty = cy - Math.cos(t) * R + (k === 3 ? m * .05 : 0); o.ts = s; o.ta = 1; o.live = true; }
        else { const dx = o.x - cx, dy = o.y - cy, q = Math.hypot(dx, dy) || 1; o.tx = cx + dx / q * Math.max(q, m * .5) * 1.18; o.ty = cy + dy / q * Math.max(q, m * .5) * 1.18; o.ta = o.live ? .45 : 0; } });
      star = { set, t: performance.now(), jump: k < 5 ? 1 : k < 7 ? 2 : 3 }; lamp.tx = cx; lamp.ty = cy; lamp.tr = m * (k === 1 ? .46 : .56);
    }
    const reveal = () => { const b = out.getBoundingClientRect(); if (b.top > innerHeight * .78) scrollBy({ top: b.top - innerHeight * .6, behavior: still ? 'auto' : 'smooth' }); };
    function openRitual(a, quiet) {
      mode = 'ritual'; back.hidden = false; const g = ChContent.terms(a.record.ingredients), r = a.record; gather(ing(a).slice(0, 9));
      out.innerHTML = `<h2><a href="${link(a)}">${esc(a.title)}</a></h2>${a.deck ? `<p class="c-d">${esc(a.deck)}</p>` : ''}${g.length ? `<p class="c-m"><b>מה צריך:</b> ${esc(g.join(', '))}</p>` : ''}<p class="c-m">${esc([goals(a).join(', '), r.region || r.community, r.cls].filter(Boolean).join(' · '))}</p><p class="c-l"><a href="${link(a)}">איך עושים ומאיפה התיעוד</a></p>`; if (!quiet) reveal(); wake();
    }
    function openItem(o) {
      const hits = list.filter(a => ing(a).includes(o.t)); if (hits.length === 1) { openRitual(hits[0]); return; }
      mode = 'item'; back.hidden = false; gather([o.t]);
      out.innerHTML = `<h2>${esc(o.t)}</h2><p class="c-m">${hits.length} טקסים. איזה מהם לפתוח?</p><ul class="c-list">${hits.map((a, i) => `<li><button type="button" data-i="${i}">${esc(a.title)}</button></li>`).join('')}</ul>`;
      out.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { openRitual(hits[+b.dataset.i], true); stage.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); })); reveal(); wake();
    }
    function darken() { mode = 'dark'; tour = null; back.hidden = true; out.innerHTML = ''; scatter(); wake(); }

    const at = (x, y) => { let b = null, m = 1e9; for (const o of items) if (o.live) { const d = Math.hypot(o.x - x, o.y - y); if (d < m) { m = d; b = o; } } return b && m < Math.max(b.s * .62, 26) ? b : null; };
    function frame(now) {
      raf = 0; const dt = Math.min(50, now - last || 16); last = now; const e = still ? 1 : 1 - Math.exp(-dt / 170), le = still ? 1 : 1 - Math.exp(-dt / (tour ? 130 : 90)), T = still ? 0 : now / 1000;
      if (tour) { if (now > tour.next) { const p = tour.path.shift(); if (p) { lamp.tx = p.tx; lamp.ty = p.ty; tour.next = now + 260 + (5 - tour.path.length) * 45; } else { const a = tour.a; tour = null; openRitual(a); } } }
      else if (mode === 'dark' && !still && now - touched > 5000) { lamp.tx = W * (.5 + .36 * Math.sin(T * .42)); lamp.ty = H * (.5 + .34 * Math.sin(T * .61 + 1)); }
      lamp.x = mix(lamp.x, lamp.tx, le); lamp.y = mix(lamp.y, lamp.ty, le); lamp.r = mix(lamp.r, lamp.tr, e);
      const R = lamp.r * (1 + .022 * Math.sin(T * 9.1) * Math.sin(T * 3.7) + .016 * Math.sin(T * 17));
      for (const o of items) { o.x = mix(o.x, o.tx, e); o.y = mix(o.y, o.ty, e); o.s = mix(o.s, o.ts, e); o.a = mix(o.a, o.ta, e); }
      const paint = (g, k, al) => { for (const o of items) { if (!o[k] || o.a < .02) continue; const f = mode === 'dark' ? 2.5 : 1; g.save(); g.globalAlpha = o.a * al; g.translate(o.x + Math.sin(T * .7 + o.p) * f, o.y + Math.cos(T * .6 + o.p) * f); g.rotate(star && star.set.includes(o.t) ? 0 : o.r); g.drawImage(o[k], -o.s / 2, -o.s / 2, o.s, o.s); g.restore(); } };
      X.setTransform(D, 0, 0, D, 0, 0); X.globalAlpha = 1; X.fillStyle = DARK; X.fillRect(0, 0, W, H); paint(X, 'dim', mode === 'dark' ? .3 : .12);
      // ההילה החמה סביב האור
      const h = X.createRadialGradient(lamp.x, lamp.y, R * .7, lamp.x, lamp.y, R * 1.9); h.addColorStop(0, 'rgba(226,150,70,.42)'); h.addColorStop(.35, 'rgba(190,100,45,.16)'); h.addColorStop(1, 'rgba(150,70,30,0)'); X.fillStyle = h; X.fillRect(0, 0, W, H);
      // מה שבתוך האור: נייר ואיורים בצבע, חתוכים בעיגול רך
      L.setTransform(D, 0, 0, D, 0, 0); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1; L.fillStyle = `rgb(${PAPER})`; L.fillRect(0, 0, W, H);
      if (star) { const S = star.set.map(t => items.find(o => o.t === t)), k = S.length, q = still ? 1 : Math.min(1, Math.max(0, (now - star.t - 350) / 900)); L.strokeStyle = RED; L.lineWidth = 1.2; L.globalAlpha = .65;
        if (k > 1) for (let i = 0; i < k; i++) { const a = S[i], b = S[(i + star.jump) % k]; L.beginPath(); L.moveTo(a.x, a.y); L.lineTo(mix(a.x, b.x, q), mix(a.y, b.y, q)); L.stroke(); }
        L.globalAlpha = 1; if (k > 1) S.forEach(o => { const g = L.createRadialGradient(o.x, o.y, o.s * .34, o.x, o.y, o.s * .54); g.addColorStop(0, `rgba(${PAPER},1)`); g.addColorStop(1, `rgba(${PAPER},0)`); L.fillStyle = g; L.fillRect(o.x - o.s, o.y - o.s, o.s * 2, o.s * 2); }); }
      paint(L, 'lit', 1);
      const near = mode === 'dark' && !tour && at(lamp.x, lamp.y); if (near) { const f = W < 600 ? 18 : 22; L.font = `700 ${f}px "Frank Ruhl Libre",serif`; L.direction = 'rtl'; L.textAlign = 'center'; L.lineJoin = 'round'; const y = near.y + near.s * .5 + f * .5; L.strokeStyle = `rgb(${PAPER})`; L.lineWidth = 7; L.strokeText(near.t, near.x, y); L.fillStyle = INK; L.fillText(near.t, near.x, y); }
      L.globalCompositeOperation = 'destination-in'; const m = L.createRadialGradient(lamp.x, lamp.y, 0, lamp.x, lamp.y, Math.max(1, R)); m.addColorStop(0, '#000'); m.addColorStop(.72, 'rgba(0,0,0,.97)'); m.addColorStop(.88, 'rgba(0,0,0,.55)'); m.addColorStop(1, 'rgba(0,0,0,0)'); L.fillStyle = m; L.fillRect(0, 0, W, H);
      X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(LC, 0, 0); X.globalAlpha = 1;
      if (seen && (!still || tour)) raf = requestAnimationFrame(frame);
    }
    function wake() { if (!raf && W) { raf = requestAnimationFrame(frame); } }
    function size() { const w = stage.clientWidth, h = Math.round(w < 600 ? w * 1.22 : Math.min(620, w * .6)); if (w === W) return; const first = !W; W = w; H = h; D = Math.min(2, devicePixelRatio || 1); cv.style.height = H + 'px'; for (const c of [cv, LC]) { c.width = W * D; c.height = H * D; }
      if (mode === 'dark' || first) scatter(); else if (star) gather(star.set); if (first) { items.forEach(o => { o.x = o.tx; o.y = o.ty; o.s = o.ts; }); lamp.x = lamp.tx = W * .5; lamp.y = lamp.ty = H * .45; } wake(); }

    const point = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const follow = e => { if (mode !== 'dark' || tour) return; [lamp.tx, lamp.ty] = point(e); touched = performance.now(); wake(); };
    cv.addEventListener('pointerdown', follow); cv.addEventListener('pointermove', follow);
    cv.addEventListener('click', e => { if (tour) return; if (mode !== 'dark') { darken(); return; } follow(e); const o = at(...point(e)); if (o) openItem(o); });
    back.addEventListener('click', () => { darken(); stage.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); });
    host.querySelector('.c-pick').addEventListener('click', () => { if (tour) return; darken(); stage.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); const a = list[Math.floor(Math.random() * list.length)]; if (still) { openRitual(a); return; }
      const S = items.filter(o => o.live).sort(() => Math.random() - .5).slice(0, 5), end = items.find(o => o.t === ing(a)[0]); tour = { a, path: [...S, end], next: 0 }; wake(); });
    sel.addEventListener('change', () => { list = sel.value ? all.filter(a => goals(a).includes(sel.value)) : all; touched = -1e9; darken(); });
    new ResizeObserver(size).observe(stage); size();
    new IntersectionObserver(v => { seen = v[v.length - 1].isIntersecting; if (seen) wake(); }).observe(stage);
    if (document.fonts) document.fonts.load('700 20px "Frank Ruhl Libre"', 'אבג').then(wake, () => {});
  }
  return { start };
})();
