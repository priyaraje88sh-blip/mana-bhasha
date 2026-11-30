import { json, configured, readLicense } from "../_lib.js";
// The app asks this when it is online, so forged or refunded licences stop working.
export async function onRequestPost({ request, env }) {
  if (!configured(env)) return json({ unknown: true });
  const { token } = await request.json().catch(() => ({}));
  const lic = await readLicense(env, token);
  return json(lic ? { valid: lic.valid, plan: lic.plan, exp: lic.exp } : { valid: false });
}
