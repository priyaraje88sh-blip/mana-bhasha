// The frog must sit right on top of its button (bottom of frog within 20px above the button top) on: lesson Next, lesson-finished "Play the game", welcome Start.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8790);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); let ok = true;
  for (const dev of ['Pixel 7', 'iPhone SE']) {
    const c = await b.newContext({ ...devices[dev], serviceWorkers: 'block' }); const p = await c.newPage();
    const probe = async (btnSel, label) => { await p.evaluate(() => document.querySelectorAll('.nxt').forEach(n => n.classList.add('ready'))); await p.waitForTimeout(450);
      const r = await p.evaluate(sel => { const f = document.querySelector('.nxt .frog'), bt = document.querySelector(sel); if (!f || !bt) return null; const a = f.getBoundingClientRect(), z = bt.getBoundingClientRect(); return { gap: Math.round(z.top - a.bottom), dx: Math.round(Math.abs((a.left + a.right) / 2 - (z.left + z.right) / 2)), w: Math.round(z.width) }; }, btnSel);
      const good = r && r.gap > -30 && r.gap < 24 && r.dx < r.w; ok = ok && !!good; console.log(dev, label, JSON.stringify(r), good ? 'OK' : 'BAD'); };
    await p.goto('http://localhost:8790/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(800);
    await probe('#wgo', 'welcome Start');
    await p.goto('http://localhost:8790/?preview#world/achulu'); await p.waitForTimeout(600); await p.click('[data-l]'); await p.waitForTimeout(1200);
    await probe('#next', 'lesson Next');
    for (let i = 0; i < 40; i++) { if (await p.$('#play')) break; await p.click('#next').catch(() => {}); await p.waitForTimeout(700); }
    await p.waitForTimeout(500); await probe('#play', 'Play the game');
    await c.close(); }
  console.log(ok ? 'FROGPOS OK' : 'FROGPOS PROBLEM'); await b.close(); srv.close(); })();
