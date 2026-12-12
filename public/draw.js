// שליפת קלף: חלון בגודל סטורי עם הקלף, המשמעות והמקור, ושמירה/שיתוף כתמונה 1080x1920
(() => {
  const C = window.CHEGZA_CARDS; if (!C) return;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DECK_SHORT = { rws: ['טארוט ריידר־וייט־סמית׳', 'לונדון, 1909'], visconti: ['טארוט ויסקונטי־ספורצה', 'מילאנו, המאה ה־15'], dodal: ['טארוט מרסיי של ז׳אן דודאל', 'ליון, 1701–1715'] };
  let cur = null;
  const pick = () => { let c; do { c = C.cards[Math.floor(Math.random() * C.cards.length)]; } while (cur && c[2] === cur[2] && C.cards.length > 1); return c; };
  const box = document.createElement('div'); box.className = 'drawbox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'הקלף שלך');
  box.innerHTML = `<div class="dwrap"><div class="story" id="story"></div>
    <div class="dact"><button type="button" class="dbtn pri" id="dShare">שיתוף לסטורי</button><button type="button" class="dbtn" id="dAgain">קלף אחר</button><button type="button" class="dbtn" id="dClose">סגירה</button></div>
    <p class="dnote" id="dNote" aria-live="polite"></p></div>`;
  document.body.append(box);
  function render(c) {
    cur = c; const [deck, key, url] = c, [name, mean] = C.meanings[key], [dn, dy] = DECK_SHORT[deck];
    $('#story').innerHTML = `<div class="st-top"><span class="st-brand">צ׳גזה</span><span class="st-kick">הקלף שלך</span></div>
      <div class="st-card"><img src="${esc(url)}" alt="${esc(name)}" crossorigin="anonymous"></div>
      <h2 class="st-name">${esc(name)}</h2><p class="st-mean">${esc(mean)}</p>
      <p class="st-src">${esc(dn)} · ${esc(dy)} · נחלת הכלל</p>`;
    $('#dNote').textContent = '';
  }
  function open() { render(pick()); box.hidden = false; document.documentElement.style.overflow = 'hidden'; $('#dShare').focus(); }
  function close() { box.hidden = true; document.documentElement.style.overflow = ''; $('#cardBtn')?.focus(); }
  $('#dClose').addEventListener('click', close);
  $('#dAgain').addEventListener('click', () => render(pick()));
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (!box.hidden && e.key === 'Escape') close(); });
  document.addEventListener('click', e => { if (e.target.closest('#cardBtn')) open(); });

  // ציור התמונה לסטורי
  const loadImg = u => new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = u; });
  function wrap(x, text, cx, y, maxW, lh, maxLines) {
    const words = text.split(' '), lines = []; let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line);
    lines.slice(0, maxLines).forEach((l, i) => x.fillText(l, cx, y + i * lh)); return Math.min(lines.length, maxLines) * lh;
  }
  async function makeImage() {
    const [deck, key, url] = cur, [name, mean] = C.meanings[key], [dn, dy] = DECK_SHORT[deck];
    try { await document.fonts.ready; } catch (e) {}
    const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue(n).trim();
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'center';
    const bg = '#16120E', ink = '#EFE6D6', soft = '#B5A892', acc = '#C9553F';
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    x.strokeStyle = ink; x.lineWidth = 2; x.strokeRect(48, 48, W - 96, H - 96); x.strokeRect(60, 60, W - 120, H - 120);
    x.fillStyle = ink; x.font = `900 92px "Frank Ruhl Libre", serif`; x.fillText('צ׳גזה', W / 2, 190);
    x.fillStyle = acc; x.font = `500 34px "Frank Ruhl Libre", serif`; x.fillText('הקלף שלך', W / 2, 250);
    const img = await loadImg(url); const maxW = 600, maxH = 960; const s = Math.min(maxW / img.width, maxH / img.height);
    const iw = img.width * s, ih = img.height * s, ix = (W - iw) / 2, iy = 310 + (maxH - ih) / 2;
    x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(ix + 10, iy + 14, iw, ih);
    x.drawImage(img, ix, iy, iw, ih); x.strokeStyle = ink; x.lineWidth = 2; x.strokeRect(ix - 12, iy - 12, iw + 24, ih + 24);
    let y = 310 + maxH + 110;
    x.fillStyle = ink; x.font = `900 76px "Frank Ruhl Libre", serif`; x.fillText(name, W / 2, y); y += 80;
    x.fillStyle = ink; x.font = `400 40px "Frank Ruhl Libre", serif`; y += wrap(x, mean, W / 2, y, 840, 58, 4) + 30;
    x.fillStyle = soft; x.font = `400 28px Assistant, sans-serif`; x.fillText(`${dn} · ${dy} · נחלת הכלל`, W / 2, H - 150);
    x.fillStyle = acc; x.font = `600 30px Assistant, sans-serif`; x.fillText('chegaza.pages.dev', W / 2, H - 100);
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  $('#dShare').addEventListener('click', async () => {
    const note = $('#dNote'); note.textContent = 'מכינה את התמונה…';
    try {
      const blob = await makeImage(), file = new File([blob], 'chegaza-card.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'צ׳גזה · הקלף שלך' }); note.textContent = ''; }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'chegaza-card.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); note.textContent = 'התמונה נשמרה. אפשר להעלות אותה לסטורי.'; }
    } catch (e) { note.textContent = e && e.name === 'AbortError' ? '' : 'לא הצלחתי להכין את התמונה. נסי שוב.'; }
  });
})();
