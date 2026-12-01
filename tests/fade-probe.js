// Probe: opacity of stage parts over time after opening a lesson (CPU throttled 6x like a cheap phone)
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8782);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage();
  const cdp = await c.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await p.goto('http://localhost:8782/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(800);
  await p.goto('http://localhost:8782/?preview#world/hallulu'); await p.waitForTimeout(900); await p.click('[data-l]');
  for (let t = 0; t < 3; t++) { await p.waitForTimeout(450);
    console.log(t * 450 + 450, 'ms', await p.evaluate(() => { const g = s => { const e = document.querySelector(s); return e ? (+getComputedStyle(e).opacity).toFixed(2) : '-'; };
      return { stage: g('.lstage'), book: g('.book'), page: g('.page'), teach: g('.teach'), bd: g('.bdimg'), pagebg: getComputedStyle(document.querySelector('.book')||document.body).backgroundColor }; })); }
  await p.screenshot({ path: '/tmp/fade.png' }); await b.close(); srv.close(); })();
