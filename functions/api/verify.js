import { json, configured, rzp, hmacHex, safeEqual, makeLicense, PLANS } from "../_lib.js";
// After checkout: check Razorpay's signature, confirm the order is paid, then hand back a signed licence.
export async function onRequestPost({ request, env }) {
  if (!configured(env)) return json({ error: "payments_not_enabled" }, 503);
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = await request.json().catch(() => ({}));
  if (!oid || !pid || !sig) return json({ error: "missing" }, 400);
  const good = await hmacHex(env.RAZORPAY_KEY_SECRET, oid + "|" + pid);
  if (!safeEqual(good, String(sig))) return json({ error: "bad_signature" }, 400);
  try {
    const order = await rzp(env, "GET", "/orders/" + encodeURIComponent(oid));
    const plan = order?.notes?.plan;
    if (order.status !== "paid" || !PLANS[plan]) return json({ error: "not_paid" }, 402);
    return json(await makeLicense(env, plan, pid, Date.now() / 1000));
  } catch (e) { return json({ error: "razorpay", message: e.message }, 502); }
}
