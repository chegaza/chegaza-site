/* צ׳גזה – תמונת השיתוף (1200×630) שמופיעה בוואטסאפ, בפייסבוק ובכל מקום ששולחים אליו קישור.
   ממשק העריכה יוצר אותה לבד בשמירה של כתבה. הציור מוצג כמו שהוא, בחיתוך מסגרת בלבד. */
window.ChShareImage = (() => {
  const W = 1200, H = 630, BG = '#FAFBFA', INK = '#17182A', SOFT = '#5C5E70', ACC = '#B3122D', HEAD = '"Frank Ruhl Libre", serif', BODY = 'Assistant, sans-serif';
  const load = u => new Promise(res => { if (!u) return res(null); const i = new Image(); if (/^https?:/.test(u)) i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); setTimeout(() => res(null), 12000); i.src = u; });
  function wrap(x, text, max) { const out = []; let l = ''; for (const w of text.split(/\s+/)) { const t = l ? l + ' ' + w : w; if (l && x.measureText(t).width > max) { out.push(l); l = w; } else l = t; } if (l) out.push(l); return out; }
  function moon(x, cx, cy, r) { x.fillStyle = INK; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = BG; x.beginPath(); x.arc(cx, cy, r * .94, -Math.PI / 2, Math.PI / 2); x.ellipse(cx, cy, r * .4, r * .94, 0, Math.PI / 2, -Math.PI / 2, false); x.fill(); }
  // o: title, kick, img, pos ('50% 12%'), credit, icons (כתובות של איורי מרכיבים)
  async function draw(o) {
    await Promise.all(['900 80px ' + HEAD, '500 30px ' + HEAD, '600 28px ' + BODY, '400 24px ' + BODY].map(f => document.fonts.load(f, 'אבגצ׳ abc 123').catch(() => {})));
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'right';
    x.fillStyle = BG; x.fillRect(0, 0, W, H);
    const im = await load(o.img), icons = (await Promise.all((o.icons || []).slice(0, 3).map(load))).filter(Boolean), P = 450;
    if (im) {
      const s = Math.max(P / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s, m = /^(\d+)% (\d+)%$/.exec(o.pos || '') || [0, 50, 12];
      x.save(); x.beginPath(); x.rect(0, 0, P, H); x.clip(); x.drawImage(im, (P - w) * m[1] / 100, (H - h) * m[2] / 100, w, h); x.restore();
    } else if (icons.length) {
      const z = icons.length === 1 ? 300 : icons.length === 2 ? 230 : 180, tot = icons.length * z + (icons.length - 1) * 10;
      icons.forEach((i, k) => { const r = Math.min(z / i.naturalWidth, z / i.naturalHeight), w = i.naturalWidth * r, h = i.naturalHeight * r; x.drawImage(i, P / 2 - w / 2 + 14, (H - tot) / 2 + k * (z + 10) + (z - h) / 2, w, h); });
    } else moon(x, P / 2 + 14, H / 2, 140);
    x.fillStyle = INK; x.fillRect(P, 0, 5, H);
    const R = W - 56, max = R - P - 50;
    x.fillRect(P + 50, 54, max, 6);
    x.fillStyle = ACC; x.font = '600 28px ' + BODY; x.fillText(o.kick || '', R, 112);
    let size = 92, L; do { x.font = `900 ${size}px ${HEAD}`; L = wrap(x, o.title || '', max); if (L.length * size * 1.08 <= 340 && L.every(l => x.measureText(l).width <= max)) break; size -= 4; } while (size > 40);
    for (let m = max; m > 200; m -= 12) { const t = wrap(x, o.title || '', m); if (t.length > L.length || t.some(l => x.measureText(l).width > m)) break; L = t; } // שורות באורך דומה, בלי מילה בודדת בסוף
    x.fillStyle = INK; const top = 130 + (350 - L.length * size * 1.08) / 2 + size * .82; L.forEach((l, i) => x.fillText(l, R, top + i * size * 1.08));
    x.fillRect(P + 50, 500, max, 2);
    x.font = '900 62px ' + HEAD; x.fillText('צֶ׳גָזָה', R, 566);
    x.textAlign = 'left'; x.fillStyle = SOFT; x.font = '600 26px ' + BODY; x.fillText('chegaza.com', P + 50, 562); x.textAlign = 'right';
    return c;
  }
  const POS = { top: '50% 12%', center: '50% 50%', bottom: '50% 88%' };
  const forItem = a => { const rec = a.record; const col = a.art && Array.isArray(a.art.collage) && a.art.collage[0];
    return { title: a.title, kick: rec ? ['מאגר הטקסים', rec.region].filter(Boolean).join(' · ') : a.category, img: (a.art && a.art.img) || (col && col.u) || '', pos: POS[a.art && a.art.pos] || (a.art && a.art.pos) || POS.top,
      icons: rec ? ChContent.terms(rec.ingredients).map(t => ChArt.src(t)).filter(Boolean) : [] }; };
  const keyOf = a => JSON.stringify(forItem(a));
  const blob = async o => { const c = await draw(o); return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', .88)); };
  return { draw, blob, forItem, keyOf };
})();
