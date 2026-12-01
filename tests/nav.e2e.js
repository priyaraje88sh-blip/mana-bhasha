// Navigation: home = island screen; tapping a badge opens that world; Back returns to the island screen (never an old map).
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8787);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); let ok = true; const errs = [];
  for (const dev of ['Pixel 7', 'Galaxy S9+', 'iPhone SE']) {
    const c = await b.newContext({ ...devices[dev], serviceWorkers: 'block' }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8787/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(900);
    const onHome = () => p.evaluate(() => !!document.querySelector('#wfit') && !document.querySelector('.map'));
    const align = await p.evaluate(() => { const f = document.querySelector('#wfit').getBoundingClientRect(), bd = [...document.querySelectorAll('.ibadge')].map(x => x.getBoundingClientRect());
      return bd.length === 11 && bd.every(r => r.left > f.left - 5 && r.right < f.right + 5 && r.top > f.top && r.bottom < f.bottom); });
    await p.click('.ibadge[data-w=hallulu]'); await p.waitForTimeout(700); const inWorld = await p.evaluate(() => location.hash);
    await p.click('#back'); await p.waitForTimeout(900); const back = await onHome();
    console.log(dev, '| badges inside art:', align, '| opened:', inWorld, '| back on island screen:', back); ok = ok && align && back && inWorld === '#world/hallulu';
    if (dev === 'iPhone SE') await p.screenshot({ path: '/tmp/nav_se.png' });
    await c.close(); }
  console.log(ok ? 'NAV OK' : 'NAV PROBLEM', errs); await b.close(); srv.close(); })();
