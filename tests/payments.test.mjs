// Offline test of the payment functions with a fake Razorpay (no network, no money).  Run: node tests/payments.test.mjs
import assert from "node:assert/strict";
import { webcrypto, createHmac } from "node:crypto";
if (!globalThis.crypto) globalThis.crypto = webcrypto;

const env = { RAZORPAY_KEY_ID: "rzp_test_ABC123", RAZORPAY_KEY_SECRET: "test_secret_value_123" };
const orders = {}, payments = {};
globalThis.fetch = async (url, opts = {}) => {
  const u = new URL(url), method = opts.method || "GET";
  const ok = (d, status = 200) => new Response(JSON.stringify(d), { status });
  assert.ok(opts.headers.authorization.startsWith("Basic "), "razorpay call must be authenticated");
  if (method === "POST" && u.pathname === "/v1/orders") {
    const b = JSON.parse(opts.body); const id = "order_" + Math.random().toString(36).slice(2, 12);
    orders[id] = { id, ...b, status: "created" }; return ok(orders[id]);
  }
  let m;
  if ((m = u.pathname.match(/^\/v1\/orders\/(.+)$/))) return orders[m[1]] ? ok(orders[m[1]]) : ok({ error: { description: "not found" } }, 400);
  if ((m = u.pathname.match(/^\/v1\/payments\/(.+)$/))) return payments[m[1]] ? ok(payments[m[1]]) : ok({ error: { description: "nf" } }, 400);
  return ok({}, 404);
};

const { onRequestPost: order } = await import("../functions/api/order.js");
const { onRequestPost: verify } = await import("../functions/api/verify.js");
const { onRequestPost: restore } = await import("../functions/api/restore.js");
const { onRequestPost: check } = await import("../functions/api/check.js");
const { onRequestGet: config } = await import("../functions/api/config.js");

const call = (fn, body, e = env) => fn({ request: new Request("https://x/api", { method: "POST", body: JSON.stringify(body) }), env: e }).then(async r => ({ status: r.status, body: await r.json() }));

// 1. not configured -> payments off, nothing breaks
assert.deepEqual(await (await config({ env: {} })).json(), { enabled: false });
assert.equal((await call(order, { plan: "year" }, {})).status, 503);
assert.deepEqual(await (await config({ env })).json(), { enabled: true, key_id: "rzp_test_ABC123", mode: "test" });

// 2. order: server fixes the amount, browser cannot choose it
let r = await call(order, { plan: "year", amount: 1 });
assert.equal(r.status, 200); assert.equal(r.body.amount, 9900); assert.equal(r.body.currency, "USD");
r = await call(order, { plan: "month", currency: "INR" }); assert.equal(r.body.amount, 49900); assert.equal(r.body.currency, "INR");
assert.equal((await call(order, { plan: "forever" })).status, 400);
assert.equal((await call(order, { plan: "test", currency: "USD" })).status, 400, "test plan has no USD price");
r = await call(order, { plan: "test", currency: "INR" }); assert.equal(r.body.amount, 100);

// 3. verify: wrong signature rejected, right signature (and paid order) gives a licence
const yr = (await call(order, { plan: "year" })).body, pid = "pay_TESTPAYMENT0001";
const sig = createHmac("sha256", env.RAZORPAY_KEY_SECRET).update(yr.order_id + "|" + pid).digest("hex");
assert.equal((await call(verify, { razorpay_order_id: yr.order_id, razorpay_payment_id: pid, razorpay_signature: "bad" })).status, 400);
assert.equal((await call(verify, { razorpay_order_id: yr.order_id, razorpay_payment_id: pid, razorpay_signature: sig })).status, 402, "unpaid order must not unlock");
orders[yr.order_id].status = "paid";
r = await call(verify, { razorpay_order_id: yr.order_id, razorpay_payment_id: pid, razorpay_signature: sig });
assert.equal(r.status, 200); assert.equal(r.body.plan, "year");
const days = (r.body.exp - Date.now() / 1000) / 86400; assert.ok(days > 364 && days < 367, "yearly licence ~366 days");

// 4. check: good token valid; tampered or other-secret token invalid
assert.deepEqual((await call(check, { token: r.body.token })).body.valid, true);
const [p, s] = r.body.token.split(".");
const forged = Buffer.from(JSON.stringify({ p: "year", e: 9999999999, i: "x" })).toString("base64url") + "." + s;
assert.equal((await call(check, { token: forged })).body.valid, false);
assert.equal((await call(check, { token: r.body.token }, { ...env, RAZORPAY_KEY_SECRET: "other" })).body.valid, false);
assert.equal((await call(check, { token: "garbage" })).body.valid, false);

// 5. restore needs matching email + captured payment
payments[pid] = { id: pid, status: "captured", email: "Mom@Example.com", order_id: yr.order_id, created_at: Math.floor(Date.now() / 1000) };
assert.equal((await call(restore, { payment_id: pid, email: "wrong@example.com" })).status, 404);
r = await call(restore, { payment_id: pid, email: "mom@example.com" }); assert.equal(r.status, 200); assert.equal(r.body.plan, "year");
payments[pid].created_at = Math.floor(Date.now() / 1000) - 400 * 86400;
assert.equal((await call(restore, { payment_id: pid, email: "mom@example.com" })).status, 410, "expired subscription is not restored");
assert.equal((await call(restore, { payment_id: "hello", email: "a@b.c" })).status, 400);

console.log("✅ all payment tests passed");
