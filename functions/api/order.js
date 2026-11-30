import { json, configured, rzp, PLANS } from "../_lib.js";
export async function onRequestPost({ request, env }) {
  if (!configured(env)) return json({ error: "payments_not_enabled" }, 503);
  const { plan, currency } = await request.json().catch(() => ({}));
  const cur = currency === "INR" ? "INR" : "USD";
  if (!PLANS[plan] || !PLANS[plan][cur]) return json({ error: "bad_plan" }, 400);
  try {
    const o = await rzp(env, "POST", "/orders", {
      amount: PLANS[plan][cur], currency: cur,
      receipt: "mb_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      notes: { plan, product: "mana-bhasha" },
    });
    return json({ order_id: o.id, amount: o.amount, currency: o.currency, name: PLANS[plan].label });
  } catch (e) {
    return json({ error: "razorpay", message: e.message }, e.status === 400 ? 400 : 502);
  }
}
