// Home = plaque screen: on 6 screen sizes (phones, tablet, laptop, TV) every plaque is fully inside the screen, none overlaps another, the teacher
// does not overlap the plaques, the bottom block is fully visible; tapping a plaque opens that world; Back returns to the home.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8787);
const { chromium, devices } = require('playwright');
const SIZES = [['Galaxy small', { width: 360, height: 640 }, 2], ['Pixel 7', null], ['iPhone SE', null], ['Tablet portrait', { width: 810, height: 1080 }, 2], ['Laptop', { width: 1366, height: 768 }, 1], ['TV', { width: 1920, height: 1080 }, 1]];
(async () => { const b = await chromium.launch(); let ok = true; const errs = []; const shots = [];
  for (const [name, vp, dpr] of SIZES) {
    const opt = vp ? { viewport: vp, deviceScaleFactor: dpr, isMobile: vp.width < 900, hasTouch: true, serviceWorkers: 'block' } : { ...devices[name === 'Pixel 7' ? 'Pixel 7' : 'iPhone SE'], serviceWorkers: 'block' };
    const c = await b.newContext(opt); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://localhost:8787/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(1100);
    const r = await p.evaluate(() => { const W = innerWidth, H = innerHeight, bx = [...document.querySelectorAll('.hp')].map(e => e.getBoundingClientRect()); const t = document.querySelector('#ha').getBoundingClientRect();
      const inside = bx.every(q => q.left >= -1 && q.right <= W + 1 && q.top >= 0 && q.bottom <= H);
      let overlap = false; for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) { const a = bx[i], c = bx[j]; if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2) overlap = true; }
      const tOver = bx.some(q => q.left < t.right - 8 && t.left < q.right - 8 && q.top < t.bottom - 8 && t.top < q.bottom - 8 && !(q.top > t.bottom - 6));
      const hb = document.querySelector('#hb').getBoundingClientRect(); const links = document.querySelector('.wlinks').getBoundingClientRect(); const go = document.querySelector('#wgo').getBoundingClientRect();
      const lastPl = bx[10]; const bottomOk = go.bottom <= H && links.bottom <= H && go.top > lastPl.bottom - 2;
      const left5 = bx.filter(q => q.left < W / 2 - 5 && q.width < W).length; return { n: bx.length, inside, overlap, tOver, bottomOk, W, H, plaqueW: Math.round(bx[0].width) }; });
    await p.click('.hp[data-w=hallulu]'); await p.waitForTimeout(700); const opened = await p.evaluate(() => location.hash);
    await p.click('#back'); await p.waitForTimeout(900); const back = await p.evaluate(() => !!document.querySelector('#hs'));
    const good = r.n === 11 && r.inside && !r.overlap && !r.tOver && r.bottomOk && opened === '#world/hallulu' && back; ok = ok && good;
    console.log(name.padEnd(16), `${r.W}x${r.H}`, 'plaque', r.plaqueW + 'px', '| inside', r.inside, '| overlap', r.overlap, '| teacher-overlap', r.tOver, '| bottom ok', r.bottomOk, '| opened', opened, '| back', back, good ? 'OK' : 'PROBLEM');
    await p.screenshot({ path: `/tmp/nav_${shots.length}.png` }); shots.push(name); await c.close(); }
  console.log(ok ? 'NAV OK' : 'NAV PROBLEM', errs); await b.close(); srv.close(); })();
