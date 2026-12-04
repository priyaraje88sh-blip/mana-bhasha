// Home = the owner's picture with invisible buttons: on 6 screen sizes the picture is fully on screen, every hotspot sits inside it, none overlap,
// the bottom nav is visible; tapping a tile opens that world; Back returns home.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8787);
const { chromium, devices } = require('playwright');
const SIZES = [['Galaxy small', { width: 360, height: 640 }, 2], ['Pixel 7', null], ['iPhone SE', null], ['Tablet portrait', { width: 810, height: 1080 }, 2], ['Laptop', { width: 1366, height: 768 }, 1], ['TV', { width: 1920, height: 1080 }, 1]];
(async () => { const b = await chromium.launch(); let ok = true; const errs = [];
  for (const [name, vp, dpr] of SIZES) {
    const opt = vp ? { viewport: vp, deviceScaleFactor: dpr, isMobile: vp.width < 900, hasTouch: true, serviceWorkers: 'block' } : { ...devices[name === 'Pixel 7' ? 'Pixel 7' : 'iPhone SE'], serviceWorkers: 'block' };
    const c = await b.newContext(opt); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { if (!localStorage.getItem('mb_te')) localStorage.setItem('mb_te', JSON.stringify({ who: 'kid', done: {}, exams: {} })); });
    await p.goto('http://localhost:8787/?preview'); await p.waitForTimeout(1100);
    const g = await p.evaluate(() => { const W = document.querySelector('#hwrap').getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
      const hs = [...document.querySelectorAll('.hhot')].map(e => ({ n: e.dataset.w || e.dataset.go || e.id, r: e.getBoundingClientRect() }));
      const inside = hs.every(h => h.r.left >= W.left - 1 && h.r.right <= W.right + 1 && h.r.top >= W.top - 1 && h.r.bottom <= W.bottom + 1);
      let overlap = false; for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) { const a = hs[i].r, c2 = hs[j].r; if (a.left < c2.right - 1 && c2.left < a.right - 1 && a.top < c2.bottom - 1 && c2.top < a.bottom - 1) overlap = true; }
      const nav = document.querySelector('[data-go=about]').getBoundingClientRect();
      return { n: hs.length, inside, overlap, picOk: W.left >= -1 && W.right <= vw + 1 && W.top >= -1 && W.bottom <= vh + 1, navOk: nav.bottom <= vh && nav.top >= 0, legal: !!document.querySelector('.wlegal a') }; });
    await p.click('[data-w=achulu]'); await p.waitForTimeout(500); const opened = await p.evaluate(() => location.hash);
    await p.evaluate(() => history.back()); await p.waitForTimeout(500); const back = await p.evaluate(() => !!document.querySelector('#hwrap'));
    const good = g.n === 17 && g.inside && !g.overlap && g.picOk && g.navOk && g.legal && opened === '#world/achulu' && back; if (!good) ok = false;
    console.log(name.padEnd(16), JSON.stringify(vp || 'device'), 'hotspots', g.n, '| inside', g.inside, '| overlap', g.overlap, '| picture on screen', g.picOk, '| nav ok', g.navOk, '| opened', opened, '| back', back, good ? 'OK' : 'FAIL');
    await c.close(); }
  await b.close(); srv.close(); console.log(ok && !errs.length ? 'NAV OK' : 'NAV FAIL', errs); process.exit(ok && !errs.length ? 0 : 1); })();
