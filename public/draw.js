// המסר היומי: חלון בגודל סטורי עם הירח של היום והמסר, ושמירה/שיתוף כתמונה 1080x1920
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date().toLocaleDateString('en-CA');
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const pool = () => window.ChEdits ? ChEdits.pool(window.CHEGZA_MESSAGES) : (window.CHEGZA_MESSAGES || ['גם לחשים עתיקים נכתבו בטיוטה.']);
  // הגרלה אקראית, אחת ליום, בלי חזרות עד שכל המסרים יצאו
  function todayMsg() {
    const p = pool(), s = get('chegza-msg'); if (s && s.day === today() && p.includes(s.text)) return s.text;
    let seen = (get('chegza-msg-seen') || []).filter(t => p.includes(t)), left = p.filter(t => !seen.includes(t));
    if (!left.length) { const last = seen[seen.length - 1]; seen = []; left = p.length > 1 ? p.filter(t => t !== last) : p; }
    const text = left[Math.floor(Math.random() * left.length)];
    set('chegza-msg', { day: today(), text }); set('chegza-msg-seen', [...seen, text]); return text;
  }
  const info = () => ({
    moonSrc: $('.js-moon img')?.getAttribute('src') || '',
    phase: $('[data-moon="name"]')?.textContent || '',
    night: $('#nightNo')?.textContent || '',
    he: $('[data-date="he"]')?.textContent || ''
  });
  const box = document.createElement('div'); box.className = 'drawbox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'המסר שלך להיום');
  box.innerHTML = `<div class="dwrap"><div class="dstory mstory" id="story"></div>
    <div class="dact"><button type="button" class="dbtn pri" id="dShare">שיתוף לסטורי</button><button type="button" class="dbtn" id="dClose">סגירה</button></div>
    <p class="dnote" id="dNote" aria-live="polite"></p></div>`;
  document.body.append(box);
  function render() {
    const msg = todayMsg(), i = info();
    $('#story').innerHTML = `<div class="ms-brand">צֶ׳גָזָה</div><div class="ms-kick">המסר שלך להיום</div>
      <div class="ms-moon">${i.moonSrc ? `<img src="${esc(i.moonSrc)}" alt="">` : ''}</div>
      <div class="ms-phase">${esc(i.phase)}${i.night ? ` · לילה ${esc(i.night)} במחזור` : ''}</div>
      <p class="ms-msg">${esc(msg)}</p>
      <div class="ms-date">${esc(i.he)}</div><div class="ms-url">chegaza.com</div>`;
    $('#dNote').textContent = '';
  }
  function open() { render(); box.hidden = false; document.documentElement.style.overflow = 'hidden'; $('#dShare').focus(); }
  function close() { box.hidden = true; document.documentElement.style.overflow = ''; $('#msgBtn')?.focus(); }
  $('#dClose').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (!box.hidden && e.key === 'Escape') close(); });
  document.addEventListener('click', e => { if (e.target.closest('#msgBtn')) open(); });

  const loadImg = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
  function lines(x, text, maxW) {
    const words = text.split(' '), out = []; let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    if (line) out.push(line); return out;
  }
  async function makeImage() {
    const msg = todayMsg(), i = info();
    try { await document.fonts.ready; } catch (e) {}
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'center';
    const ink = '#EFE6D6', soft = '#B5A892', acc = '#D0654C';
    const g = x.createRadialGradient(W / 2, 640, 60, W / 2, 760, 1300); g.addColorStop(0, '#2c2419'); g.addColorStop(.55, '#15110c'); g.addColorStop(1, '#0c0a07');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 140; k++) { x.fillStyle = `rgba(239,230,214,${.08 + rnd() * .35})`; const r = rnd() < .9 ? 1.2 : 2.2; x.beginPath(); x.arc(rnd() * W, rnd() * H, r, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(239,230,214,.75)'; x.lineWidth = 2; x.strokeRect(44, 44, W - 88, H - 88);
    x.strokeStyle = 'rgba(239,230,214,.32)'; x.strokeRect(58, 58, W - 116, H - 116);
    x.fillStyle = ink; x.font = `900 104px "Frank Ruhl Libre", serif`; x.fillText('צֶ׳גָזָה', W / 2, 250);
    x.fillStyle = acc; x.font = `500 38px "Frank Ruhl Libre", serif`; x.fillText('המסר שלך להיום', W / 2, 315);
    const cy = 610, R = 210;
    const glow = x.createRadialGradient(W / 2, cy, R * .8, W / 2, cy, R * 1.9); glow.addColorStop(0, 'rgba(239,230,214,.16)'); glow.addColorStop(1, 'rgba(239,230,214,0)');
    x.fillStyle = glow; x.beginPath(); x.arc(W / 2, cy, R * 1.9, 0, 7); x.fill();
    let drawn = false;
    if (i.moonSrc) { try { const m = await loadImg('/moonimg?u=' + encodeURIComponent(i.moonSrc)); x.save(); x.beginPath(); x.arc(W / 2, cy, R, 0, 7); x.clip(); x.drawImage(m, W / 2 - R * 1.06, cy - R * 1.06, R * 2.12, R * 2.12); x.restore(); drawn = true; } catch (e) {} }
    if (!drawn) { x.fillStyle = '#0b0908'; x.beginPath(); x.arc(W / 2, cy, R, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(239,230,214,.25)'; x.lineWidth = 2; x.beginPath(); x.arc(W / 2, cy, R + 14, 0, 7); x.stroke();
    x.fillStyle = soft; x.font = `500 34px Assistant, sans-serif`; x.fillText(`${i.phase}${i.night ? ` · לילה ${i.night} במחזור` : ''}`, W / 2, cy + R + 80);
    let size = 64, L; do { x.font = `500 ${size}px "Frank Ruhl Libre", serif`; L = lines(x, msg, 860); if (L.length * size * 1.45 <= 720) break; size -= 4; } while (size > 40);
    const lh = size * 1.45, top = 1010 + (720 - L.length * lh) / 2 + size;
    x.fillStyle = ink; L.forEach((l, k) => x.fillText(l, W / 2, top + k * lh));
    x.fillStyle = soft; x.font = `400 32px Assistant, sans-serif`; x.fillText(i.he, W / 2, H - 230);
    x.fillStyle = acc; x.font = `600 32px Assistant, sans-serif`; x.fillText('chegaza.com', W / 2, H - 175);
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  $('#dShare').addEventListener('click', async () => {
    const note = $('#dNote'); note.textContent = 'מכינה את התמונה…';
    try {
      const blob = await makeImage(), file = new File([blob], 'chegaza-message.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'צ׳גזה · המסר שלך להיום' }); note.textContent = ''; }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'chegaza-message.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); note.textContent = 'התמונה נשמרה. אפשר להעלות אותה לסטורי.'; }
    } catch (e) { note.textContent = e && e.name === 'AbortError' ? '' : 'לא הצלחתי להכין את התמונה. נסי שוב.'; }
  });
  window.__chegazaMakeStory = makeImage;
})();
