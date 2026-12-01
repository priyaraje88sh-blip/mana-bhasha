// screenshot any route:  node tests/shot-hash.js "#world/hallulu" out.png [scrollY]
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8779);
const { chromium, devices } = require('playwright');
(async () => { const [hash, out, sy] = process.argv.slice(2);
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8779/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  await p.goto('http://localhost:8779/?preview' + hash); await p.waitForTimeout(1300);
  if (sy) { await p.evaluate(y => window.scrollTo(0, +y), sy); await p.waitForTimeout(400); }
  await p.screenshot({ path: out }); console.log(errs); await b.close(); srv.close(); })();
