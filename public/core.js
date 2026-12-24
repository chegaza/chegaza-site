/* צ׳גזה – ליבה משותפת לסקיצות: יום/לילה, ירח, מסר יומי, כתבה */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- מאגר המסרים (לדוגמה בלבד: יוחלף במסרים שתכתבי ותערכי במערכת התוכן) ---------- */
  const MESSAGES = (window.CHEGZA_MESSAGES && window.CHEGZA_MESSAGES.length) ? window.CHEGZA_MESSAGES : [
    'לא כל דבר שקט הוא שלו. לפעמים הוא רק מחכה שתשאלי את השאלה הנכונה.',
    'גם לחשים עתיקים נכתבו בטיוטה.',
    'מה שסבתא קראה לו אמונה טפלה, היא קראה לו גם זיכרון.',
    'אין צורך לשרוף את הגשרים. מספיק להפסיק לחצות אותם.',
    'היום מותר לך להיות לא מובנת. זה חלק מהקסם.',
    'כל טקס מתחיל בהחלטה מה לא נכנס לחדר.'
  ];

  /* ---------- יום / לילה ---------- */
  const DEFAULT_POS = { lat: 32.08, lon: 34.78 }; // ברירת מחדל: מרכז הארץ (Asia/Jerusalem)
  let pos = DEFAULT_POS, sunTimer = null;
  function sunState(now = new Date()) {
    const s = ChAstro.sun(now, pos.lat, pos.lon);
    if (!s) return { night: false, next: new Date(now.getTime() + 3600000) };
    const night = now < s.rise || now >= s.set;
    let next = now < s.rise ? s.rise : now < s.set ? s.set : ChAstro.sun(new Date(now.getTime() + 86400000), pos.lat, pos.lon).rise;
    return { night, next, rise: s.rise, set: s.set };
  }
  function applyTheme() {
    const mode = store.get('chegza-mode') || 'auto';
    const st = sunState();
    const night = mode === 'night' || (mode === 'auto' && st.night);
    document.documentElement.dataset.ch = night ? 'night' : 'day';
    document.documentElement.dataset.mode = mode;
    $$('[data-mode-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
    $$('[data-sun]').forEach(el => { el.textContent = st.rise ? `זריחה ${hm(st.rise)} · שקיעה ${hm(st.set)}` : ''; });
    clearTimeout(sunTimer);
    if (mode === 'auto') sunTimer = setTimeout(applyTheme, Math.min(st.next - Date.now() + 5000, 3600000));
  }
  const hm = d => d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mode-btn]'); if (!b) return;
    store.set('chegza-mode', b.dataset.modeBtn); applyTheme();
  });
  // הזריחה והשקיעה מחושבות לפי מרכז הארץ, בלי לבקש מהקוראים את המיקום שלהם.

  /* ---------- תאריך ---------- */
  function dates() {
    const now = new Date();
    let heb = '';
    try { heb = now.toLocaleDateString('he-IL-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {}
    const greg = now.toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $$('[data-date="he"]').forEach(el => el.textContent = heb);
    $$('[data-date="greg"]').forEach(el => el.textContent = greg);
  }

  /* ---------- הירח ---------- */
  // תמונת הירח של כל שעה. NASA מפרסמת סדרה לכל שנה, ולכן בסוף 2027 צריך להוסיף כאן את 2028.
  // בשנה שאין לה סדרה, או כשהתמונה לא נטענת, מוצג צילום של ירח מלא ששמור באתר עם הצל המחושב.
  const NASA = 'https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/';
  const FR = '/frames/730x730_1x1_30p.jpg/_jcr_content/items/moon.';
  const FRAMES = { 2026: NASA + 'a005500/a005587' + FR, 2027: NASA + 'a005600/a005691' + FR };
  const fmtDT = d => d.toLocaleString('he-IL', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const fmtT = d => d.toLocaleString('he-IL', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  function phaseName(pct, waxing) {
    if (pct < 2) return 'מולד';
    if (pct > 98) return 'ירח מלא';
    if (pct >= 45 && pct <= 55) return waxing ? 'רבע ראשון' : 'רבע אחרון';
    if (pct < 45) return waxing ? 'סהר מתמלא' : 'סהר מתמעט';
    return waxing ? 'ירח מתמלא' : 'ירח מתמעט';
  }
  function bucket(pct, waxing) { return pct < 3 ? 'new' : pct > 97 ? 'full' : waxing ? 'waxing' : 'waning'; }
  function until(d) {
    let m = Math.max(0, Math.round((d - Date.now()) / 60000));
    const days = Math.floor(m / 1440); m -= days * 1440;
    const h = Math.floor(m / 60); m -= h * 60;
    if (days) return `בעוד ${days} ימים ו־${h} שעות`;
    if (h) return `בעוד ${h} שעות ו־${m} דקות`;
    return `בעוד ${m} דקות`;
  }
  // ירח SVG מחושב: גיבוי בלבד, כשתמונת NASA לא נטענת
  let moonId = 0;
  function moonSvg(pct, waxing) {
    const k = pct / 100, r = 50, rx = Math.abs(1 - 2 * k) * r, sweep = k < 0.5 ? 0 : 1;
    const lit = `M0,-50 A50,50 0 0 1 0,50 A${rx.toFixed(2)},50 0 0 ${sweep} 0,-50Z`;
    const id = 'ml' + (++moonId), flip = `transform="scale(${waxing ? 1 : -1},1)"`;
    return `<svg viewBox="-52 -52 104 104" aria-hidden="true" class="moon-svg"><defs><clipPath id="${id}"><path d="${lit}" ${flip}/></clipPath></defs><circle r="50" class="moon-dark"/>` +
      `<path d="${lit}" class="moon-lit" ${flip}/><image href="/media/moon-full.jpg" x="-50" y="-50" width="100" height="100" clip-path="url(#${id})"/><circle r="50" class="moon-rim"/></svg>`;
  }
  function computed(now) {
    const y = now.getUTCFullYear(), base = FRAMES[y], h = Math.round((now - Date.UTC(y, 0, 1)) / 3600000);
    const ph = ChAstro.phases(now);
    return { img: base ? base + String(Math.min(h + 1, 8760)).padStart(4, '0') + '.jpg' : null,
      phase: ChAstro.illumination(now), age: (now - ph.prevNew) / 86400000, fetchedAt: Date.now(), calc: true };
  }
  let moon = null, imgOk = null;
  function loadMoon() {
    if (moon && Date.now() - moon.fetchedAt < 3600000) return;
    moon = computed(new Date()); imgOk = null; renderMoon();
  }
  function renderMoon() {
    if (!moon) return;
    const waxing = moon.age < 14.77, name = phaseName(moon.phase, waxing);
    const pct = moon.phase.toFixed(1) + '%', dir = waxing ? 'מתמלא' : 'מתמעט';
    $$('.js-moon').forEach(btn => {
      btn.setAttribute('aria-label', `הירח של השעה: ${name}, ${pct} מואר. לפתיחת נתונים`);
      let img = $('img', btn);
      if (!img) { img = document.createElement('img'); img.alt = ''; btn.append(img); }
      let svgBox = $('.moon-svgbox', btn);
      if (!svgBox) { svgBox = document.createElement('span'); svgBox.className = 'moon-svgbox'; btn.append(svgBox); }
      svgBox.innerHTML = moonSvg(moon.phase, waxing);
      if (moon.img && imgOk !== false) {
        img.onload = () => { imgOk = true; btn.classList.add('has-img'); };
        img.onerror = () => { imgOk = false; btn.classList.remove('has-img'); renderMoonText(); };
        if (img.getAttribute('src') !== moon.img) img.src = moon.img;
        else if (img.complete && img.naturalWidth) btn.classList.add('has-img');
      } else btn.classList.remove('has-img');
    });
    renderMoonText();
  }
  function srcLine() {
    return imgOk === false || !moon.img ? 'חישוב מקומי, על צילום ירח של NASA' : 'המחשת NASA · מתעדכנת מדי שעה';
  }
  function renderMoonText() {
    const waxing = moon.age < 14.77, name = phaseName(moon.phase, waxing);
    const map = { name, pct: moon.phase.toFixed(1) + '% מואר', dir: /מתמלא|מתמעט/.test(name) ? '' : (waxing ? 'מתמלא' : 'מתמעט'),
      age: `יום ${Math.floor(moon.age) + 1} במחזור`, src: srcLine() };
    $$('[data-moon]').forEach(el => { el.textContent = map[el.dataset.moon] ?? ''; });
  }

  // חלון הירח
  const dlg = document.createElement('dialog');
  dlg.className = 'ch-dlg moon-dlg'; dlg.setAttribute('aria-labelledby', 'mdT');
  dlg.innerHTML = `<div class="md-wrap"><div class="md-art"><button type="button" class="js-moon md-moon" tabindex="-1"></button></div>
    <div class="md-info"><h2 id="mdT"></h2><p class="md-note"></p><div class="md-next"><div><b id="mdF"></b><span id="mdFd"></span></div><div><b id="mdN"></b><span id="mdNd"></span></div></div>
    <dl id="mdD"></dl><div class="md-rel"><h3>לקרוא עכשיו</h3><ul id="mdR"></ul></div>
    <p class="md-credit">המחשה: <a href="https://svs.gsfc.nasa.gov/${new Date().getUTCFullYear() > 2026 ? 5691 : 5587}" rel="noopener">NASA's Scientific Visualization Studio, Moon Phase and Libration</a> · אחוז ההארה, זמני המולד והירח המלא: חישוב לפי ז׳אן מיוס, Astronomical Algorithms.</p>
    <p class="md-credit" id="mdS"></p><button type="button" class="ch-close" data-close>סגירה</button></div></div>`;
  function openMoon() {
    if (!moon) return;
    if (!dlg.isConnected) document.body.append(dlg);
    renderMoon();
    const waxing = moon.age < 14.77, ph = ChAstro.phases(new Date());
    $('#mdT', dlg).textContent = phaseName(moon.phase, waxing);
    $('.md-note', dlg).textContent = imgOk === false || !moon.img
      ? 'הצל מחושב כאן לפי מיקום הירח בפועל, על צילום ירח מלא של NASA. זה לא צילום חי.'
      : 'המחשה אסטרונומית של NASA, לפי מיקום הירח בפועל. מתעדכנת מדי שעה. זה לא צילום חי.';
    $('#mdF', dlg).textContent = 'ירח מלא ' + until(ph.nextFull); $('#mdFd', dlg).textContent = fmtDT(ph.nextFull);
    $('#mdN', dlg).textContent = 'מולד ' + until(ph.nextNew); $('#mdNd', dlg).textContent = fmtDT(ph.nextNew);
    const rows = [['אחוז הארה', moon.phase.toFixed(1) + '%'], ['כיוון', waxing ? 'מתמלא' : 'מתמעט'], ['גיל הירח', moon.age.toFixed(1) + ' ימים מהמולד']];
    if (!moon.calc) rows.push(['מרחק מכדור הארץ', Math.round(moon.distance).toLocaleString('he-IL') + ' ק״מ'],
      ['קוטר נראה', (moon.diameter / 60).toFixed(1) + ' דקות קשת'], ['עלייה ישרה (J2000)', (moon.ra / 15).toFixed(2) + ' שעות'],
      ['נטייה (J2000)', moon.dec.toFixed(2) + '°'], ['ליברציה', `${moon.libLon.toFixed(1)}° אורך, ${moon.libLat.toFixed(1)}° רוחב`]);
    $('#mdD', dlg).innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    const rel = window.CHEGZA_RELATED || []; $('.md-rel', dlg).hidden = !rel.length;
    $('#mdR', dlg).innerHTML = rel.map(([t, h]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`).join('');
    $('#mdS', dlg).textContent = srcLine();
    dlg.showModal();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.js-moon') && !e.target.closest('.md-moon')) openMoon();
    if (e.target.closest('[data-close]')) e.target.closest('dialog')?.close();
    if (e.target.tagName === 'DIALOG') e.target.close();
  });

  /* ---------- מסר יומי ---------- */
  const today = () => new Date().toLocaleDateString('en-CA');
  function showMsg(text, animate) {
    const box = $('#msgText'); if (!box) return;
    box.textContent = '';
    box.classList.toggle('revealed', true);
    if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { box.textContent = text; }
    else text.split(' ').forEach((w, i) => {
      const s = document.createElement('span'); s.className = 'w'; s.style.animationDelay = (i * 70) + 'ms';
      s.textContent = w + ' '; box.append(s);
    });
    $$('[data-msg-after]').forEach(el => el.hidden = false);
    const btn = $('#msgBtn'); if (btn) { btn.textContent = 'המסר היומי שלך'; btn.disabled = true; }
  }
  function initMsg() {
    if (!$('#msgText')) return; // באתר הזה המסר נפתח בחלון סטורי (draw.js)
    const saved = store.get('chegza-msg');
    if (saved && saved.day === today()) showMsg(saved.text, false);
    $('#msgBtn')?.addEventListener('click', () => {
      const pool = (window.CHEGZA_MESSAGES && window.CHEGZA_MESSAGES.length) ? window.CHEGZA_MESSAGES : MESSAGES;
      const text = pool[Math.floor(Math.random() * pool.length)];
      store.set('chegza-msg', { day: today(), text }); showMsg(text, true);
    });
    $('#msgExport')?.addEventListener('click', exportStory);
  }
  // ייצוא סטורי 9:16
  async function exportStory() {
    const saved = store.get('chegza-msg'); if (!saved) return;
    try { await document.fonts.ready; } catch (e) {}
    const cs = getComputedStyle(document.documentElement);
    const v = n => cs.getPropertyValue(n).trim();
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
    const x = c.getContext('2d'); x.direction = 'rtl';
    x.fillStyle = v('--bg') || '#F3EEE4'; x.fillRect(0, 0, 1080, 1920);
    x.strokeStyle = v('--line') || '#111'; x.lineWidth = 3; x.strokeRect(60, 60, 960, 1800);
    x.fillStyle = v('--accent') || '#A3241B'; x.textAlign = 'right';
    x.font = `700 44px ${v('--f-body') || 'sans-serif'}`; x.fillText('מסר יומי', 980, 170);
    x.fillStyle = v('--ink') || '#111';
    x.font = `400 40px ${v('--f-body') || 'sans-serif'}`;
    x.fillText(new Date().toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' }), 980, 230);
    x.font = `700 84px ${v('--f-head') || 'serif'}`;
    const words = saved.text.split(' '), lines = []; let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > 840 && line) { lines.push(line); line = w; } else line = t; }
    lines.push(line);
    const lh = 112, top = 960 - (lines.length * lh) / 2;
    lines.forEach((l, i) => x.fillText(l, 980, top + i * lh));
    x.font = `900 120px ${v('--f-head') || 'serif'}`; x.textAlign = 'center'; x.fillText('צֶ׳גָזָה', 540, 1700);
    x.font = `400 36px ${v('--f-body') || 'sans-serif'}`; x.fillText('מגזין מיסטיקה, כישוף ומגיה', 540, 1770);
    c.toBlob(b => {
      const url = URL.createObjectURL(b);
      let d = $('#storyDlg');
      if (!d) {
        d = document.createElement('dialog'); d.id = 'storyDlg'; d.className = 'ch-dlg story-dlg';
        d.innerHTML = `<div class="sd-wrap"><img alt="המסר היומי כתמונת סטורי"><p>לשמירה: לחיצה ארוכה על התמונה, או <a download="chegza-message.png">הורדה</a>.</p><button type="button" class="ch-close" data-close>סגירה</button></div>`;
        document.body.append(d);
      }
      $('img', d).src = url; $('a', d).href = url; d.showModal();
    }, 'image/png');
  }

  /* ---------- כתבה: ניתוב, התקדמות קריאה, הערות שוליים, הגדלה ---------- */
  function route() {
    const art = location.hash === '#article';
    $$('[data-view]').forEach(el => el.hidden = (el.dataset.view === 'article') !== art);
    if (art || location.hash === '#home') window.scrollTo(0, 0);
    else if (location.hash) $(location.hash)?.scrollIntoView();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', () => {
    const p = $('#readProg'); const a = $('[data-view="article"]'); if (!p || !a || a.hidden) return;
    const h = a.offsetHeight - innerHeight, y = scrollY - a.offsetTop;
    p.style.transform = `scaleX(${Math.min(1, Math.max(0, y / h))})`;
  }, { passive: true });
  document.addEventListener('click', e => {
    const f = e.target.closest('.fnref'); if (f) {
      const pop = document.getElementById('fnp' + f.dataset.fn); if (!pop) return;
      pop.hidden = !pop.hidden; f.setAttribute('aria-expanded', String(!pop.hidden));
    }
    const z = e.target.closest('[data-zoom]'); if (z) {
      let d = $('#zoomDlg');
      if (!d) { d = document.createElement('dialog'); d.id = 'zoomDlg'; d.className = 'ch-dlg zoom-dlg'; document.body.append(d); }
      const fig = z.closest('figure').cloneNode(true); $$('[data-zoom]', fig).forEach(b => b.remove());
      d.innerHTML = ''; d.append(fig);
      const cl = document.createElement('button'); cl.type = 'button'; cl.className = 'ch-close'; cl.dataset.close = ''; cl.textContent = 'סגירה'; d.append(cl);
      d.showModal();
    }
  });
  $$('form[data-news]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const o = $('[data-news-ok]', f); if (o) o.hidden = false;
  }));

  /* ---------- הפעלה ---------- */
  applyTheme(); dates(); initMsg(); route(); loadMoon();
  (function hourly() {
    const n = new Date(), ms = ((59 - n.getMinutes()) * 60 + (60 - n.getSeconds())) * 1000 + 20000;
    setTimeout(() => { loadMoon(); dates(); hourly(); }, ms);
  })();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { applyTheme(); if (moon && Date.now() - moon.fetchedAt > 3600000) loadMoon(); }
  });
}
