// חישובים אסטרונומיים לפי Jean Meeus, Astronomical Algorithms (מהדורה 2), פרקים 48–49
const ChAstro = (() => {
  const R = Math.PI / 180, sin = x => Math.sin(x * R), cos = x => Math.cos(x * R);
  const norm = x => ((x % 360) + 360) % 360;
  const DT = 69 / 86400; // ΔT משוער (TT−UTC) בימים
  const jdFromDate = d => d.getTime() / 86400000 + 2440587.5;
  const dateFromJd = jd => new Date((jd - 2440587.5) * 86400000);

  // זמן אמיתי של מולד (q=0) או ירח מלא (q=0.5) עבור k שלם, פרק 49
  function phaseJde(k, q) {
    k += q;
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
    const E = 1 - 0.002516 * T - 0.0000074 * T2;
    const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3;
    const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
    const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
    const Om = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
    const full = q === 0.5;
    const c = full
      ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209]
      : [-0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208];
    jde += c[0] * sin(Mp) + c[1] * E * sin(M) + c[2] * sin(2 * Mp) + c[3] * sin(2 * F)
      + c[4] * E * sin(Mp - M) + c[5] * E * sin(Mp + M) + c[6] * E * E * sin(2 * M)
      - 0.00111 * sin(Mp - 2 * F) - 0.00057 * sin(Mp + 2 * F) + 0.00056 * E * sin(2 * Mp + M)
      - 0.00042 * sin(3 * Mp) + 0.00042 * E * sin(M + 2 * F) + 0.00038 * E * sin(M - 2 * F)
      - 0.00024 * E * sin(2 * Mp - M) - 0.00017 * sin(Om) - 0.00007 * sin(Mp + 2 * M)
      + 0.00004 * sin(2 * Mp - 2 * F) + 0.00004 * sin(3 * M) + 0.00003 * sin(Mp + M - 2 * F)
      + 0.00003 * sin(2 * Mp + 2 * F) - 0.00003 * sin(Mp + M + 2 * F) + 0.00003 * sin(Mp - M + 2 * F)
      - 0.00002 * sin(Mp - M - 2 * F) - 0.00002 * sin(3 * Mp + M) + 0.00002 * sin(4 * Mp);
    // תיקונים פלנטריים A1–A14
    const A = [
      [299.77 + 0.107408 * k - 0.009173 * T2, 0.000325], [251.88 + 0.016321 * k, 0.000165],
      [251.83 + 26.651886 * k, 0.000164], [349.42 + 36.412478 * k, 0.000126],
      [84.66 + 18.206239 * k, 0.00011], [141.74 + 53.303771 * k, 0.000062],
      [207.14 + 2.453732 * k, 0.00006], [154.84 + 7.30686 * k, 0.000056],
      [34.52 + 27.261239 * k, 0.000047], [207.19 + 0.121824 * k, 0.000042],
      [291.34 + 1.844379 * k, 0.00004], [161.72 + 24.198154 * k, 0.000037],
      [239.56 + 25.513099 * k, 0.000035], [331.55 + 3.592518 * k, 0.000023]];
    for (const [a, w] of A) jde += w * sin(a);
    return jde;
  }

  // המולד והירח המלא הקרובים, והמולד הקודם
  function phases(now = new Date()) {
    const jd = jdFromDate(now) + DT;
    const yr = now.getUTCFullYear() + (now - Date.UTC(now.getUTCFullYear(), 0, 1)) / 31557600000;
    let k = Math.floor((yr - 2000) * 12.3685) - 2;
    let prevNew = null, nextNew = null, nextFull = null;
    for (let i = 0; i < 8 && !(nextNew && nextFull); i++, k++) {
      const n = phaseJde(k, 0), f = phaseJde(k, 0.5);
      if (n <= jd) prevNew = n; else if (!nextNew) nextNew = n;
      if (f > jd && !nextFull) nextFull = f;
    }
    const toDate = j => dateFromJd(j - DT);
    return { prevNew: toDate(prevNew), nextNew: toDate(nextNew), nextFull: toDate(nextFull) };
  }

  // אחוז ההארה, פרק 48 (דיוק של כעשירית אחוז) – גיבוי כשאין נתוני NASA
  function illumination(now = new Date()) {
    const T = (jdFromDate(now) + DT - 2451545) / 36525;
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    const i = 180 - D - 6.289 * sin(Mp) + 2.1 * sin(M) - 1.274 * sin(2 * D - Mp)
      - 0.658 * sin(2 * D) - 0.214 * sin(2 * Mp) - 0.11 * sin(D);
    return (1 + cos(i)) / 2 * 100;
  }

  return { phases, illumination };
})();

