/* צ׳גזה – קערת המילון: כל המילים כתובות בספירלה, כמו בקערות ההשבעה מבבל. לחיצה על מילה מסובבת אליה את הקערה ופותחת את הפירוש. */
globalThis.ChBowl = (() => {
  const { esc, gFig, gRefs } = ChRender, L = ChRender.glossary(), by = id => L.findIndex(g => g.id === id);
  const bare = t => String(t).replace(/[\u0591-\u05C7]/g, '');
  const more = g => (g.more || []).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('');
  const entry = g => `<h2 class="lk-t">${esc(g.t)}${g.o ? ` <bdi>${esc(g.o)}</bdi>` : ''}</h2>${gFig(g)}<p class="lk-d">${esc(g.d)}</p>${more(g) ? `<p class="gm">${more(g)}</p>` : ''}${gRefs(g)}`;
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
    let deg = 0; const put = anim => { spin.style.transition = anim && !still ? 'transform 1.1s cubic-bezier(.3,.1,.2,1)' : 'none'; spin.style.transform = `scale(${fit}) rotate(${deg}deg)`; };
    const pick = (i, anim) => { const want = at[i] * 180 / Math.PI, d = ((want - deg) % 360 + 540) % 360 - 180; deg += d; put(anim); spin.querySelectorAll('.on').forEach(x => x.classList.remove('on')); spin.querySelector(`[data-i="${i}"]`).classList.add('on'); out.innerHTML = entry(L[i]); };
    let drag = null, moved = false; const ang = e => { const b = svg.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI; };
    svg.addEventListener('pointerdown', e => { drag = [ang(e), deg]; moved = false; });
    addEventListener('pointermove', e => { if (!drag) return; let d = ang(e) - drag[0]; d = ((d + 540) % 360) - 180; if (Math.abs(d) > 3) moved = true; if (moved) { deg = drag[1] + d; put(false); } });
    addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });
    spin.addEventListener('click', e => { const w = e.target.closest('.b-w'); if (w && !moved) pick(+w.dataset.i, true); });
    spin.addEventListener('keydown', e => { const w = e.target.closest('.b-w'); if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+w.dataset.i, true); } });
    const fromHash = () => by(decodeURIComponent(location.hash.slice(1))); pick(Math.max(fromHash(), 0) || by('coven'), false);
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
