// Browser test of the buy flow with a FAKE server and a FAKE Razorpay window (no network, no money).
// Run (needs Playwright + a static server on :8765):  node tests/buy-flow.e2e.js
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' });
  const p = await c.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const exp = Math.floor(Date.now() / 1000) + 366 * 86400;
  const calls = [];
  await p.route('**/api/config', r => r.fulfill({ json: { enabled: true, key_id: 'rzp_test_FAKE', mode: 'test' } }));
  await p.route('**/api/order', r => { calls.push(JSON.parse(r.request().postData())); r.fulfill({ json: { order_id: 'order_FAKE', amount: 9900, currency: 'USD', name: 'Mana Bhasha — Family yearly' } }); });
  await p.route('**/api/verify', r => r.fulfill({ json: { token: 'payload.sig', plan: 'year', exp } }));
  await p.route('**/api/check', r => r.fulfill({ json: { valid: true, plan: 'year', exp } }));
  await p.route('https://checkout.razorpay.com/v1/checkout.js', r => r.fulfill({ contentType: 'text/javascript', body:
    'window.Razorpay = class { constructor(o){this.o=o;} on(){} open(){ window.__opts=this.o; this.o.handler({razorpay_order_id:this.o.order_id,razorpay_payment_id:"pay_FAKEPAYMENT01",razorpay_signature:"s"}); } };' }));
  const U = 'http://localhost:8765/';
  await p.goto(U); await p.click('[data-w=kid]'); await p.waitForTimeout(500);
  // before paying: 2nd lesson is locked -> plans page
  await p.goto(U + '#world/padalu'); await p.waitForTimeout(400);
  console.log('locked lessons before:', await p.$$eval('.lesson.lockd', e => e.length));
  await p.goto(U + '#plans'); await p.waitForTimeout(600);
  console.log('buy buttons enabled:', await p.$$eval('[data-buy]', e => e.every(x => !x.disabled)));
  await p.click('[data-buy=year]'); await p.waitForTimeout(1200);
  console.log('order request sent:', JSON.stringify(calls));
  console.log('razorpay key used:', await p.evaluate(() => window.__opts && window.__opts.key));
  console.log('landed on:', await p.evaluate(() => location.hash));
  console.log('plan stored:', await p.evaluate(() => JSON.parse(localStorage.getItem('mb_te')).plan));
  await p.goto(U + '#world/padalu'); await p.waitForTimeout(500);
  console.log('locked lessons after:', await p.$$eval('.lesson.lockd', e => e.length));
  console.log('errors:', errs);
  await b.close();
})();
