# צ׳גזה · Chegaza – קוד האתר

מגזין מיסטיקה, כישוף ומגיה. אתר סטטי על Cloudflare Pages, עם ממשק עריכה מאובטח בסיסמה.

## מבנה
- `public/index.html` – עמוד הבית (עיתון לפי הירח)
- `public/admin.html` – ממשק העריכה (כניסה בסיסמה)
- `public/content.js` – מודל התוכן; `core.js`, `core.css` – יום/לילה, הירח, מסר יומי
- `functions/api/content.js` – קריאה (רק מה שפורסם) וכתיבה (רק אחרי כניסה), כולל גיבוי יומי ל-90 יום
- `functions/api/session.js` – כניסה ויציאה; `functions/api/upload.js` + `functions/img/[key].js` – תמונות
- `lib/auth.js` – סיסמה ועוגיית כניסה חתומה

## הגדרה חד־פעמית ב-Cloudflare (במסלול החינמי, בלי כרטיס אשראי)
1. Workers & Pages → Create → Pages → Connect to Git → לבחור את המאגר הזה.
   Build command: ריק. Build output directory: `public`.
2. Settings → Bindings → Add → KV namespace: ליצור מאגר חדש בשם `chegaza-content`, ובשם המשתנה לכתוב `CHEGAZA`.
3. Settings → Variables and Secrets → Add → סוג Secret, שם `ADMIN_PASSWORD`, והערך הוא סיסמת העריכה שתבחרי. רק את יודעת אותה.
4. Deployments → Retry deployment, כדי שההגדרות ייכנסו לתוקף.

אחרי זה: המגזין בכתובת `https://<שם-הפרויקט>.pages.dev`, וממשק העריכה ב-`/admin.html`.

## הרצה מקומית לבדיקה
`npm install` ואז `npm run dev` (סיסמת בדיקה: local-test-password).

## קרדיט
המחשת הירח: NASA's Scientific Visualization Studio (נחלת הכלל). זמני המולד והירח המלא: חישוב לפי ז׳אן מיוס.
