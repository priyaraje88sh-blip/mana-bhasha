import { json, configured } from "../_lib.js";
// Tells the app whether payments are switched on, and gives the PUBLIC key id (never the secret).
export async function onRequestGet({ env }) {
  if (!configured(env)) return json({ enabled: false });
  return json({ enabled: true, key_id: env.RAZORPAY_KEY_ID, mode: env.RAZORPAY_KEY_ID.startsWith("rzp_live") ? "live" : "test" });
}
