// Shared helpers for the payment functions (Cloudflare Pages Functions, free tier).
// Secrets live only in Cloudflare environment variables: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET.
const enc = new TextEncoder();

// Server decides prices — the browser can never choose its own amount. USD = cents, INR = paise.
export const PLANS = {
  year:  { label: "Mana Bhasha — Family yearly",  days: 366, USD: 9900, INR: 399900 },
  month: { label: "Mana Bhasha — Family monthly", days: 31,  USD: 1299, INR: 49900 },
  // Owner's ₹1 payment test: unlocks for only 10 minutes, INR only (no USD price), so it is worthless to anyone else.
  test:  { label: "Mana Bhasha — payment test (₹1)", days: 10 / 1440, USD: null, INR: 100 },
};

export const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const b64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", key, enc.encode(message));
}
export const hmacHex = async (secret, msg) => hex(await hmac(secret, msg));

export function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function rzp(env, method, path, body) {
  const r = await fetch("https://api.razorpay.com/v1" + path, {
    method,
    headers: { authorization: "Basic " + btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET), "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data?.error?.description || "Razorpay error"), { status: r.status, data });
  return data;
}

// A separate signing key is derived from the Razorpay secret, so only two variables are needed.
const licenseKey = env => hmacHex(env.RAZORPAY_KEY_SECRET, "mana-bhasha-license-v1");

export async function makeLicense(env, plan, paymentId, startSec) {
  const exp = Math.floor(startSec + PLANS[plan].days * 86400);
  const payload = b64url(enc.encode(JSON.stringify({ p: plan, e: exp, i: paymentId })));
  const sig = b64url(await hmac(await licenseKey(env), payload));
  return { token: payload + "." + sig, plan, exp };
}

export async function readLicense(env, token) {
  try {
    const [payload, sig] = String(token).split(".");
    if (!payload || !sig) return null;
    const good = b64url(await hmac(await licenseKey(env), payload));
    if (!safeEqual(good, sig)) return null;
    const o = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (!PLANS[o.p]) return null;
    return { plan: o.p, exp: o.e, valid: o.e * 1000 > Date.now() };
  } catch { return null; }
}

export const configured = env => !!(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