// זריחה ושקיעה (משוואת הזריחה, דיוק של דקות ספורות)
ChAstro.sun = function (date, lat, lon) {
  const R = Math.PI / 180;
  const jd = date.getTime() / 86400000 + 2440587.5;
  const n = Math.round(jd - 2451545 + 0.0008);
  const Js = n - lon / 360;
  const M = (357.5291 + 0.98560028 * Js) % 360;
  const C = 1.9148 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R) + 0.0003 * Math.sin(3 * M * R);
  const L = (M + C + 180 + 102.9372) % 360;
  const Jt = 2451545 + Js + 0.0053 * Math.sin(M * R) - 0.0069 * Math.sin(2 * L * R);
  const sd = Math.sin(L * R) * Math.sin(23.44 * R), cd = Math.cos(Math.asin(sd));
  const cw = (Math.sin(-0.833 * R) - Math.sin(lat * R) * sd) / (Math.cos(lat * R) * cd);
  if (cw > 1 || cw < -1) return null;
  const w = Math.acos(cw) / R;
  const d = j => new Date((j - 2440587.5) * 86400000);
  return { rise: d(Jt - w / 360), set: d(Jt + w / 360) };
};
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
  let pos = store.get('chegza-pos') || DEFAULT_POS, sunTimer = null;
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
  if (navigator.geolocation && !store.get('chegza-pos')) {
    try {
      navigator.geolocation.getCurrentPosition(p => {
        pos = { lat: p.coords.latitude, lon: p.coords.longitude }; store.set('chegza-pos', pos); applyTheme();
      }, () => {}, { timeout: 8000, maximumAge: 86400000 });
    } catch (e) {}
  }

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
  const API = 'https://svs.gsfc.nasa.gov/api/dialamoon/';
  const FRAMES = { 2026: 'https://svs.gsfc.nasa.gov/vis/a000000/a005500/a005587/frames/730x730_1x1_30p/moon.' };
  const MKEY = 'chegza-moon-v1', MAX_CACHE_H = 6;
  const stamp = d => d.toISOString().slice(0, 16);
  const https = u => String(u || '').replace(/^http:/, 'https:');
  const fmtDT = d => d.toLocaleString('he-IL', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const fmtT = d => d.toLocaleString('he-IL', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  const RELATED = {
    new: [['החושך שלפני: על לילות המולד במסורת', '#article'], ['איך מתחילים טקס כשאין כלום', '#article']],
    waxing: [['להוסיף, לא לתקן: על כוונות שגדלות', '#article'], ['קמע הצמיחה בארכיון', '#archive']],
    full: [['למה פחדו מהלילה המואר?', '#article'], ['הירח המלא באמנות', '#article']],
    waning: [['אמנות הוויתור: על ניקוי וסילוק', '#article'], ['מלח, ברזל ועין', '#article']]
  };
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
  function moonSvg(pct, waxing) {
    const k = pct / 100, r = 50, rx = Math.abs(1 - 2 * k) * r, sweep = k < 0.5 ? 0 : 1;
    const lit = `M0,-50 A50,50 0 0 1 0,50 A${rx.toFixed(2)},50 0 0 ${sweep} 0,-50Z`;
    return `<svg viewBox="-52 -52 104 104" aria-hidden="true" class="moon-svg"><circle r="50" class="moon-dark"/>` +
      `<path d="${lit}" class="moon-lit" transform="scale(${waxing ? 1 : -1},1)"/><circle r="50" class="moon-rim"/></svg>`;
  }
  async function fromApi(now) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
    try {
      const r = await fetch(API + stamp(now), { signal: ctl.signal, cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json(); if (!j.image || !j.image.url) throw new Error('no image');
      return { img: https(j.image.url), time: j.time, phase: +j.phase, age: +j.age, distance: +j.distance, diameter: +j.diameter,
        ra: +j.j2000_ra, dec: +j.j2000_dec, libLon: +j.subearth_lon, libLat: +j.subearth_lat, fetchedAt: Date.now() };
    } finally { clearTimeout(t); }
  }
  function computed(now) {
    const y = now.getUTCFullYear(), base = FRAMES[y], h = Math.round((now - Date.UTC(y, 0, 1)) / 3600000);
    const ph = ChAstro.phases(now);
    return { img: base ? base + String(Math.min(h + 1, 8760)).padStart(4, '0') + '.jpg' : null,
      phase: ChAstro.illumination(now), age: (now - ph.prevNew) / 86400000, fetchedAt: Date.now(), calc: true };
  }
  let moon = null, msrc = 'api', imgOk = null;
  const preload = u => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = u; });
  async function loadMoon() {
    const now = new Date(), c = store.get(MKEY);
    // הצגה מיידית: מהזיכרון אם עדכני (עד שעה), אחרת מחישוב מקומי עם תמונת השעה מ־NASA
    if (!moon || Date.now() - moon.fetchedAt > 3600000) {
      if (c && Date.now() - c.fetchedAt < 3600000) { moon = c; msrc = 'api'; }
      else { moon = computed(now); msrc = 'loading'; }
      imgOk = null; renderMoon();
      if (msrc === 'api') return;
    }
    try {
      const m = await fromApi(now); store.set(MKEY, m);
      if (m.img !== moon.img && !(await preload(m.img))) throw new Error('img');
      moon = m; msrc = 'api'; imgOk = null; renderMoon();
    } catch (e) {
      if (c && Date.now() - c.fetchedAt < MAX_CACHE_H * 3600000 && msrc !== 'api') { moon = c; msrc = 'cache'; imgOk = null; renderMoon(); }
      else if (msrc === 'loading') { msrc = 'calc'; renderMoonText(); }
    }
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
    const upd = fmtT(new Date(moon.fetchedAt));
    if (imgOk === false) return 'חישוב מקומי · תמונת NASA לא נטענה';
    if (msrc === 'api') return `המחשת NASA · מתעדכנת מדי שעה · ${upd}`;
    if (msrc === 'loading') return 'המחשת NASA · מתעדכנת מדי שעה';
    if (msrc === 'cache') return `NASA לא זמינה · עודכן לאחרונה ${upd}`;
    return `NASA לא זמינה · חושב מקומית ${upd}`;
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
    <p class="md-credit">המחשה: <a href="https://svs.gsfc.nasa.gov/5587" rel="noopener">NASA's Scientific Visualization Studio, Moon Phase and Libration 2026</a> · נתונים: <a href="https://svs.gsfc.nasa.gov/help/" rel="noopener">Dial-A-Moon API</a> · זמני המולד והירח המלא: חישוב לפי ז׳אן מיוס, Astronomical Algorithms.</p>
    <p class="md-credit" id="mdS"></p><button type="button" class="ch-close" data-close>סגירה</button></div></div>`;
  function openMoon() {
    if (!moon) return;
    if (!dlg.isConnected) document.body.append(dlg);
    renderMoon();
    const waxing = moon.age < 14.77, ph = ChAstro.phases(new Date());
    $('#mdT', dlg).textContent = phaseName(moon.phase, waxing);
    $('.md-note', dlg).textContent = imgOk === false || !moon.img
      ? 'מופע הירח מחושב כאן מקומית, כי תמונת NASA לא נטענה. באתר עצמו תוצג ההמחשה האסטרונומית של NASA, שמתעדכנת מדי שעה.'
      : 'המחשה אסטרונומית של NASA, לפי מיקום הירח בפועל. מתעדכנת מדי שעה. זה לא צילום חי.';
    $('#mdF', dlg).textContent = 'ירח מלא ' + until(ph.nextFull); $('#mdFd', dlg).textContent = fmtDT(ph.nextFull);
    $('#mdN', dlg).textContent = 'מולד ' + until(ph.nextNew); $('#mdNd', dlg).textContent = fmtDT(ph.nextNew);
    const rows = [['אחוז הארה', moon.phase.toFixed(1) + '%'], ['כיוון', waxing ? 'מתמלא' : 'מתמעט'], ['גיל הירח', moon.age.toFixed(1) + ' ימים מהמולד']];
    if (!moon.calc) rows.push(['מרחק מכדור הארץ', Math.round(moon.distance).toLocaleString('he-IL') + ' ק״מ'],
      ['קוטר נראה', (moon.diameter / 60).toFixed(1) + ' דקות קשת'], ['עלייה ישרה (J2000)', (moon.ra / 15).toFixed(2) + ' שעות'],
      ['נטייה (J2000)', moon.dec.toFixed(2) + '°'], ['ליברציה', `${moon.libLon.toFixed(1)}° אורך, ${moon.libLat.toFixed(1)}° רוחב`]);
    $('#mdD', dlg).innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
    $('#mdR', dlg).innerHTML = RELATED[bucket(moon.phase, waxing)].map(([t, h]) => `<li><a href="${h}" data-close>${esc(t)}</a></li>`).join('');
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
