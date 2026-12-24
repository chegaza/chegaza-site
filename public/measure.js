// מדידת שימוש בלי עוגיות: מקורות תנועה, עמודים ופעולות. נשלח רק שם הפעולה, אף פעם לא מה שנכתב בטפסים.
(function () {
  const SITE_ID = ''; // מזהה האתר מ־Umami. כל עוד הוא ריק, שום דבר לא נטען ולא נמדד
  if (!SITE_ID || location.hostname !== 'chegaza.com') return;
  try { if (localStorage.getItem('umami.disabled')) return; } catch (e) {}

  const s = document.createElement('script');
  s.defer = true; s.src = 'https://cloud.umami.is/script.js'; s.dataset.websiteId = SITE_ID;
  document.head.append(s);
  const track = name => { try { if (window.umami) window.umami.track(name); } catch (e) {} };

  // טפסים: נספרת רק שליחה שהצליחה
  const FORMS = { '/api/subscribe': 'הרשמה לניוזלטר', '/api/inquiries': 'פנייה על טקס או סדנה', '/api/testimonies': 'שליחת טקס מהמשפחה' };
  const send = window.fetch;
  window.fetch = function (u, o) {
    const r = send.apply(this, arguments), name = typeof u === 'string' && o && o.method === 'POST' && FORMS[u];
    if (name) r.then(x => { if (x.ok) track(name); }, () => {});
    return r;
  };

  const CLICKS = [['#msgBtn', 'פתיחת המסר היומי'], ['#dShare', 'שיתוף המסר היומי'], ['a[href*="instagram.com"]', 'מעבר לאינסטגרם'], ['a[href^="mailto:"]', 'לחיצה על המייל']];
  document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const c = CLICKS.find(([q]) => t.closest(q)); if (c) track(c[1]); }, true);
})();
