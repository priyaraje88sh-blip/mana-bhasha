import { json, configured, rzp, makeLicense, PLANS } from "../_lib.js";
// Restore on another phone: the buyer enters the email they paid with and the payment id from Razorpay's receipt.
export async function onRequestPost({ request, env }) {
  if (!configured(env)) return json({ error: "payments_not_enabled" }, 503);
  const { payment_id: pid, email } = await request.json().catch(() => ({}));
  if (!/^pay_[A-Za-z0-9]{10,30}$/.test(pid || "") || !email) return json({ error: "missing" }, 400);
  try {
    const p = await rzp(env, "GET", "/payments/" + pid);
    if (p.status !== "captured" || String(p.email || "").trim().toLowerCase() !== String(email).trim().toLowerCase()) return json({ error: "not_found" }, 404);
    const order = await rzp(env, "GET", "/orders/" + encodeURIComponent(p.order_id));
    const plan = order?.notes?.plan;
    if (!PLANS[plan]) return json({ error: "not_found" }, 404);
    const lic = await makeLicense(env, plan, pid, p.created_at);
    if (lic.exp * 1000 < Date.now()) return json({ error: "expired", exp: lic.exp }, 410);
    return json(lic);
  } catch (e) { return json({ error: "not_found" }, 404); }
}
