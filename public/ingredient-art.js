/* צ׳גזה – איורי מרכיבים (דוגמה).
   תחריטים בוטניים מ־Köhler's Medizinal-Pflanzen (גרה, 1887), איורים של אמני הספר (וולטר מילר ואחרים).
   נחלת הכלל, מתוך ויקישיתוף. לא נוצרו ב־AI. החיתוך והגוון הירוק נעשים בדפדפן, הקובץ המקורי לא משתנה. */
window.ChArt = (() => {
  const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
  const CREDIT = 'Köhler’s Medizinal-Pflanzen, גרה 1887. נחלת הכלל, ויקישיתוף';
  // מונח → קובץ, גודל התמונה (רוחב 500), ותיבת חיתוך ריבועית [x, y, צלע]
  const ART = {
    'אגוזים': { p: 'b/b1/Juglans_regia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-081.jpg', h: 658, c: [5, 497, 112], name: 'Juglans regia, אגוז המלך' },
    'תפוח': { p: 'c/c9/Malus_domestica_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-108.jpg', h: 628, c: [105, 420, 170], name: 'Malus domestica, תפוח' },
    'חיטה': { p: '0/01/Triticum_aestivum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-274.jpg', h: 609, c: [330, 55, 140], name: 'Triticum aestivum, חיטה' },
    'קינמון': { p: '2/24/Cinnamomum_verum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-182.jpg', h: 641, c: [280, 415, 185], name: 'Cinnamomum verum, קינמון' }
  };
  const url = a => W + a.p + '/500px-' + a.p.split('/').pop();
  const style = a => { const [x, y, s] = a.c;
    return `background-image:url('${url(a)}');background-size:${(500 / s * 100).toFixed(2)}% auto;background-position:${(x / (500 - s) * 100).toFixed(2)}% ${(y / (a.h - s) * 100).toFixed(2)}%`; };
  const get = t => ART[String(t || '').trim()];
  const html = (t, cls = '') => { const a = get(t); return a ? `<span class="iart ${cls}" role="img" aria-label="${a.name}" title="${a.name}" style="${style(a)}"></span>` : ''; };
  return { html, has: t => !!get(t), terms: Object.keys(ART), CREDIT, ART };
})();
