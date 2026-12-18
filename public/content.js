/* צ׳גזה – מודל התוכן ושמירה. בסקיצה: נשמר בדפדפן. באתר: יוחלף במאגר תוכן אמיתי, בלי לשנות את העיצוב */
window.ChContent = (() => {
  const KEY = 'chegza-content-v1';
  const CATEGORIES = ['כישוף ומאגיה', 'פולקלור ומסורות', 'נפש ותודעה', 'נשים והיסטוריה', 'אמנות ותרבות', 'סמלים וקמעות', 'טקסים ומחזוריות', 'טורים אישיים'];
  const TYPES = ['מסה אישית', 'תחקיר היסטורי', 'כתבה מצולמת', 'סקירת יצירת אמנות', 'מדריך', 'ריאיון', 'רשומת ארכיון'];
  // ארכיון הטקסים: סוגי ידע, והצעות לבעיות שהטקס נועד לטפל בהן (רשימה פתוחה, אפשר להוסיף כל מונח)
  const KNOWLEDGE = ['תיעוד היסטורי', 'מחקר אקדמי', 'מסורת עממית', 'עדות אישית ומסורת שבעל פה'];
  const PROBLEMS = ['אהבה וזוגיות', 'הגנה מעין הרע', 'הגנה על הבית', 'יציאה לדרך', 'פריון, הריון ולידה', 'הגנה על תינוקות וילדים', 'בריאות וריפוי', 'פרנסה ושפע', 'מזל', 'ניקוי וסילוק', 'מוות ואבל', 'ניבוי וחלומות', 'צדק ונקמה'];
  // רשימת מונחים: מקבלת מערך או טקסט מופרד בפסיקים, ומחזירה מונחים נקיים בלי כפילויות
  const terms = v => { const out = [], seen = new Set(); for (const x of (Array.isArray(v) ? v : String(v || '').split(/[,،\n]/))) { const t = String(x).replace(/\s+/g, ' ').trim(); if (t && !seen.has(t)) { seen.add(t); out.push(t); } } return out; };
  // אינדקס: מונח → רשומות שבהן הוא מופיע, ממוין לפי א״ב
  function ritualIndex(recs, field) {
    const m = new Map(); for (const a of recs) for (const t of terms(a.record && a.record[field])) { if (!m.has(t)) m.set(t, []); m.get(t).push(a); }
    return [...m.entries()].sort((x, y) => x[0].localeCompare(y[0], 'he'));
  }
  const emptyArt = () => ({ img: '', artist: '', work: '', year: '', source: '', license: '' });
  function defaults() {
    const now = Date.now(), at = d => new Date(now + d * 86400000).toISOString(); // d<0: לפני כך וכך ימים, d>0: מתוזמן
    const A = (d, title, category, type, deck, extra = {}) => ({
      id: 'a' + title.length + '_' + Math.abs(d), title, category, type, deck, quote: '', body: '', date: at(d), status: 'published', cover: false, art: emptyArt(), ...extra });
    return {
      articles: [
        A(-1, 'מי קראה לה מכשפה, ולמה זה עדיין עובד?', 'נשים והיסטוריה', 'מסה אישית', 'יש מילים שעוברות בבית כמו כלים: בלי הוראות שימוש ובלי שאלות. צ׳גזה הייתה אחת מהן. אמרו אותה בחצי חיוך, בחצי אזהרה, ותמיד על אישה שידעה משהו שאחרים לא ידעו.',
          { cover: true, quote: 'הכינוי נועד לסמן גבול. הוא סימן בעיקר את מי שחצתה אותו.' }),
        A(-2, 'מלח על הסף', 'פולקלור ומסורות', 'מסה אישית', 'מאגיה ביתית שאיש לא קורא לה מאגיה.'),
        A(-4, 'הצורפת של הקמעות', 'סמלים וקמעות', 'ריאיון', 'שיחה בסדנה על כסף, תיקונים ומה שסבתות השאירו.'),
        A(-6, 'להסתכל לאט על תחריט אחד', 'אמנות ותרבות', 'סקירת יצירת אמנות', 'קריאה צמודה, פרט אחר פרט.'),
        A(-9, 'החושך שלפני: על לילות המולד במסורת', 'טקסים ומחזוריות', 'תחקיר היסטורי', 'מה עשו בלילות שבהם הירח נעלם.'),
        A(-12, 'טקסים בלי אמונה', 'נפש ותודעה', 'מסה אישית', 'למה צריך מחווה חוזרת גם בלי להאמין.'),
        A(-16, 'איך מתחילים טקס כשאין כלום', 'כישוף ומאגיה', 'מדריך', 'מדריך קצר למי שלא יודעת מאיפה להתחיל.'),
        A(-21, 'למה פחדו מהלילה המואר?', 'כישוף ומאגיה', 'תחקיר היסטורי', 'על הירח המלא ועל מה שראו בו.'),
        A(3, 'להוסיף, לא לתקן: על כוונות שגדלות', 'נפש ותודעה', 'מסה אישית', 'על הרגע שבו משהו מתחיל לגדול.'),
        A(8, 'אמנות הוויתור: על ניקוי וסילוק', 'כישוף ומאגיה', 'מדריך', 'מה עושים עם מה שצריך לשחרר.'),
        { ...A(5, 'טיוטה: הירח באמנות המזרח־תיכונית', 'אמנות ותרבות', 'סקירת יצירת אמנות', 'רעיון לכתבה, עדיין בכתיבה.'), status: 'draft' },
        // רשומות דוגמה למבנה הארכיון: רק בתצוגה מקדימה או בסקיצה, אף פעם לא בכתובות של האתר החי
        ...(/^(www\.)?chegaza\.(com|pages\.dev)$/.test(location.hostname) ? [] : [[1, 'שפיכת מים אחרי היוצא לדרך', 'עדות אישית ומסורת שבעל פה', 'משפחה יהודית ממוצא טריפוליטאי, לוב', ['יציאה לדרך'], ['מים'], 'עדות אישית: י.ג., לוב, דצמבר 2026'],
            [2, 'רשומת דוגמה א׳ (לא טקס אמיתי)', 'מסורת עממית', 'דוגמה למבנה בלבד', ['אהבה וזוגיות', 'מזל'], ['קינמון', 'מלח', 'נר לבן'], 'דוגמה למבנה בלבד'],
            [3, 'רשומת דוגמה ב׳ (לא טקס אמיתי)', 'תיעוד היסטורי', 'דוגמה למבנה בלבד', ['אהבה וזוגיות'], ['קינמון', 'דבש'], 'דוגמה למבנה בלבד']]
          .map(([no, title, cls, community, problems, ingredients, source]) => ({ ...A(-30 - no, title, 'פולקלור ומסורות', 'רשומת ארכיון', no === 1 ? '' : 'רשומה לדוגמה שמראה איך הרשומה והאינדקסים נראים. אין כאן טקס מתועד.'),
            body: no === 1 ? '## אופן הביצוע\n\nכך תואר המנהג בעדות: "אמא ששופכת אחריי מים לפני יציאה לטיול."\n\n## מקורות\n\n- עדות אישית: י.ג., לוב, דצמבר 2026.' : '## אופן הביצוע\n\n[כאן יופיע תיאור הטקס, צעד אחרי צעד, כפי שתועד במקור.]\n\n## מקורות\n\n- [כאן יופיעו המקורות המלאים.]',
            record: { no, cls, community, source, problems, ingredients, ...(no === 1 ? { originTestimony: 'לוב (טריפולי), ארץ המוצא של המשפחה', originHistoric: 'לא ידוע', materials: 'מים. הכלי: להשלמה', when: 'לפני יציאה מהבית לטיול', learned: 'מהאם', witness: 'י.ג.', collected: 'דצמבר 2026' } : { purpose: 'דוגמה', materials: 'דוגמה' }) } })))],
      messages: ['לא כל דבר שקט הוא שלו. לפעמים הוא רק מחכה שתשאלי את השאלה הנכונה.', 'גם לחשים עתיקים נכתבו בטיוטה.',
        'מה שסבתא קראה לו אמונה טפלה, היא קראה לו גם זיכרון.', 'אין צורך לשרוף את הגשרים. מספיק להפסיק לחצות אותם.',
        'היום מותר לך להיות לא מובנת. זה חלק מהקסם.', 'כל טקס מתחיל בהחלטה מה לא נכנס לחדר.'],
      issue: { number: '03', season: 'חורף', theme: 'מלח' },
      savedAt: null, demo: true
    };
  }
  // באתר עצמו (CHEGZA_API מוגדר) התוכן נשמר בשרת; בסקיצה – בדפדפן
  const API = window.CHEGZA_API || null, RKEY = 'chegza-remote-cache';
  const readKey = k => { try { const d = JSON.parse(localStorage.getItem(k)); if (d && Array.isArray(d.articles)) return d; } catch (e) {} return null; };
  function load() { return readKey(API ? RKEY : KEY) || defaults(); }
  function save(d) { d.savedAt = new Date().toISOString(); d.demo = false; try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  async function fetchRemote() {
    const r = await fetch(API + '/content', { credentials: 'same-origin', cache: 'no-store' });
    if (!r.ok) throw new Error('load ' + r.status);
    const d = await r.json(); if (d.empty) { try { localStorage.removeItem(RKEY); } catch (e) {} return defaults(); }
    try { localStorage.setItem(RKEY, JSON.stringify(d)); } catch (e) {}
    if (Array.isArray(d.messages) && d.messages.length) window.CHEGZA_MESSAGES = d.messages;
    return d;
  }
  async function saveRemote(d) {
    const r = await fetch(API + '/content', { method: 'PUT', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
    if (r.ok) { const j = await r.json(); d.savedAt = j.savedAt; d.demo = false; try { localStorage.setItem(RKEY, JSON.stringify(d)); } catch (e) {} }
    return r.status;
  }
  const session = () => fetch(API + '/session', { credentials: 'same-origin', cache: 'no-store' }).then(r => r.json());
  const login = pw => fetch(API + '/session', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: pw }) }).then(r => r.ok);
  const logout = () => fetch(API + '/session', { method: 'DELETE', credentials: 'same-origin' });
  async function upload(blob) {
    const r = await fetch(API + '/upload', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': blob.type }, body: blob });
    if (!r.ok) throw new Error('upload ' + r.status); return (await r.json()).url;
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }
  // לילה במחזור של תאריך פרסום (1–30), לפי המולד שקדם לו
  function nightOf(date) { const d = new Date(date), p = ChAstro.phases(d); return Math.floor((d - p.prevNew) / 86400000) + 1; }
  function phaseOf(n) { return n <= 4 ? 'מולד' : n <= 13 ? 'מתמלא' : n <= 17 ? 'מלא' : 'מתמעט'; }
  function state(a, now = Date.now()) { return a.status === 'draft' ? 'draft' : new Date(a.date) > now ? 'scheduled' : 'published'; }
  function credit(art) { const p = [art.work, art.artist, art.year].filter(Boolean).join(', '); return [p, art.source, art.license].filter(Boolean).join(' · '); }
  return { KNOWLEDGE, PROBLEMS, terms, ritualIndex, KEY, API, fetchRemote, saveRemote, session, login, logout, upload, CATEGORIES, TYPES, emptyArt, defaults, load, save, reset, nightOf, phaseOf, state, credit };
})();
// המסרים מהמאגר שלך מוזנים למסר היומי
try { window.CHEGZA_MESSAGES = JSON.parse(localStorage.getItem(window.CHEGZA_API ? 'chegza-remote-cache' : 'chegza-content-v1') || 'null')?.messages; } catch (e) {}
