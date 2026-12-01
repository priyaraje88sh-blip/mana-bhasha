// screenshot welcome with fake progress:  node tests/shot-welcome.js out.png
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8781);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8781/'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('mb_te')); const ids = TE.worlds.flatMap(w => w.lessons.map(l => l.id)); s.done = {}; ids.slice(0, 20).forEach(i => s.done[i] = 1); s.exams = { achulu: 90 }; localStorage.setItem('mb_te', JSON.stringify(s)); sessionStorage.clear(); });
  await p.goto('http://localhost:8781/'); await p.waitForTimeout(2600); await p.screenshot({ path: process.argv[2] });
  await p.goto('http://localhost:8781/#world/hallulu'); await p.waitForTimeout(900); await p.screenshot({ path: process.argv[2].replace('.png', '_w.png') });
  console.log(errs); await b.close(); srv.close(); })();
