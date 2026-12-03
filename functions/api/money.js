import { json, configured, rzp, safeEqual } from "../_lib.js";
// Owner's money page: only works with the secret ADMIN_PIN (set in Cloudflare). Read-only — it never moves money.
export async function onRequestPost({ request, env }) {
  if (!configured(env)) return json({ error: "payments_not_enabled" }, 503);
  if (!env.ADMIN_PIN) return json({ error: "no_pin_set" }, 503);
  const { pin } = await request.json().catch(() => ({}));
  await new Promise(r => setTimeout(r, 700));   // slows down guessing
  if (!safeEqual(String(pin || ""), String(env.ADMIN_PIN))) return json({ error: "wrong_pin" }, 401);
  try {
    const from = Math.floor(Date.now() / 1000) - 90 * 86400;
    const d = await rzp(env, "GET", `/payments?count=100&from=${from}`);
    const mask = e => e ? e.replace(/^(.).*(@.*)$/, "$1***$2") : "";
    const tot = {};
    const list = (d.items || []).map(p => {
      const ok = p.status === "captured" || p.status === "refunded";
      const t = (tot[p.currency] ||= { paid: 0, refunded: 0, count: 0, refunds: 0, failed: 0 });
      if (ok) { t.paid += p.amount; t.count++; }
      if (p.amount_refunded) { t.refunded += p.amount_refunded; t.refunds++; }
      if (p.status === "failed") t.failed++;
      return { t: p.created_at, amt: p.amount, cur: p.currency, st: p.status, ref: p.amount_refunded || 0, who: mask(p.email), plan: p.notes?.plan || "" };
    });
    return json({ totals: tot, list: list.slice(0, 30), days: 90 });
  } catch (e) { return json({ error: "razorpay", message: e.message }, 502); }
}
