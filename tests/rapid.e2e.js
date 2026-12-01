// Rapid-tap test: tap Next 12 times very fast in a lesson (at most 2 pages may exist at once); rapid taps in a test.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(8780);
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8780/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  await p.goto('http://localhost:8780/?preview#world/achulu'); await p.waitForTimeout(600); await p.click('[data-l]'); await p.waitForTimeout(1500);
  let maxPages = 0;
  for (let i = 0; i < 12; i++) {
    await p.click('#next', { delay: 0 }).catch(() => {});
    maxPages = Math.max(maxPages, await p.evaluate(() => document.querySelectorAll('.book .page').length));
    await p.waitForTimeout(60);
  }
  await p.waitForTimeout(900);
  const settled = await p.evaluate(() => document.querySelectorAll('.book .page').length);
  console.log('lesson: max pages at once', maxPages, '(want <=2) | settled', settled, '(want 0 or 1)');
  await p.goto('http://localhost:8780/?preview#exam/achulu'); await p.waitForTimeout(1200);
  for (let i = 0; i < 8; i++) { for (const bt of await p.$$('.choice')) await bt.click({ timeout: 300, delay: 0 }).catch(() => {}); await p.waitForTimeout(80); }
  console.log('test: question boards on screen', await p.evaluate(() => document.querySelectorAll('.lstage.qs').length), '(want 1) | errors', errs);
  await b.close(); srv.close();
})();
