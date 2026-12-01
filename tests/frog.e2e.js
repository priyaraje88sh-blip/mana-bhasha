// Frog must NOT be visible while the teacher is speaking / before the page is ready, and must appear (hopping) only afterwards.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8789);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8789/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(600);
  // simulated "speech": fake speak by firing the same events the app uses, to test timing logic deterministically
  await p.goto('http://localhost:8789/?preview#world/achulu'); await p.waitForTimeout(500); await p.click('[data-l]'); await p.waitForTimeout(300);
  const vis = () => p.evaluate(() => { const f = document.querySelector('.nxt .frog'); return !!f && getComputedStyle(f).display !== 'none'; });
  const before = await vis();
  await p.evaluate(() => document.dispatchEvent(new Event('mb-talk-start')));
  await p.waitForTimeout(300); const during = await vis();
  await p.evaluate(() => document.dispatchEvent(new Event('mb-talk-end')));
  await p.waitForTimeout(700); const after = await vis();
  await p.click('#next'); await p.waitForTimeout(900); const nextPageEarly = await vis();
  console.log('frog before speech:', before, '| during speech:', during, '| after speech ends:', after, '| on the next page right after flip (should be false):', nextPageEarly, '| errors', errs);
  console.log(!before && !during && after && !nextPageEarly ? 'FROG OK' : 'FROG PROBLEM');
  await b.close(); srv.close(); })();
