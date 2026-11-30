// screenshot a lesson page:  node tests/shot-lesson.js <world> <lessonIndex> <pageIndex> <out.png>
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8778);
const { chromium, devices } = require('playwright');
(async () => { const [w, li, pi, out] = process.argv.slice(2);
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8778/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  const lid = await p.evaluate(([w, li]) => TE.worlds.find(x => x.id === w).lessons[+li].id, [w, li]);
  await p.goto(`http://localhost:8778/?preview#lesson/${w}/${lid}`); await p.waitForTimeout(1200);
  for (let i = 0; i < +pi; i++) { await p.click('#next'); await p.waitForTimeout(900); }
  await p.waitForTimeout(700); await p.screenshot({ path: out }); console.log(errs); await b.close(); srv.close(); })();
