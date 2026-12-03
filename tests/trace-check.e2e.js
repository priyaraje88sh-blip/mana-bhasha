// Tracing check: tracing along the real letter must PASS; a scribble far from the letter, and a giant scribble over everything, must FAIL.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8792);
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8792/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(600);
  const lid = await p.evaluate(() => TE.worlds.find(w => w.id === 'chaduvu').lessons[0].id);
  await p.goto('http://localhost:8792/?preview#lesson/chaduvu/' + lid); await p.waitForTimeout(1500);
  const run = (mode) => p.evaluate(mode => { const cv = document.querySelector('#cv'), g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    const ghost = document.querySelector('.ghost'), cs = getComputedStyle(ghost), dpr = devicePixelRatio || 1, cvr = cv.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(ghost); const gr = r.getBoundingClientRect();
    g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#e8452f'; g.lineWidth = 14 * dpr; g.font = `700 ${parseFloat(cs.fontSize) * dpr}px "Noto Sans Telugu"`; g.textAlign = 'center';
    if (mode === 'trace') { g.strokeText(ghost.textContent, (gr.left + gr.width / 2 - cvr.left) * dpr, (gr.top + gr.height / 2 - cvr.top) * dpr + parseFloat(cs.fontSize) * dpr * .28); }
    if (mode === 'far') { g.beginPath(); g.moveTo(10, 10); for (let i = 0; i < 12; i++) g.lineTo(10 + (i % 2) * 40, 10 + i * 12); g.stroke(); }
    if (mode === 'blanket') { g.lineWidth = 60 * dpr; for (let y = 0; y < cv.height; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(cv.width, y); g.stroke(); } }
    return window.__ts ? 1 : (typeof traceScore === 'function' ? (({ cov, prec, ok, gn, tn, ratio }) => ({ cov: +(cov||0).toFixed(2), prec: +(prec||0).toFixed(2), ratio: ratio && +ratio.toFixed(2), gn, tn, ok }))(traceScore(cv, ghost)) : null); }, mode);
  const a = await run('trace'), f = await run('far'), bl = await run('blanket');
  console.log('follow the letter:', JSON.stringify(a), '| far scribble:', JSON.stringify(f), '| cover everything:', JSON.stringify(bl));
  console.log(a.ok && !f.ok && !bl.ok ? 'TRACE CHECK OK' : 'TRACE CHECK PROBLEM', errs); await b.close(); srv.close(); })();
