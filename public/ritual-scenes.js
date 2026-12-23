// תצוגת הכשפים: יצירות וחפצים אמיתיים, הגלילה נכנסת לתוך התמונה, והפרט נפתח אל הכשף הבא.
// from = המלבן שבתוכו נשארת התמונה בפתיחה, to = הפרט, f = הנקודה שממנה נפתחת התמונה הבאה (שברים מהתמונה המלאה)
window.ChScenes = (() => {
  const T = 'https://upload.wikimedia.org/wikipedia/commons/thumb/', F = 'https://commons.wikimedia.org/wiki/File:';
  const th = (p, n) => `${T}${p}/${n}/1920px-${n}`;
  const S = [
    { id: 'ru-whitsun-wreath', t: 'זרים על פני הנחל', k: 'רוסיה, המאה ה־19', src: th('1/17', 'Firs_Sergejevitch_Zhuravlev_M%C3%A4dchen_in_Tracht_mit_Blumenkranz.jpg'), w: 4164, h: 4890,
      from: [.01, .01, .98, .98], o: [.52, .28], to: [.22, .06, .56, .26], f: [.51, .125],
      d: 'זורקים את הזר לנחל ומסתכלים. צף ביציבות: נישואים טובים וחיים ארוכים. מסתובב במקום: צרה.',
      alt: 'ציור: נערה בחולצה לבנה ומחרוזת אדומה, עם זר פרחי שדה על הראש',
      c: 'פירס ז׳וראבלב, נערה עם זר פרחים, שנות ה־90 של המאה ה־19. הציור מראה את הזר, לא את הטקס עצמו.', l: F + 'Firs_Sergejevitch_Zhuravlev_M%C3%A4dchen_in_Tracht_mit_Blumenkranz.jpg', p: 'נחלת הכלל' },
    { id: 'apple-mirror', t: 'תפוח מול המראה', k: 'סקוטלנד, 1786', left: true, src: th('7/73', 'The_Penitent_Magdalen_MET_DT7252.jpg'), w: 2515, h: 3633,
      from: [.005, .005, .99, .98], o: [.6, .3], to: [.56, .19, .38, .3], f: [.746, .285],
      d: 'לוקחים נר והולכים לבד אל מראה. אוכלים תפוח, ולפי המסורת הפנים של בן הזוג העתידי יופיעו מעבר לכתף.',
      alt: 'ציור: אישה יושבת בחושך מול מראה מוזהבת ונר דולק שמשתקף בה',
      c: 'ז׳ורז׳ דה לה טור, ״מריה מגדלנה המתחרטת״, בערך 1640, מוזיאון המטרופוליטן. בציור יש מראה ונר, לא הטקס עצמו.', l: F + 'The_Penitent_Magdalen_MET_DT7252.jpg', p: 'נחלת הכלל' },
    { id: 'witch-bottle', t: 'בקבוק המכשפה', k: 'אנגליה, המאה ה־17', src: th('d/df', 'Witch_Bottle_on_display_in_the_London_Guildhall.jpg'), w: 3091, h: 4747,
      from: [0, .02, .9, .96], to: [.43, .17, .27, .3], f: [.545, .285],
      d: 'שתן של החולה, שלושה מסמרים או סיכות, ובקבוק סגור. מחזיקים אותו חם, כדי שהכישוף יחזור אל המכשפה.',
      alt: 'צילום: בקבוק חרס חום ועגול עם פני גבר מזוקן על הצוואר',
      c: 'בקבוק ששימש כבקבוק מכשפה, מוצג בגילדהול, לונדון.', l: F + 'Witch_Bottle_on_display_in_the_London_Guildhall.jpg', p: 'צילום: Ethan Doyle White, CC BY-SA 4.0' }];
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => cl((t - a) / (b - a)), ease = x => x * x * (3 - 2 * x);
  const html = link => `<section class="rz" aria-label="שלושה כשפים מהמאגר" style="--n:${S.length}"><div class="rz-st">${S.map((s, i) => `<article class="rz-s${s.left ? ' lft' : ''}" data-i="${i}"><img src="${s.src}" width="1920" height="${Math.round(1920 * s.h / s.w)}" alt="${s.alt}"${i ? '' : ' fetchpriority="high"'} decoding="async"><div class="rz-sh"></div>
    <div class="rz-a"><small>${s.k}</small><h2>${s.t}</h2></div>
    <div class="rz-b"><p>${s.d}</p><a class="rz-go" href="${link(s.id)}">לטקס המלא ולמקור</a><p class="rz-c">${s.c} <a href="${s.l}" target="_blank" rel="noopener">${s.p}</a></p></div></article>`).join('')}
    <a class="rz-skip" href="#rz-end">לכל הטקסים</a></div></section><div id="rz-end"></div>`;
  function start(host) {
    const root = host.querySelector('.rz'); if (!root || matchMedia('(prefers-reduced-motion:reduce)').matches) { root && root.classList.add('still'); return; }
    const st = root.querySelector('.rz-st'), L = [...root.querySelectorAll('.rz-s')].map(e => ({ e, img: e.querySelector('img'), a: e.querySelector('.rz-a'), b: e.querySelector('.rz-b') }));
    let W, H, wide, raf = 0;
    // מצלמה: התמונה תמיד ממלאת את המסך ונשארת בתוך המלבן שהוגדר
    const cam = (s, r, pt, an) => { const iw = 1920, ih = 1920 * s.h / s.w, k = Math.max(W / (r[2] * iw), H / (r[3] * ih));
      const x = cl(W * an[0] - pt[0] * iw * k, W - (r[0] + r[2]) * iw * k, -r[0] * iw * k), y = cl(H * an[1] - pt[1] * ih * k, H - (r[1] + r[3]) * ih * k, -r[1] * ih * k); return [k, x, y]; };
    const mid = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
    const at = (s, t) => { const an = wide ? [s.left ? .66 : .34, .5] : [.5, .34], A = cam(s, s.from, s.o || [mid(s.to)[0], wide ? mid(s.to)[1] : mid(s.from)[1]], wide ? [s.left ? .6 : .36, .5] : [.5, .5]);
      // בפרט מותר לצאת מהמלבן, עד גבולות המלבן הפותח
      const r = s.to, ih = 1920 * s.h / s.w, kk = Math.max(A[0] * 1.35, wide ? Math.min(W * .72 / (r[2] * 1920), H / (r[3] * ih)) : Math.min(W / (r[2] * 1920), H * .62 / (r[3] * ih)));
      const e = ease(t), k = A[0] * Math.pow(kk / A[0], e), m = mid(r), f = s.from;
      const lim = (v, lo, hi) => cl(v, lo, hi);
      const Bx = lim(W * an[0] - m[0] * 1920 * kk, W - (f[0] + f[2]) * 1920 * kk, -f[0] * 1920 * kk), By = lim(H * an[1] - m[1] * ih * kk, H - (f[1] + f[3]) * ih * kk, -f[1] * ih * kk);
      // נקודת המרכז נעה בקו ישר בתוך התמונה, כך שהתנועה מרגישה כמו התקרבות
      const g = kk === A[0] ? e : (1 / A[0] - 1 / k) / (1 / A[0] - 1 / kk), px = (W / 2 - A[1]) / A[0], py = (H / 2 - A[2]) / A[0], qx = (W / 2 - Bx) / kk, qy = (H / 2 - By) / kk;
      const cx = px + (qx - px) * g, cy = py + (qy - py) * g; return [k, W / 2 - cx * k, H / 2 - cy * k]; };
    const draw = () => { raf = 0; const box = root.getBoundingClientRect(), span = (root.offsetHeight - H) / S.length, q = cl(-box.top / span, 0, S.length - .0001), i = Math.floor(q), t = q - i, last = i === S.length - 1;
      L.forEach((o, j) => { const on = j === i || (j === i + 1 && t > .8); o.e.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; const s = S[j], u = j === i ? t : 0, c = at(s, seg(u, .06, .62));
        o.img.style.transform = `translate3d(${c[1]}px,${c[2]}px,0) scale(${c[0]})`; o.e.style.zIndex = j - i;
        o.a.style.opacity = 1 - seg(u, .22, .36); o.a.style.transform = `translateY(${-30 * seg(u, .1, .36)}px)`;
        const b = seg(u, .44, .58) * (last ? 1 : 1 - seg(u, .8, .86)); o.b.style.opacity = b; o.b.style.visibility = b > .05 && on ? 'visible' : 'hidden'; o.b.style.transform = `translateY(${24 * (1 - seg(u, .44, .58))}px)`;
        if (j === i) { o.e.style.clipPath = 'none'; o.c = c; } });
      const n = L[i + 1]; if (n && t > .8) { const s = S[i], c = L[i].c, x = s.f[0] * 1920 * c[0] + c[1], y = s.f[1] * 1920 * s.h / s.w * c[0] + c[2], z = seg(t, .82, .99); n.e.style.clipPath = `circle(${z * z * Math.hypot(Math.max(x, W - x), Math.max(y, H - y))}px at ${x}px ${y}px)`; } };
    const ask = () => { if (!root.isConnected) { removeEventListener('scroll', ask); removeEventListener('resize', size); return; } if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => { W = st.clientWidth; H = st.clientHeight; wide = W > 820; ask(); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', size); size();
    root.querySelector('.rz-skip').addEventListener('click', e => { e.preventDefault(); host.querySelector('#rz-end').scrollIntoView(); });
  }
  return { html, start, S };
})();
