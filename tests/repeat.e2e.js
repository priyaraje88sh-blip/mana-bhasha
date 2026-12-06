// Teacher repeats by herself: (1) lesson idle -> repeats the word; (2) after a WRONG answer -> scolds, then asks the question again.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(8791);
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' }); const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const stub = () => p.evaluate(() => { window.__mbsay = []; });
  await p.goto('http://localhost:8791/?preview'); await p.click('[data-w=kid]'); await p.waitForTimeout(800);
  await p.goto('http://localhost:8791/?preview#world/achulu'); await p.waitForTimeout(500); await stub(); await p.click('[data-l]'); await p.waitForTimeout(40000);
  const lesson = await p.evaluate(() => window.__mbsay); const rep = lesson.filter(x => x === lesson[0]).length;
  console.log('lesson idle: teacher spoke', lesson.length, 'times; first word said', rep, 'times (want exactly 2: once + ONE repeat) ->', rep === 2 ? 'OK' : 'FAIL');
  // tapping the play button cancels the repeat: nothing more is said by itself afterwards
  await stub(); await p.goto('http://localhost:8791/?preview#world/achulu'); await p.waitForTimeout(400); await p.click('[data-l]'); await p.waitForTimeout(1500); await p.click('#next'); await p.waitForTimeout(1500);
  await p.click('#spk .audio', { timeout: 3000 }).catch(() => {}); const hasBtn = !!(await p.$('#spk .audio')); const n0 = (await p.evaluate(() => window.__mbsay)).length; await p.waitForTimeout(30000);
  const n1 = (await p.evaluate(() => window.__mbsay)).length; console.log('after tapping play (button found:', hasBtn, ') said', n0, '->', n1, n1 === n0 ? 'OK (silent afterwards)' : 'FAIL (talked by itself again)');
  // a song page never repeats by itself
  await p.goto('http://localhost:8791/?preview#world/patalu'); await p.waitForTimeout(500); await p.click('[data-l]'); await p.waitForTimeout(1200);
  for (let k = 0; k < 6 && !(await p.$('.poem')); k++) { await p.click('#next').catch(() => {}); await p.waitForTimeout(900); }
  await p.waitForTimeout(1500); await stub(); await p.waitForTimeout(32000); const sn = await p.evaluate(() => window.__mbsay);
  console.log('song page: poem on screen', !!(await p.$('.poem')), '| said by itself in 32 s:', sn.length, sn.length === 0 ? 'OK' : 'FAIL');
  await p.goto('http://localhost:8791/?preview#exam/achulu'); await p.waitForTimeout(900); await stub(); await p.waitForTimeout(1500);
  await p.evaluate(() => { window.__mbsay = []; });
  for (const bt of await p.$$('.choice')) { await bt.click({ timeout: 800 }).catch(() => {}); await p.waitForTimeout(300); if (await p.$('.choice.wrong')) break; }
  await p.waitForTimeout(7000);
  const after = await p.evaluate(() => window.__mbsay);
  console.log('after a wrong answer the teacher said:', JSON.stringify(after), '->', after.length >= 2 ? 'OK (scold, then the question again)' : 'NO REPEAT', errs);
  await b.close(); srv.close();
})();
