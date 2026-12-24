// חישובי הירח והשמש. הקובץ רץ בדפדפן וגם בשרת (עמודי /moon).
// חישובים אסטרונומיים לפי Jean Meeus, Astronomical Algorithms (מהדורה 2), פרקים 48–49
globalThis.ChAstro = (() => {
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
