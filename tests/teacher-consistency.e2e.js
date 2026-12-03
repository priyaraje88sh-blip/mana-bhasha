// In every world's test the teacher must stay the SAME outfit on right and wrong answers (never swap to another outfit).
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(8785);
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage();
  let bad = 0, checked = 0;
  await p.goto('http://localhost:8785/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  const worlds = await p.evaluate(() => TE.worlds.map(w => w.id));
  for (const w of worlds) {
    await p.goto('http://localhost:8785/?preview#exam/' + w); await p.waitForTimeout(900);
    for (let i = 0; i < 4; i++) {
      const before = await p.evaluate(() => { const t = document.querySelector('#qteach'); return t ? t.dataset.outfit : null; });
      if (!before) break;
      for (const bt of await p.$$('.choice')) {
        await bt.click({ timeout: 600 }).catch(() => {}); await p.waitForTimeout(120);
        const src = await p.evaluate(() => { const t = document.querySelector('#qteach'); return t ? t.src : ''; });
        checked++; const file = src.split('/').pop().replace('.webp', '');
        const ok = before === 'idle' ? /^(idle|happy|speak_a|speak_b)$/.test(file) : (file === before || (before === 'o1' && /^(o1|j_)/.test(file)));
        if (!ok) { bad++; console.log('WRONG OUTFIT in', w, 'expected', before, 'got', file); }
        if (await p.evaluate(() => !!document.querySelector('.choice.right'))) break;
      }
      await p.waitForTimeout(2300);
    }
  }
  console.log('checks', checked, '| wrong outfit', bad);
  await b.close(); srv.close();
})();
