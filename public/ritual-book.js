/* צ׳גזה – ספר הטקסים: כל טקס הוא לוח מודפס. כותרת גדולה, איורי החומרים עם שמותיהם כמו בלוח של אנציקלופדיה ישנה, והתקציר. מדפדפים לצדדים. */
globalThis.ChBook = (() => {
  const { esc, link } = ChRender, KEY = 'chegaza-book', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ing = a => ChContent.terms(a.record.ingredients), goals = a => ChContent.terms(a.record.problems);
  const big = t => ChArt.src(t).replace('/ingredients/', '/ingredients/l/');
  function start(host, all) {
    const count = {}, freq = {}; all.forEach(a => { goals(a).forEach(g => { count[g] = (count[g] || 0) + 1; }); ing(a).forEach(t => { freq[t] = (freq[t] || 0) + 1; }); });
    const names = Object.keys(count).sort((x, y) => x.localeCompare(y, 'he'));
    // החומר שמופיע בשם הטקס ראשון, ואחריו הנדיר ביותר. הראשון הוא הגדול בלוח
    const rank = (a, t) => (a.title.includes(t) ? 0 : 1000) + freq[t];
    const plate = a => { const g = ing(a).filter(t => ChArt.has(t)).sort((x, y) => rank(a, x) - rank(a, y)).slice(0, 8); return g.length ? `<div class="k-pl n${g.length}" role="group" aria-label="מה צריך">${g.map(t => `<figure><img src="${big(t)}" alt="" loading="lazy" width="640" height="640"><figcaption>${esc(t)}</figcaption></figure>`).join('')}</div>` : `<div class="k-pl n0"><p>${esc(a.deck || '')}</p></div>`; };
    const page = a => { const r = a.record, bare = !ing(a).some(t => ChArt.has(t)); return `<article class="k-pg" data-id="${esc(a.id)}"><header><p class="k-g">${esc(goals(a).join(' · '))}</p><h2><a href="${link(a)}">${esc(a.title)}</a></h2></header>${plate(a)}<div class="k-tx">${a.deck && !bare ? `<p class="k-d">${esc(a.deck)}</p>` : ''}<p class="k-m">${esc([r.region || r.community, r.cls].filter(Boolean).join(' · '))}</p><p class="k-l"><a href="${link(a)}">איך עושים ומאיפה התיעוד</a></p></div></article>`; };
    host.innerHTML = `<nav class="k-goals" aria-label="טקסים לפי מטרה">${['', ...names].map(g => `<button type="button" data-g="${esc(g)}">${esc(g || 'הכול')}</button>`).join('')}</nav>
      <div class="k-book" tabindex="0" role="region" aria-label="ספר הטקסים, דפדוף בחצים"></div>
      <div class="k-nav"><button type="button" class="k-prev"><small>לטקס הקודם</small><span></span></button><button type="button" class="k-next"><small>לטקס הבא</small><span></span></button></div>`;
    const book = host.querySelector('.k-book'), prev = host.querySelector('.k-prev'), next = host.querySelector('.k-next'), nav = host.querySelector('.k-goals');
    let list = [], pages = [], cur = 0; const ro = new ResizeObserver(() => fit());
    const fit = () => { if (pages[cur]) book.style.height = pages[cur].offsetHeight + 'px'; };
    const at = i => (i + list.length) % list.length;
    const label = () => { prev.lastChild.textContent = list[at(cur - 1)].title; next.lastChild.textContent = list[at(cur + 1)].title; fit(); pages.forEach((p, i) => { p.inert = i !== cur; }); [at(cur + 1), at(cur - 1)].forEach(i => pages[i].querySelectorAll('img').forEach(m => { m.loading = 'eager'; })); try { sessionStorage.setItem(KEY, list[cur].id); } catch (e) { /* בלי שמירה */ } };
    const go = (i, soft) => { const was = cur; cur = at(i); const far = Math.abs(cur - was) > 1; const d = pages[cur].getBoundingClientRect().left - book.getBoundingClientRect().left; book.scrollBy({ left: d, behavior: soft && !far && !still ? 'smooth' : 'instant' }); label(); };
    const fill = (g, id) => { list = g ? all.filter(a => goals(a).includes(g)) : all; book.innerHTML = list.map(page).join(''); pages = [...book.children]; ro.disconnect(); pages.forEach(p => ro.observe(p)); nav.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.g === g); }); host.querySelector('.k-nav').hidden = list.length < 2; cur = 0; go(Math.max(0, list.findIndex(a => a.id === id))); };
    nav.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fill(b.dataset.g, ''); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' }); } });
    const top = () => { if (host.getBoundingClientRect().top < 0) host.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', () => { go(cur - 1, true); top(); }); next.addEventListener('click', () => { go(cur + 1, true); top(); });
    book.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); go(cur + d, true); } });
    let t = 0; book.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const i = Math.round(Math.abs(book.scrollLeft) / book.clientWidth); if (i !== cur && pages[i]) { cur = i; label(); } }, 90); }, { passive: true });
    let w = 0; new ResizeObserver(() => { if (book.clientWidth !== w) { w = book.clientWidth; go(cur); } }).observe(book); if (document.fonts) document.fonts.ready.then(fit);
    let id = ''; try { id = sessionStorage.getItem(KEY) || ''; } catch (e) { /* בלי שמירה */ }
    fill('', id || all[Math.floor(Date.now() / 864e5) % all.length].id);
  }
  return { start };
})();
