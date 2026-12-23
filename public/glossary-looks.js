/* צ׳גזה – ארבע תצוגות לבחירה למילון. תצוגה מקדימה בלבד: /glossary?look=bowl|daf|moon|ads */
globalThis.ChLooks = (() => {
  const { esc } = ChRender, L = ChRender.glossary(), N = L.length, by = id => L.findIndex(g => g.id === id);
  const bare = t => String(t).replace(/[\u0591-\u05C7]/g, '');
  const GROUPS = [['ירח ולוח שנה', 'molad rosh-chodesh tkufa yule raunacht wheel imbolc ostara beltane litha lughnasadh mabon samhain walpurgis'], ['אנשים ודמויות', 'coven cunning-folk familiar hecate lilith qarina chegaza'], ['חפצים וחומרים', 'kamea talisman hamsa shabba bukhur isiriq witch-bottle incantation-bowl tarot grimoire book-of-shadows'], ['מושגים ומעשים', 'kishuf wicca sabbat esbat lachash hashbaa segula sigil scrying maqlu indulko evil-eye apotropaic sympathetic emuna-tfela']].map(([n, s]) => [n, s.split(' ')]);
  const groupOf = g => GROUPS.find(x => x[1].includes(g.id)) || GROUPS[3];
  const first = d => { const m = d.match(/^.{25,}?[.!?](?=\s|$)/); return m ? m[0] : d; };
  const { gFig, gRefs } = ChRender;
  const more = g => (g.more || []).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('');
  // מילים שכנות: מי שמוזכרת בפירוש, ואחריה מילים מאותה משפחה
  function kin(g, n) { const word = (d, w) => new RegExp('(^|[\\s״(])[בהולמכש]{0,2}' + w + '(?=$|[\\s,.:;״)])').test(bare(d)), stem = x => bare(x.t).split(' ')[0], hit = L.filter(x => x !== g && stem(x).length > 2 && (word(g.d, stem(x)) || word(x.d, stem(g)))), fam = groupOf(g)[1], i = fam.indexOf(g.id), near = fam.map((_, k) => L[by(fam[(i + k + 1) % fam.length])]).filter(x => x && x !== g); return [...new Set([...hit, ...near])].slice(0, n); }
  const entry = (g, tag = 'h2') => `<${tag} class="lk-t">${esc(g.t)}${g.o ? ` <bdi>${esc(g.o)}</bdi>` : ''}</${tag}>${gFig(g)}<p class="lk-d">${esc(g.d)}</p>${more(g) ? `<p class="gm">${more(g)}</p>` : ''}${gRefs(g)}`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. קערת ההשבעה: כל המילים כתובות בספירלה, כמו בקערות מבבל */
  function bowl(host) {
    const S = 'http://www.w3.org/2000/svg', cv = document.createElement('canvas').getContext('2d'), fs = 21, gap = 25.5, r0 = 62;
    host.innerHTML = `<div class="bowl"><svg viewBox="-230 -230 460 460" role="group" aria-label="המילים כתובות בספירלה"><circle r="227" class="b-rim"/><circle r="219" class="b-in"/><g class="b-spin"></g><circle r="42" class="b-eye"/></svg></div><p class="lk-hint">נוגעים במילה, והקערה מסתובבת אליה. אפשר גם לסובב באצבע.</p><div class="b-out" aria-live="polite"></div>`;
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
    const fit = 212 / (rad(th) + fs * .8); host.querySelector('.b-eye').setAttribute('r', 46 * fit);
    let deg = 0; const put = anim => { spin.style.transition = anim && !still ? 'transform 1.1s cubic-bezier(.3,.1,.2,1)' : 'none'; spin.style.transform = `scale(${fit}) rotate(${deg}deg)`; };
    const pick = (i, anim) => { const want = at[i] * 180 / Math.PI, d = ((want - deg) % 360 + 540) % 360 - 180; deg += d; put(anim); spin.querySelectorAll('.on').forEach(x => x.classList.remove('on')); spin.querySelector(`[data-i="${i}"]`).classList.add('on'); out.innerHTML = entry(L[i]); };
    let drag = null, moved = false; const ang = e => { const b = svg.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI; };
    svg.addEventListener('pointerdown', e => { drag = [ang(e), deg]; moved = false; });
    addEventListener('pointermove', e => { if (!drag) return; let d = ang(e) - drag[0]; d = ((d + 540) % 360) - 180; if (Math.abs(d) > 3) moved = true; if (moved) { deg = drag[1] + d; put(false); } });
    addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });
    spin.addEventListener('click', e => { const w = e.target.closest('.b-w'); if (w && !moved) pick(+w.dataset.i, true); });
    spin.addEventListener('keydown', e => { const w = e.target.closest('.b-w'); if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+w.dataset.i, true); } });
    pick(by('coven'), false);
  }

  /* 2. דף: המילה באמצע, המילים השכנות מפרשות אותה מהצדדים */
  const heb = n => { const o = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'], t = ['', 'י', 'כ', 'ל', 'מ']; const s = n === 15 ? 'טו' : n === 16 ? 'טז' : t[n / 10 | 0] + o[n % 10]; return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳'; };
  function daf(host) {
    const show = (i, jump) => { const g = L[i], k = kin(g, 4), nx = L[(i + 1) % N], pv = L[(i + N - 1) % N];
      const side = (x, c) => x ? `<button type="button" class="d-n ${c}" data-i="${L.indexOf(x)}"><b>${esc(x.t)}</b> ${esc(first(x.d))}</button>` : '';
      host.innerHTML = `<div class="daf"><div class="d-top"><span>${esc(groupOf(g)[0])}</span><span>דף ${heb(i + 1)}</span></div>
        <div class="d-g"><div class="d-r">${side(k[0], '')}${side(k[1], '')}</div><div class="d-c"><h2>${esc(g.t)}</h2>${g.o ? `<bdi>${esc(g.o)}</bdi>` : ''}${gFig(g)}<p>${esc(g.d)}</p></div><div class="d-l">${side(k[2], '')}${side(k[3], '')}</div></div>
        <div class="d-f">${more(g) ? `<p class="gm">${more(g)}</p>` : ''}${gRefs(g)}</div>
        <div class="d-turn"><button type="button" data-i="${L.indexOf(pv)}" class="d-pv">→ ${esc(pv.t)}</button><button type="button" data-i="${L.indexOf(nx)}" class="d-cw" aria-label="לדף הבא: ${esc(nx.t)}">${esc(nx.t)} ←</button></div></div><p class="lk-hint">נוגעים במילה בצד, והיא עוברת למרכז הדף. למטה משמאל מחכה המילה של הדף הבא, כמו בספרים ישנים.</p>`;
      if (jump) host.scrollIntoView({ block: 'start' }); };
    host.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i, true); });
    show(by('yule'));
  }

  /* 3. מילה לכל לילה: כל לילה במחזור הירח מקבל מילה */
  const moonSvg = (k, wax) => { const rx = Math.abs(1 - 2 * k) * 50; return `<svg viewBox="-54 -54 108 108" aria-hidden="true"><circle r="50" class="m-dark"/><path class="m-lit" transform="scale(${wax ? 1 : -1},1)" d="M0,-50 A50,50 0 0 1 0,50 A${rx.toFixed(1)},50 0 0 ${k < .5 ? 0 : 1} 0,-50Z"/><circle r="50" class="m-rim"/></svg>`; };
  function moon(host) {
    const now = new Date(), D = 86400000, ph = ChAstro.phases(now), start = ph.prevNew.getTime(), tonight = Math.min(29, Math.floor((now - start) / D)), base = Math.floor(start / D);
    let full = (ph.nextFull - start) / D; if (ph.nextFull > ph.nextNew) full -= 29.530588;
    const nights = Array.from({ length: 30 }, (_, i) => ({ i, date: new Date(start + (i + .5) * D), k: ChAstro.illumination(new Date(start + (i + .5) * D)) / 100, wax: i + .5 < full, g: L[(base + i) % N] }));
    host.innerHTML = `<div class="moonw"><div class="mw-big"></div><div class="mw-e" aria-live="polite"></div></div><div class="mw-row" role="group" aria-label="לילות המחזור">${nights.map(n => `<button type="button" data-n="${n.i}"${n.i === tonight ? ' class="now"' : ''}>${moonSvg(n.k, n.wax)}<span>${esc(n.g.t)}</span></button>`).join('')}</div><p class="lk-hint">30 לילות, 30 מילים. במולד הבא מתחיל סבב חדש עם מילים אחרות.</p>`;
    const row = host.querySelector('.mw-row'), show = (n, anim) => { const x = nights[n]; host.querySelector('.mw-big').innerHTML = moonSvg(x.k, x.wax); host.querySelector('.mw-e').innerHTML = `<p class="mw-when">${n === tonight ? 'המילה של הלילה' : 'לילה ' + (n + 1)}, ${x.date.toLocaleDateString('he-IL', { day: 'numeric', month: 'long' })}</p>` + entry(x.g);
      row.querySelectorAll('[aria-current]').forEach(b => b.removeAttribute('aria-current')); const b = row.children[n]; b.setAttribute('aria-current', 'true'); row.scrollBy({ left: b.getBoundingClientRect().left + b.offsetWidth / 2 - row.getBoundingClientRect().left - row.offsetWidth / 2, behavior: anim && !still ? 'smooth' : 'auto' }); };
    row.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) show(+b.dataset.n, true); });
    show(tonight, false);
  }

  /* 4. לוח מודעות: עמוד מודעות קטנות בעיתון ישן */
  function ads(host) {
    const BIG = new Set(['coven', 'evil-eye', 'tarot', 'lilith', 'yule', 'maqlu', 'familiar']), INV = new Set(['molad', 'lilith', 'samhain', 'maqlu']);
    host.innerHTML = GROUPS.map(([n, ids]) => `<section class="ads"><h2>${esc(n)}</h2><div class="ad-w">${ids.map(id => L[by(id)]).filter(Boolean).map(g => `<details class="ad${BIG.has(g.id) ? ' big' : ''}${INV.has(g.id) ? ' inv' : ''}"><summary>${BIG.has(g.id) && g.img ? `<img src="${esc(ChRender.gUrl(g))}" alt="" loading="lazy">` : ''}<b>${esc(g.t)}</b><span>${esc(first(g.d))}</span></summary><div>${gFig(g)}${g.d.length > first(g.d).length ? `<p>${esc(g.d.slice(first(g.d).length).trim())}</p>` : ''}${more(g) ? `<p class="gm">${more(g)}</p>` : ''}${gRefs(g)}</div></details>`).join('')}</div></section>`).join('') + '<p class="lk-hint">נוגעים במודעה, והיא נפתחת לפירוש המלא.</p>';
  }

  const LOOKS = { bowl: ['הקערה', bowl], daf: ['הדף', daf], moon: ['מילה ללילה', moon], ads: ['המודעות', ads], list: ['הרשימה', null] };
  function start(glos) {
    const cur = new URLSearchParams(location.search).get('look') || 'bowl', look = LOOKS[cur] ? cur : 'bowl';
    const bar = document.createElement('nav'); bar.className = 'lk-bar'; bar.setAttribute('aria-label', 'תצוגות לבחירה'); bar.innerHTML = Object.entries(LOOKS).map(([k, [n]]) => `<a href="/glossary?look=${k}"${k === look ? ' aria-current="page"' : ''}>${n}</a>`).join('');
    glos.prepend(bar); if (look === 'list') return;
    const host = document.createElement('div'); host.className = 'lk lk-' + look; glos.classList.add('looking'); glos.querySelector('.deck').after(host);
    (document.fonts ? Promise.all([document.fonts.load('700 21px "Frank Ruhl Libre"', 'אבג'), document.fonts.load('500 17px "Noto Rashi Hebrew"', 'אבג')]).catch(() => {}) : Promise.resolve()).then(() => LOOKS[look][1](host));
  }
  return { start };
})();
