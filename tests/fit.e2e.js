// Everything on the lesson board must sit INSIDE the board (nothing cut off). Steps through every page of lessons at several phone/tablet sizes.
// usage: node tests/fit.e2e.js [WxH,...] [types,...]   (needs a static server on :8777, e.g. python3 -m http.server 8777)
const { chromium } = require('playwright');
const sizes = (process.argv[2] || '360x640,390x844,412x915').split(',').map(s => s.split('x').map(Number));
const types = process.argv[3] ? process.argv[3].split(',') : null;
(async () => {
  const b = await chromium.launch(); let bad = 0, checked = 0;
  for (const [W, H] of sizes) {
    const c = await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block', isMobile: W < 900, hasTouch: true, deviceScaleFactor: 1 }); const p = await c.newPage();
    await p.addInitScript(() => localStorage.setItem('mb_te', JSON.stringify({ who: 'kid', done: {}, exams: {} })));
    await p.goto('http://localhost:8777/?preview'); await p.waitForTimeout(800);
    const list = await p.evaluate(() => TE.worlds.flatMap(w => w.lessons.map(l => ({ w: w.id, l: l.id, t: l.type, n: l.title || l.id }))));
    for (const L of list) {
      if (types && !types.includes(L.t)) continue; if (L.t === 'trace') continue;
      await p.goto(`http://localhost:8777/?preview#lesson/${L.w}/${L.l}`); await p.waitForTimeout(450);
      for (let k = 0; k < 40; k++) {
        const r = await p.evaluate(() => {
          const bk = document.querySelector('.book'), pg = bk && bk.querySelector('.page:last-of-type'); if (!pg) return null;
          const B = bk.getBoundingClientRect(), out = [];
          if (pg.scrollHeight > pg.clientHeight + 1 || pg.scrollWidth > pg.clientWidth + 1) out.push(`scroll ${pg.scrollWidth}x${pg.scrollHeight} > box ${pg.clientWidth}x${pg.clientHeight}`);
          pg.querySelectorAll('*').forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || e.closest('.pg-no')) return; if (r.left < B.left - 2 || r.right > B.right + 2 || r.top < B.top - 2 || r.bottom > B.bottom + 2) out.push((e.className || e.tagName) + ' ' + Math.round(r.left - B.left) + ',' + Math.round(r.top - B.top) + ',' + Math.round(r.right - B.right) + ',' + Math.round(r.bottom - B.bottom)); });
          const no = pg.querySelector('.pg-no'); return { out: out.slice(0, 3), txt: (pg.innerText || '').slice(0, 30).replace(/\n/g, ' '), last: !!document.querySelector('#next.fin'), no: no ? no.textContent : '' };
        });
        if (!r) break; checked++;
        if (r.out.length) { bad++; console.log(`${W}x${H} ${L.w}/${L.l} (${L.t}) page ${r.no} "${r.txt}" -> ${r.out.join(' | ')}`); }
        if (r.last) break; await p.click('#next').catch(() => {}); await p.waitForTimeout(1000);
      }
    }
    await c.close();
  }
  await b.close(); console.log(`pages checked: ${checked} | pages with something outside the board: ${bad}`); process.exit(bad ? 1 : 0);
})();
