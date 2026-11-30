// Full sweep: every world's test, click through every question, report blank boards / JS errors / broken files.
// Run:  node tests/sweep.e2e.js   (needs Playwright; starts its own static server on :8777)
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(8777);
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url()); });
  await p.goto('http://localhost:8777/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(600);
  const worlds = await p.evaluate(() => TE.worlds.map(w => w.id));
  let blanks = 0, total = 0;
  for (const w of worlds) {
    await p.goto('http://localhost:8777/?preview#exam/' + w); await p.waitForTimeout(600);
    for (let i = 0; i < 10; i++) {
      const info = await p.evaluate(() => ({ n: document.querySelectorAll('.choice').length, pic: !!document.querySelector('.qs .qpic img'), listen: !!document.querySelector('.qs .qlisten'), big: !!document.querySelector('.qs .qbig'), len: ((document.querySelector('.qs .qpage') || {}).innerText || '').length }));
      if (!info.n) break; total++;
      if (!info.pic && !info.listen && !info.big && info.len < 28) { blanks++; console.log('BLANK?', w, i, info.len); }
      for (const bt of await p.$$('.choice')) { await bt.click({ timeout: 600 }).catch(() => {}); if (await p.evaluate(() => !!document.querySelector('.choice.right'))) break; }
      await p.waitForTimeout(2300);
    }
  }
  console.log('questions checked:', total, '| blank boards:', blanks, '| errors:', errs.slice(0, 8));
  await b.close(); srv.close();
})();
