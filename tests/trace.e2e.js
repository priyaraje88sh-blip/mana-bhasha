// Trace screen: draws a stroke, checks Next advances to the last letter, and that Done returns to the world page.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8786);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8786/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  await p.goto('http://localhost:8786/?preview#lesson/chaduvu/' + await p.evaluate(() => TE.worlds.find(w => w.id === 'chaduvu').lessons[0].id)); await p.waitForTimeout(1400);
  const n = await p.evaluate(() => TE.worlds.find(w => w.id === 'chaduvu').lessons[0].items.length); let steps = 0;
  for (let k = 0; k < n; k++) {
    const box = await p.$eval('#cv', e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    await p.mouse.move(box[0] + box[2] * .3, box[1] + box[3] * .3); await p.mouse.down();
    for (let s = 0; s < 30; s++) await p.mouse.move(box[0] + box[2] * (.3 + s * .01), box[1] + box[3] * (.3 + s * .012));
    await p.mouse.up();
    await p.evaluate(() => { const cv = document.querySelector('#cv'), g = cv.getContext('2d'), dpr = devicePixelRatio || 1, ghost = document.querySelector('.ghost'), cs = getComputedStyle(ghost), cvr = cv.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(ghost); const gr = r.getBoundingClientRect();
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.lineWidth = 14 * dpr; g.strokeStyle = '#e8452f'; g.font = `700 ${parseFloat(cs.fontSize) * dpr}px "Noto Sans Telugu"`; g.textAlign = 'center';
      g.strokeText(ghost.textContent, (gr.left + gr.width / 2 - cvr.left) * dpr, (gr.top + gr.height / 2 - cvr.top) * dpr + parseFloat(cs.fontSize) * dpr * .28); g.restore(); });
    await p.click('#ok'); await p.waitForTimeout(2400); steps++;
    if (k === 0) await p.screenshot({ path: '/tmp/trace1.png' });
  }
  console.log('letters traced', steps, 'of', n, '| back on world page:', await p.evaluate(() => location.hash.startsWith('#world/chaduvu')), '| errors', errs);
  await b.close(); srv.close(); })();
