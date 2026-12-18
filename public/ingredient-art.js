/* צ׳גזה – איורי מרכיבים (דוגמה).
   ליטוגרפיות צבעוניות (לא תחריטים) מ־Köhler's Medizinal-Pflanzen (גרה, 1887), איורים של אמני הספר (וולטר מילר ואחרים).
   נחלת הכלל, מתוך ויקישיתוף. לא נוצרו ב־AI. החיתוך והגוון הירוק נעשים בדפדפן, הקובץ המקורי לא משתנה. */
window.ChArt = (() => {
  const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
  const CREDIT = 'Köhler’s Medizinal-Pflanzen, גרה 1887. נחלת הכלל, ויקישיתוף';
  // מונח → קובץ, גודל התמונה (רוחב 500), ותיבת חיתוך ריבועית [x, y, צלע]
  const ART = {
    'תפוח': { p: 'c/c9/Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg', h: 628, c: [100, 410, 180], name: 'Malus domestica, תפוח' },
    'חיטה': { p: '0/01/Triticum_aestivum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-274.jpg', h: 609, c: [330, 55, 140], name: 'Triticum aestivum, חיטה' },
    'זרעי קנבוס': { p: 'f/f9/Cannabis_sativa_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-026.jpg', h: 650, c: [150, 150, 200], name: 'Cannabis sativa, קנבוס' },
    'בוטנים': { p: 'a/a4/Arachis_hypogaea_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-163.jpg', h: 650, c: [150, 150, 200], name: 'Arachis hypogaea, בוטן' }
  };
  // מסנן SVG: כל קו בתחריט הופך לדיו בגוון ירוק זית אחד, והנייר הלבן נעשה שקוף
  const M = (r, g, b) => `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} -0.34 -1.144 -0.116 1.55 0`;
  const addFilters = () => { if (document.getElementById('chOlive')) return;
    const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = `<svg width="0" height="0"><filter id="chOlive" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${M(.37, .42, .16)}"/></filter><filter id="chOliveNight" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${M(.68, .72, .44)}"/></filter></svg>`;
    document.body.prepend(d); };
  if (document.body) addFilters(); else document.addEventListener('DOMContentLoaded', addFilters);
  const url = a => W + a.p + '/500px-' + a.p.split('/').pop();
  const style = a => { const [x, y, s] = a.c;
    return `background-image:url('${url(a)}');background-size:${(500 / s * 100).toFixed(2)}% auto;background-position:${(x / (500 - s) * 100).toFixed(2)}% ${(y / (a.h - s) * 100).toFixed(2)}%`; };
  const get = t => ART[String(t || '').trim()];
  const html = (t, cls = '') => { const a = get(t); return a ? `<span class="iart ${cls}" role="img" aria-label="${a.name}" title="${a.name}" style="${style(a)}"></span>` : ''; };
  return { html, has: t => !!get(t), terms: Object.keys(ART), CREDIT, ART };
})();
