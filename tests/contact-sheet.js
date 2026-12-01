// Visual audit: screenshots many lesson/test/welcome screens and stitches them into one contact sheet.  node tests/contact-sheet.js out.png
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8783);
const { chromium, devices } = require('playwright');
(async () => { const out = process.argv[2];
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8783/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  const plan = await p.evaluate(() => TE.worlds.slice(0, 8).flatMap((w, wi) => [[w.id, w.lessons[0].id], [w.id, w.lessons[1] ? w.lessons[1].id : w.lessons[0].id]]).slice(0, 12));
  const shots = [];
  for (const [w, l] of plan) { await p.goto(`http://localhost:8783/?preview#lesson/${w}/${l}`); await p.waitForTimeout(1500); const f = `/tmp/cs_${shots.length}.png`; await p.screenshot({ path: f }); shots.push(f); }
  await p.goto('http://localhost:8783/?preview#exam/achulu'); await p.waitForTimeout(1300); await p.screenshot({ path: '/tmp/cs_x.png' }); shots.push('/tmp/cs_x.png');
  fs.writeFileSync('/tmp/cs_list.json', JSON.stringify(shots)); console.log(shots.length, errs); await b.close(); srv.close(); })();
