// మన భాష — app
// Privacy: no child data leaves this device. Progress lives in localStorage only.
"use strict";
(() => {
const C = TE;                       // course (Telugu first; other languages plug in the same way)
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => new Date().toISOString().slice(0, 10);
const wait = ms => new Promise(r => setTimeout(r, ms));
const PASS = 0.8;
try { const op = new URLSearchParams(location.search).get("owner"); if (op === "1") localStorage.setItem("mb_owner", "1"); if (op === "0") localStorage.removeItem("mb_owner"); } catch (e) {}
try { if (localStorage.getItem("mb_owner") === "1" && !localStorage.getItem("mb_mig2")) { localStorage.removeItem("mb_owner"); localStorage.setItem("mb_admin", "1"); } localStorage.setItem("mb_mig2", "1"); } catch (e) {}
const PREVIEW = new URLSearchParams(location.search).has("preview") || localStorage.getItem("mb_owner") === "1" || (localStorage.getItem("mb_admin") === "1" && localStorage.getItem("mb_view") !== "customer");   // owner (Admin button ON): everything unlocked on THIS phone only, unless he picks customer view in /admin/

// ---------- state ----------
const KEY = "mb_" + C.lang;
let S = Object.assign({ who: null, stars: 0, done: {}, exams: {}, streak: 0, last: null, plan: "free", name: "", noInstall: false, lic: null },
  JSON.parse(localStorage.getItem(KEY) || "{}"));
const save = () => { localStorage.setItem(KEY, JSON.stringify(S)); paintChips(); };
function touchStreak() {
  const t = today(); if (S.last === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak = S.last === y ? S.streak + 1 : 1; S.last = t; save();
}
function paintChips() { $("#stars").innerHTML = '<img class="ci" src="art/ui/star_gold.webp" alt="">' + " " + S.stars; $("#streak").innerHTML = '<img class="ci" src="art/ui/flame.webp" alt="">' + " " + S.streak; $("#snd").textContent = FX.muted ? "🔇" : "🔊"; }
// Practice minutes per day — kept only on this device, shown in the Parent corner.
setInterval(() => { if (document.visibilityState === "visible" && S.who) { S.min = S.min || {}; const t = today(); S.min[t] = Math.round(((S.min[t] || 0) + 0.5) * 10) / 10; localStorage.setItem(KEY, JSON.stringify(S)); } }, 30000);
function earn(n) { S.stars += n; save(); const c = $("#stars"); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }

// Telugu → simple English letters (approximate; helps beginners read along). Capitals = tongue-curled sounds.
const ROM = (() => {
  const V = { "అ": "a", "ఆ": "aa", "ఇ": "i", "ఈ": "ee", "ఉ": "u", "ఊ": "oo", "ఋ": "ru", "ౠ": "roo", "ఎ": "e", "ఏ": "ē", "ఐ": "ai", "ఒ": "o", "ఓ": "ō", "ఔ": "au" };
  const M = { "ా": "aa", "ి": "i", "ీ": "ee", "ు": "u", "ూ": "oo", "ృ": "ru", "ౄ": "roo", "ె": "e", "ే": "ē", "ై": "ai", "ొ": "o", "ో": "ō", "ౌ": "au" };
  const K = { "క": "k", "ఖ": "kh", "గ": "g", "ఘ": "gh", "ఙ": "ng", "చ": "ch", "ఛ": "chh", "జ": "j", "ఝ": "jh", "ఞ": "ny", "ట": "T", "ఠ": "Th", "డ": "D", "ఢ": "Dh", "ణ": "N",
    "త": "t", "థ": "th", "ద": "d", "ధ": "dh", "న": "n", "ప": "p", "ఫ": "ph", "బ": "b", "భ": "bh", "మ": "m", "య": "y", "ర": "r", "ఱ": "r", "ల": "l", "ళ": "L", "వ": "v", "శ": "sh", "ష": "sh", "స": "s", "హ": "h" };
  return t => {
    let o = "";
    const cs = [...t];
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i], n = cs[i + 1];
      if (K[c]) { o += K[c]; if (n === "్") i++; else if (M[n]) { o += M[n]; i++; } else o += "a"; }
      else if (V[c]) o += V[c];
      else if (c === "ం") o += (!n || /[పబమ]/.test(n) || !K[n]) ? "m" : "n";
      else if (c === "ః") o += "h";
      else if (c === "ఁ") o += "n";
      else o += c;
    }
    return o;
  };
})();
const wpic = (word, emoji, style) => WMAP[word] ? `<div class="pic art"><img src="art/words/${WMAP[word]}" alt="" decoding="async"></div>` : `<div class="pic wig"${style ? ` style="${style}"` : ""}>${emoji}</div>`;
const trLine = t => /[ఀ-౿]/.test(t) ? `<div class="tr">${esc(ROM(t))}</div>` : "";
const unlocked = w => PREVIEW || w.free || S.plan === "full";
// The first lesson of every world is free so families can taste the whole course before paying.
const canLesson = (w, l) => unlocked(w) || w.lessons[0] === l;
const adult = () => S.who === "adult";
const starsFor = pct => pct >= 95 ? 3 : pct >= 80 ? 2 : pct >= 50 ? 1 : 0;

// ---------- voice ----------
const USE_CLIPS = false;   // owner decision 3 Dec: phone Telugu voice for everyone; our clips only as the fallback when the phone has no Telugu voice
let AMAP = {}, WMAP = {}, player = null, TEV = null;
fetch("art/words/map.json").then(r => r.ok ? r.json() : {}).then(m => WMAP = m).catch(() => {});
fetch("audio/" + C.lang + "/map.json", { cache: "no-store" }).then(r => r.ok ? r.json() : {}).then(m => AMAP = m).catch(() => {});
if ("speechSynthesis" in window) { const f = () => { const vs = speechSynthesis.getVoices(); TEV = vs.find(v => /^te[-_]?IN/i.test(v.lang)) || vs.find(v => /^te/i.test(v.lang)) || null; }; f(); speechSynthesis.onvoiceschanged = f; }
// words the phone voice reads wrongly: spoken spelling (screen text is unchanged). Owner listens and tells me which still sound wrong.
const SAYFIX = { "ఆశ్వయుజం": "ఆశ్వీజం" };
const fixSay = t => Object.keys(SAYFIX).reduce((a, k) => a.split(k).join(SAYFIX[k]), String(t));
const MON = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Sept: "September", Oct: "October", Nov: "November", Dec: "December" };
const cleanEn = t => String(t).replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\b/g, m => MON[m]).replace(/\s*[–-]\s*(?=[A-Z])/g, " to ").replace(/\(([^)]*)\)/g, ", $1,").replace(/[·|]/g, ". ").replace(/\s+/g, " ");
let ENV = null;
if ("speechSynthesis" in window) { const g = () => { const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); ENV = vs.find(v => /^en[-_]US/i.test(v.lang) && /google|natural|enhanced|premium/i.test(v.name)) || vs.find(v => /^en[-_]US/i.test(v.lang)) || vs.find(v => /^en[-_]IN/i.test(v.lang)) || vs[0] || null; }; g(); speechSynthesis.addEventListener("voiceschanged", g); }
let lipT = null;
function setTalk(on) {
  document.dispatchEvent(new Event(on ? "mb-talk-start" : "mb-talk-end"));
  document.body.classList.toggle("speaking", !!on);
  document.querySelectorAll("[data-talk]").forEach(el => el.classList.toggle("talk", on));
  clearInterval(lipT);   // lip-sync: alternate the two talking owl frames while speaking
  const owls = [...document.querySelectorAll("img[data-talk]")].filter(o => o.tagName === "IMG" && !o.hasAttribute("data-nolip"));
  owls.forEach(o => { if (!o.dataset.src0) o.dataset.src0 = o.getAttribute("src"); });
  if (!on) { owls.forEach(o => o.src = o.dataset.src0); return; }
  let k = 0; lipT = setInterval(() => { k ^= 1; owls.forEach(o => o.src = `art/${o.dataset.lip === "teacher" ? "teacher" : "mascot"}/${k ? "speak_b" : "speak_a"}.webp`); }, 170);
}
function stopSpeech() {
  if (player) { player.onended = player.onerror = player.onpause = player.onplay = null; player.pause(); player = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  setTalk(false); document.querySelectorAll(".audio.playing").forEach(b => b.classList.remove("playing"));
}
const pick = a => a[Math.random() * a.length | 0];
function speak(text, btn, then) {
  (window.__mbsay = window.__mbsay || []).push(String(text || "").slice(0, 14));   // tiny log used by tests/repeat.e2e.js
  stopSpeech(); if (FX.muted || !text) return false;
  const my = tok;
  const end = () => { setTalk(false); btn && btn.classList.remove("playing"); };
  const done = () => { end(); if (then && my === tok) then(); };
  const f = (USE_CLIPS || !TEV) ? AMAP[text] : null;   // phone Telugu voice first; if this phone has none, use our own teacher clips where they exist
  if (f) {
    player = new Audio("audio/" + C.lang + "/" + f);
    player.onplay = () => { setTalk(true); btn && btn.classList.add("playing"); };
    player.onended = done; player.onerror = done; player.onpause = end;
    player.play().catch(done); return true;
  }
  if (TEV) {
    const u = new SpeechSynthesisUtterance(fixSay(text)); u.voice = TEV; u.lang = TEV.lang; u.rate = /\s/.test(String(text).trim()) ? .82 : .7; u.pitch = 1;
    u.onstart = () => { setTalk(true); btn && btn.classList.add("playing"); }; u.onend = u.onerror = done;
    speechSynthesis.speak(u); return true;
  }
  if (then) then();
  return false;
}
// English explanation line (spoken with the phone's English voice) — always after the Telugu line
function speakEn(text, then) {
  if (!text || FX.muted || !("speechSynthesis" in window)) { then && then(); return; }
  const my = tok, u = new SpeechSynthesisUtterance(cleanEn(text)); if (ENV) { u.voice = ENV; u.lang = ENV.lang; } else u.lang = "en-US"; u.rate = .88; u.pitch = 1;
  const fin = () => { setTalk(false); if (then && my === tok) then(); };
  u.onstart = () => setTalk(true); u.onend = u.onerror = fin;
  speechSynthesis.speak(u);
}
// Tap the teacher on the home screen: she greets in her own voice (video with a magenta background, keyed out live so it works on every phone incl. iPhone)
const USE_VIDEO = false;   // 4 Dec owner: video played silently on some phones -> teacher image + her voice (reliable everywhere); set true only if the video is proven to carry sound on every phone
function teacherVideo(img) {
  if (!USE_VIDEO) { stopSpeech(); ++tok; speak(PHRASES.welcome); return; }
  if (!img || img.dataset.vid) return; img.dataset.vid = "1"; stopSpeech(); ++tok;
  const v = document.createElement("video"); v.src = "art/video/sarada_intro.mp4"; v.playsInline = true; v.setAttribute("playsinline", ""); v.muted = !!FX.muted; v.preload = "auto";
  const cv = document.createElement("canvas"); cv.width = 400; cv.height = 1048; cv.className = "hteach"; cv.style.cssText = "animation:none;pointer-events:none;position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:100%;width:auto;";
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const back = () => { v.pause(); v.removeAttribute("src"); v.load(); cv.remove(); img.style.visibility = ""; delete img.dataset.vid; setTalk(false); try { frogReady(); } catch (e) {} };
  let last = 0;
  const draw = t => {
    if (!cv.isConnected) { v.pause(); return; }
    if (t - last > 42 && v.readyState >= 2) { last = t; cx.drawImage(v, 0, 0, 400, 1048); const im = cx.getImageData(0, 0, 400, 1048), d = im.data;
      for (let i = 0; i < d.length; i += 4) { const dr = d[i] - 241, dg = d[i + 1] - 25, db = d[i + 2] - 228, dist = Math.sqrt(dr * dr + dg * dg + db * db);
        if (dist < 70) d[i + 3] = 0; else if (dist < 130) { const a = (dist - 70) / 60; d[i + 3] = a * 255; const lim = d[i + 1] + 20; if (d[i] > lim) d[i] = lim; if (d[i + 2] > lim) d[i + 2] = lim; } }
      cx.putImageData(im, 0, 0); }
    if (!v.ended) requestAnimationFrame(draw);
  };
  v.onplaying = () => { img.style.visibility = "hidden"; img.parentNode.appendChild(cv); setTalk(true); requestAnimationFrame(draw); };
  let saidOnce = false; const said = () => { if (saidOnce) return; saidOnce = true; try { speak(PHRASES.welcome); } catch (e) {} };   // video could not play (blocked / unsupported on this phone): the teacher still says her greeting in her voice
  v.onended = back; v.onerror = () => { back(); said(); }; v.onpause = () => { if (!v.ended && cv.isConnected && !document.hidden) back(); };
  const pr = v.play(); if (pr && pr.catch) pr.catch(() => { back(); said(); });
}
// calls cb once the teacher has FINISHED speaking on this screen (token `my`), or after `fallback` ms if no speech starts (muted / no voice)
function whenSpoken(my, cb, fallback) {
  let started = false, done = false;
  const fin = () => { if (done) return; done = true; document.removeEventListener("mb-talk-start", st); document.removeEventListener("mb-talk-end", en); clearTimeout(tm); if (my === tok) cb(); };
  const st = () => { started = true; }, en = () => { if (started) setTimeout(() => { if (!document.body.classList.contains("speaking")) fin(); }, 250); };
  document.addEventListener("mb-talk-start", st); document.addEventListener("mb-talk-end", en);
  const tm = setTimeout(() => { if (!started) fin(); }, fallback);
  return () => { done = true; document.removeEventListener("mb-talk-start", st); document.removeEventListener("mb-talk-end", en); clearTimeout(tm); };
}
// Anything bigger than the board (long poems, stories, big words) is shrunk until it sits INSIDE the board — never cut off (4-6 Dec owner: Vemana shatakam / Uppu kappurambu ran outside)
function fitPage(pg) {
  if (!pg || !pg.isConnected) return;
  for (let pass = 0; pass < 5; pass++) {
    let hh = pg.scrollHeight, ww = pg.scrollWidth; const ch = pg.clientHeight, cw = pg.clientWidth, R = pg.getBoundingClientRect();
    pg.querySelectorAll("*").forEach(e => { if (e.classList.contains("pg-no")) return; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return; hh = Math.max(hh, r.bottom - R.top + 1); ww = Math.max(ww, r.right - R.left + 1); });   // what really hangs over the board edge
    if (!ch || (hh <= ch + 1 && ww <= cw + 1)) return;
    const sc = Math.max(0.5, Math.min(ch / hh, cw / ww) * 0.96), els = [pg, ...pg.querySelectorAll("*")];
    const sizes = els.map(e => parseFloat(getComputedStyle(e).fontSize));
    els.forEach((e, i) => { if (e.classList.contains("pg-no")) return; e.style.setProperty("font-size", Math.max(9, sizes[i] * sc).toFixed(2) + "px", "important"); });   // !important: the board CSS uses !important sizes
    pg.querySelectorAll("img").forEach(im => { if (im.classList.contains("fitdone")) return; });
  }
}
const fitSoon = pg => { fitPage(pg); setTimeout(() => fitPage(pg), 350); setTimeout(() => fitPage(pg), 900); setTimeout(() => fitPage(pg), 1500); };
let lastTouch = Date.now(), idleStop = null, idleBlock = -1;
addEventListener("pointerdown", () => { lastTouch = Date.now(); }, true);
// Say it again ONLY when the child has really been quiet: first after d1 ms of silence, and at most ONE repeat (never a loop).
// The clock restarts after anything is spoken/played or touched; any tap on a play button cancels the repeat for this screen (4 Dec: a finished song was followed by the question again, in the background).
function idleRepeat(my, fn, d1 = 12000) {
  if (idleBlock === my) return () => {};   // the child already used a play button on this screen: no automatic repeat
  let done = false, quietSince = Date.now();
  const stop = () => { done = true; if (idleStop === stop) idleStop = null; };
  const tick = () => setTimeout(() => {
    if (done || my !== tok) return;
    if (document.body.classList.contains("speaking")) { quietSince = Date.now(); return tick(); }       // still talking / a song is playing: wait for the silence after it
    const quiet = Date.now() - Math.max(lastTouch, quietSince);
    if (quiet < d1 - 300) return tick();
    stop(); fn();                                                                                        // one repeat, then silence
  }, 1500);
  if (idleStop) idleStop(); idleStop = stop; tick();
  return stop;
}
const cancelIdle = () => { idleBlock = tok; if (idleStop) idleStop(); };
const frogReady = () => { const n = document.querySelector(".nxt"); if (n && !n.classList.contains("ready")) { n.classList.add("ready"); FX.frog(); } };
const SPK = `<img class="i1" src="art/ui/btn_spk_off.webp" alt=""><img class="i2" src="art/ui/btn_spk_on.webp" alt="">`;
const audioBtn = text => text ? `<button class="audio" data-say="${esc(text)}" data-q aria-label="Listen / stop">${SPK}</button>` : "";
function wireAudio(root) { root.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); FX.pop(); cancelIdle(); if (document.body.classList.contains("speaking")) stopSpeech(); else speak(b.dataset.say, b); }); }
const guide = (msg, e) => `<div class="guide"><span class="perch">${ART.chitti(e || "happy")}<img class="branch" src="art/bg/branch.webp" alt="" decoding="async"></span><div class="bubble">${msg}</div></div>`;

// ---------- install (so it feels like an app) ----------
let deferred = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; const b = $("#inst"); if (b) b.outerHTML = installBanner(); wireInstall(); });
window.addEventListener("appinstalled", () => { S.noInstall = true; save(); const b = $("#inst"); if (b) b.remove(); });
function installBanner() {
  if (standalone() || S.noInstall) return "";
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const msg = deferred ? `<b>Get the app</b><br>Full screen, works offline.` :
    ios ? `<b>Get the app</b><br>Tap Share ⬆️ then “Add to Home Screen”.` :
    `<b>Get the app</b><br>Open this page in Chrome, tap ⋮ then “Install app”.`;
  return `<div class="install" id="inst"><span style="font-size:34px">📲</span><span>${msg}</span>${deferred ? '<button class="btn go" id="doinst">Install</button>' : ""}<button class="x" id="noinst" aria-label="Close">✕</button></div>`;
}
function wireInstall() {
  const i = $("#doinst"); if (i) i.onclick = async () => { deferred.prompt(); await deferred.userChoice; deferred = null; const b = $("#inst"); if (b) b.remove(); };
  const x = $("#noinst"); if (x) x.onclick = () => { S.noInstall = true; save(); $("#inst").remove(); };
}

// ---------- payments (Razorpay Checkout; the secret key never touches the browser) ----------
let PAY = { enabled: false };
const api = (path, body) => fetch("/api/" + path, { method: body ? "POST" : "GET", headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined }).then(async r => ({ ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }));
function applyLicense() {
  if (S.lic && S.lic.exp * 1000 > Date.now()) S.plan = "full";
  else if (S.lic || S.plan === "full") { S.plan = "free"; }
}
applyLicense();
api("config").then(r => { if (r.ok) { PAY = r.data; if (location.hash === "#plans") route(); } }).catch(() => {});
if (S.lic) api("check", { token: S.lic.token }).then(r => { if (r.ok && r.data.valid === false && !r.data.unknown) { S.lic = null; S.plan = "free"; save(); } }).catch(() => {});
let curr = "USD";
const money = { USD: { year: "$99", month: "$12.99" }, INR: { year: "₹3,999", month: "₹499" } };
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "https://checkout.razorpay.com/v1/checkout.js"; sc.onload = res; sc.onerror = () => rej(new Error("Could not load the secure payment window. Please check your internet.")); document.head.appendChild(sc); });
}
async function buy(plan) {
  const msg = $("#paymsg"); const say = t => { if (msg) msg.textContent = t; };
  try {
    say("Opening secure payment…");
    await loadCheckout();
    const o = await api("order", { plan, currency: curr });
    if (!o.ok) throw new Error(o.data.error === "razorpay" && curr === "USD" ? "Card payments from outside India are being switched on — please try again in a day or two, or tap “Pay in ₹” if you are in India." : (o.data.message || "Could not start the payment."));
    const rz = new Razorpay({
      key: PAY.key_id, amount: o.data.amount, currency: o.data.currency, order_id: o.data.order_id, name: "Mana Bhasha", description: o.data.name,
      theme: { color: "#6a3fb0" }, notes: { plan },
      modal: { ondismiss: () => say("") },
      handler: async resp => {
        say("Confirming your payment…");
        const v = await api("verify", resp);
        if (!v.ok || !v.data.token) { say("We received your payment but could not confirm it yet. Please use “Restore purchase” below with your receipt email, or write to us — we will fix it."); return; }
        S.lic = { token: v.data.token, plan: v.data.plan, exp: v.data.exp, pid: resp.razorpay_payment_id }; S.plan = "full"; save();
        FX.win(); FX.applause(2.5); FX.rain(60); go("thanks");
      },
    });
    rz.on("payment.failed", e => say("Payment did not go through: " + (e.error && e.error.description ? e.error.description : "please try again.")));
    rz.open(); say("");
  } catch (e) { say(e.message || "Something went wrong. Please try again."); }
}
async function restorePurchase() {
  const msg = $("#restmsg"), email = $("#remail").value.trim(), pid = $("#rpid").value.trim();
  msg.textContent = "Checking…";
  const r = await api("restore", { email, payment_id: pid });
  if (r.ok && r.data.token) { S.lic = { token: r.data.token, plan: r.data.plan, exp: r.data.exp, pid }; S.plan = "full"; save(); FX.win(); go("thanks"); }
  else msg.textContent = r.data.error === "expired" ? "That subscription has ended. You can renew above." : "We could not find that payment. Check the email and the payment id (starts with pay_) from your Razorpay receipt.";
}

// ---------- router ----------
function go(path) { location.hash = path; }
window.addEventListener("hashchange", route);
$("#back").onclick = () => history.length > 1 ? history.back() : go("");
$("#snd").onclick = () => { FX.setMuted(!FX.muted); if (FX.muted) stopSpeech(); else FX.pop(); paintChips(); };
document.addEventListener("click", e => { FX.unlock(); if (e.target.closest("button:not([data-q]):not(#snd)")) FX.tap(); }, true);
let tok = 0;
function route() {
  tok++; stopSpeech();
  const [v, a, b] = location.hash.slice(1).split("/");
  $("#back").hidden = !v;
  window.scrollTo(0, 0);
  document.body.classList.toggle("inlesson", v === "lesson" || v === "exam");
  document.body.classList.toggle("welcoming", !v || v === "welcome");
  document.body.classList.toggle("labpage", v === "voicelab");
  const wbg = (v === "world" || v === "lesson" || v === "exam") && ART.WBG[a] ? `url(/art/bg/world_${a}.webp)` : (!v || v === "welcome") ? "url(/art/bg/bg_home.webp)" : "";   // home/welcome = sunrise meadow; Vowels world keeps the waterfall scene   // each world has its own scenery when the art exists
  if (wbg) document.documentElement.style.setProperty("--bgimg", wbg); else document.documentElement.style.removeProperty("--bgimg");
  if (!S.who) { S.who = "kid"; save(); }   // 10 Dec owner: no "who is learning" screen, straight into the course (grown-ups can switch in Parent corner)
  touchStreak();
  ({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome, voice, voicelab }[v] || welcome)(a, b);
}


// ---------- owner / admin overview (#admin) ----------
function admin() {
  const cnt = l => l.items ? l.items.length : l.lines ? l.lines.length : l.type === "gunintham" ? gunintham(l.base).length : 1;
  let tl = 0, ti = 0;
  const rows = C.worlds.map((w, i) => {
    const n = w.lessons.reduce((s, l) => s + cnt(l), 0); tl += w.lessons.length; ti += n;
    return `<tr><td>${i + 1}</td><td class="te"><b>${w.te}</b><br><small>${w.en}</small></td><td>${w.lessons.length}</td><td>${n}</td><td>${w.free ? "Free" : "1st lesson free"}</td></tr>`;
  }).join("");
  const on = localStorage.getItem("mb_owner") === "1";
  app.innerHTML = `<h2>Owner overview</h2>
    <div class="tip"><b>What exists today</b>${C.worlds.length} worlds · ${tl} lessons · ${ti} learning items.<br>Telugu content: approved by owner on 30 Nov 2026. Audio: phone voice until Gemini voice sample is approved.</div>
    <div class="adm"><table><tr><th>#</th><th>World</th><th>Lessons</th><th>Items</th><th>Access</th></tr>${rows}</table></div>
    <div class="row"><button class="btn go" id="own">${on ? "Owner preview is ON — tap to turn off" : "Unlock everything on this phone (owner preview)"}</button></div>
    <p class="foot">Owner preview only unlocks lessons on this device. Customers are not affected.</p>
    <div class="row"><button class="btn" id="home2">← Home</button></div>`;
  $("#own").onclick = () => { localStorage.setItem("mb_owner", on ? "0" : "1"); location.reload(); };
  $("#home2").onclick = () => go("");
}


// ---------- home: the owner's picture (art/home/home_main.webp, 941x1672) with invisible buttons laid over each tile ----------
function home() { return welcome(); }
const HOME_W = 941, HOME_H = 1672;
// world id -> its tile on the picture [x1,y1,x2,y2] and the centre of the baked-in padlock [x,y]
const HOME_TILES = { achulu: [[18, 372, 265, 540]], hallulu: [[665, 375, 920, 540], [885, 503]], gunintalu: [[10, 550, 245, 722], [205, 678]], vattulu: [[695, 562, 930, 722], [897, 687]],
  padalu: [[10, 740, 245, 905], [207, 862]], matalu: [[700, 742, 932, 905], [894, 861]], vakyalu: [[12, 915, 255, 1068], [216, 1035]], jeevitam: [[672, 918, 930, 1068], [894, 1035]],
  chaduvu: [[10, 1085, 258, 1245], [216, 1208]], patalu: [[672, 1085, 930, 1245], [894, 1208]], vruttiparam: [[300, 1100, 628, 1275], [590, 1235]] };
function welcome() {
  document.body.classList.add("inlesson", "welcoming");
  const all = C.worlds.reduce((s, w) => s + w.lessons.length, 0), done = Object.keys(S.done).length;
  const pct = all ? Math.min(99, Math.round(100 * done / all)) : 0, tests = Object.keys(S.exams).length;
  const nextW = C.worlds.find(w => !S.exams[w.id] && unlocked(w)) || C.worlds[0];
  const nextL = nextW.lessons.find(l => !S.done[l.id]) || nextW.lessons[0];
  const box = (x1, y1, x2, y2) => `left:${(100 * x1 / HOME_W).toFixed(3)}%;top:${(100 * y1 / HOME_H).toFixed(3)}%;width:${(100 * (x2 - x1) / HOME_W).toFixed(3)}%;height:${(100 * (y2 - y1) / HOME_H).toFixed(3)}%`;
  const tiles = C.worlds.map((w, k) => { const t = HOME_TILES[w.id]; if (!t) return ""; const p = worldProgress(w), mastered = !!S.exams[w.id], lock = !unlocked(w);
    const badge = t[1] && !lock ? `<i class="hbadge ${mastered ? "star" : "open"}" style="${box(t[1][0] - 38, t[1][1] - 40, t[1][0] + 38, t[1][1] + 40)}">${mastered ? "⭐" : "▶"}</i>` : "";
    return badge + `<button class="hhot" data-w="${w.id}" aria-label="${esc(w.en)}${lock ? " (locked)" : ""}" style="${box(...t[0])}"></button>`; }).join("");
  const nav = [["plans", "Unlock", 120], ["roadmap", "Path", 300], ["voice", "Voice", 470], ["parent", "Parents", 640], ["about", "About", 815]]
    .map(([r, n, x]) => `<button class="hhot hnav ${r === "voice" && "speechSynthesis" in window && !TEV ? "alert" : ""}" data-go="${r}" aria-label="${n}" style="${box(x - 80, 1525, x + 80, 1650)}"></button>`).join("");
  app.innerHTML = `<div class="hscene2"><div class="hblur"></div><div class="hwrap" id="hwrap">
      <img class="hpic" src="art/home/home_main.webp" alt="Mana Bhasha: learn Telugu" decoding="async" draggable="false">
      <div class="vine hlogo" style="${box(205, 70, 740, 260)}"></div>
      ${tiles}
      <div class="hprog" style="${box(268, 1306, 714, 1345)}">${pct}% • ${done} / ${all} lessons • ${tests} / ${C.worlds.length} tests</div>
      <button class="hhot hgo" id="wgo" aria-label="${done ? "Continue" : "Start"}" style="${box(218, 1370, 722, 1490)}"></button>
      ${nav}
      ${localStorage.getItem("mb_admin") === "1" ? '<button class="hadm" data-adm>⚙ Admin</button>' : ""}
    </div><p class="wlegal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p></div>`;
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { FX.whoosh(); stopSpeech(); go("world/" + b.dataset.w); });
  app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { FX.pop(); stopSpeech(); go(b.dataset.go); });
  { const ab = $("[data-adm]"); if (ab) ab.onclick = () => { location.href = "/admin/"; }; }
  $("#wgo").onclick = () => { FX.pop(); stopSpeech(); go(done ? `lesson/${nextW.id}/${nextL.id}` : ""); if (!done) route(); };
}

// ---------- owner-only voice lab: hear each Telugu month in several spellings, tap the best one ----------
const LABV = { "చైత్రం": ["చైత్రం", "చైత్రమ్", "చైతరం", "చయిత్రం", "చైత్ త్రం"], "వైశాఖం": ["వైశాఖం", "వైశాఖమ్", "వైషాఖం", "వైశాఖ౦"], "జ్యేష్ఠం": ["జ్యేష్ఠం", "జ్యేష్ఠమ్", "జ్యేష్టం", "జ్యేష్ట్టం"],
  "ఆషాఢం": ["ఆషాఢం", "ఆషాఢమ్", "ఆషాడం", "ఆషాఢ౦"], "శ్రావణం": ["శ్రావణం", "శ్రావణమ్", "శ్రావణ౦", "శ్రావనం"], "భాద్రపదం": ["భాద్రపదం", "భాద్రపదమ్", "భాద్ర పదం", "భాదరపదం", "బాద్రపదం"],
  "ఆశ్వయుజం": ["ఆశ్వయుజం", "ఆశ్వీజం", "ఆశ్వయుజమ్", "ఆశ్వ యుజం"], "కార్తీకం": ["కార్తీకం", "కార్తీకమ్", "కార్తీ కం", "కార్తిక్కం", "కార్తీక౦"], "మార్గశిరం": ["మార్గశిరం", "మార్గశిరమ్", "మార్గశిర౦", "మార్గ శిరం"],
  "పుష్యం": ["పుష్యం", "పుష్యమ్", "పుష్షం", "పుష్య్యం", "పుషయం", "పుష్ యం"], "మాఘం": ["మాఘం", "మాఘమ్", "మాఘ౦", "మాగం"], "ఫాల్గుణం": ["ఫాల్గుణం", "ఫాల్గుణమ్", "ఫాల్గున౦", "ఫాల్గునం"] };
function voicelab() {
  const pick1 = JSON.parse(localStorage.getItem("mb_lab") || "{}");
  const raw = t => { stopSpeech(); if (!TEV) { alert("No Telugu voice on this phone"); return; } const u = new SpeechSynthesisUtterance(t); u.voice = TEV; u.lang = TEV.lang; u.rate = .82; speechSynthesis.speak(u); };
  const draw = () => { app.innerHTML = `<h2>🔊 Voice lab (owner)</h2><div class="tip">Each month has several spellings. Tap ▶ to hear. Tap ✅ on the one that sounds CLEAREST. Then send me a screenshot of the list at the bottom.</div>
    ${Object.keys(LABV).map((m, mi) => `<div class="card" style="margin:10px 0"><b class="te" style="font-size:20px">${m}</b>${LABV[m].map((v, vi) => `<div class="row" style="display:flex;gap:8px;align-items:center;margin:6px 0"><button class="btn" data-p="${mi}.${vi}">▶ ${vi + 1}</button><span class="te" style="flex:1;font-size:18px">${v}</span><button class="btn ${pick1[m] === v ? "go" : ""}" data-c="${mi}.${vi}">✅</button></div>`).join("")}</div>`).join("")}
    <div class="card"><b>Chosen</b><div class="te" style="font-size:18px;line-height:1.8">${Object.keys(LABV).map(m => `${m} → <b>${pick1[m] || "—"}</b>`).join("<br>")}</div></div>`;
    app.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { const [a, c] = b.dataset.p.split("."); raw(LABV[Object.keys(LABV)[a]][c]); });
    app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const [a, c] = b.dataset.c.split("."), m = Object.keys(LABV)[a]; pick1[m] = LABV[m][c]; localStorage.setItem("mb_lab", JSON.stringify(pick1)); const y = scrollY; draw(); scrollTo(0, y); }); };
  draw();
}
// ---------- voice help: one tap guide to enable the phone's Telugu voice ----------
function voice() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), has = !!TEV;
  const steps = ios ? ["Open <b>Settings</b> → <b>Accessibility</b> → <b>Spoken Content</b> → <b>Voices</b>", "Choose <b>Telugu</b> and download a voice", "Come back here and tap <b>Test voice</b>"]
    : ["Tap <b>Open voice settings</b> below (or Settings → System → Languages → <b>Text-to-speech</b>)", "Choose <b>Speech Services by Google</b> → <b>Install voice data</b> → <b>Telugu (India)</b>", "Come back here and tap <b>Test voice</b>"];
  app.innerHTML = `<h2>Teacher voice</h2>
    <div class="glass vbox"><div class="vstat ${has ? "ok" : "no"}">${has ? "✅ Telugu voice found on this phone" : "⚠️ No Telugu voice found yet"}</div>
      <button class="btn go big" id="vtest">🔊 Test voice</button>
      <ol class="vsteps">${steps.map(s => `<li>${s}</li>`).join("")}</ol>
      ${ios ? "" : `<a class="btn" id="vset" href="intent:#Intent;action=com.android.settings.TTS_SETTINGS;end">⚙️ Open voice settings</a><a class="btn" id="vplay" href="https://play.google.com/store/apps/details?id=com.google.android.tts" target="_blank" rel="noopener">Get “Speech Services by Google”</a>`}
      <p class="foot" style="margin:6px 0 0">Ask a parent to help. The voice is made by your phone, nothing is recorded or sent anywhere.</p></div>`;
  { const vs = $("#vset"); if (vs) vs.onclick = e => { e.preventDefault(); FX.pop();
      const tries = ["intent:#Intent;action=com.android.settings.TTS_SETTINGS;end", "intent:#Intent;action=android.speech.tts.engine.INSTALL_TTS_DATA;package=com.google.android.tts;end", "intent:#Intent;action=android.settings.SETTINGS;end"];
      let k = 0; const go1 = () => { if (document.hidden || k >= tries.length) return; location.href = tries[k++]; setTimeout(go1, 1000); }; go1(); }; }
  $("#vtest").onclick = () => { FX.pop(); const ok = speak("నమస్కారం! నేను మీ శారద టీచర్‌ని. మనం కలిసి తెలుగు నేర్చుకుందాం!"); if (!ok) $(".vstat").textContent = "⚠️ Still no Telugu voice: please follow the steps below"; else setTimeout(() => { $(".vstat").className = "vstat ok"; $(".vstat").textContent = TEV ? "✅ Telugu voice found on this phone" : "🔊 If you heard Telugu, you are all set!"; }, 600); };
}

// owner switch inside the customer app: tap the four "మ న భా ష" tiles 5 times quickly -> everything unlocked on THIS phone (tap 5 times again = customer view)
(() => { let n = 0, t0 = 0; document.addEventListener("click", e => { if (!e.target.closest(".vine")) return; const now = Date.now(); n = now - t0 < 1800 ? n + 1 : 1; t0 = now;
  if (n >= 5) { n = 0; const on = localStorage.getItem("mb_admin") === "1"; localStorage.setItem("mb_admin", on ? "0" : "1"); FX.chime(); alert(on ? "Admin OFF: customer view, locks ON" : "Admin ON: everything unlocked + ⚙ Admin button"); location.reload(); } }); })();
// ---------- views ----------
function onboarding() {
  $("#back").hidden = true;
  document.body.classList.remove("welcoming", "inlesson");   // first screen uses the normal page padding (the logo tiles must not cover the owl's words)
  app.innerHTML = `${guide("నమస్కారం! I'm <b>Chitti</b> the owl 🦉<br>Sarada Teacher and I will help you learn Telugu. Who is learning today?")}
    <div class="who">
      <button data-w="kid"><span>🧒</span>A child<br><small class="muted">with Amma/Nanna nearby</small></button>
      <button data-w="adult"><span>🧑</span>A grown-up<br><small class="muted">learning for myself</small></button>
    </div>${installBanner()}<p class="foot">No sign-up. We never collect any data about your child.</p>`;
  wireInstall();
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { S.who = b.dataset.w; save(); FX.good(); route(); setTimeout(() => speak(PHRASES.welcome), 400); });
}

function worldProgress(w) { const d = w.lessons.filter(l => S.done[l.id]).length; return { d, n: w.lessons.length, pct: Math.round(100 * d / w.lessons.length) }; }

function homeMap() {
  document.body.classList.toggle("adult", adult());
  const nowW = C.worlds.find(w => !S.exams[w.id] && unlocked(w));
  const next = nowW || C.worlds[0];
  const hello = adult() ? `Welcome back! Next up: <b>${next.en}</b>.` : `Hi! Let's play in the <b class="te">${next.te}</b> today! 🎈`;
  app.innerHTML = guide(hello, "wave") + installBanner() + `<div class="map">${C.worlds.map((w, i) => {
      const lock = !unlocked(w); const st = S.exams[w.id] ? starsFor(S.exams[w.id]) : 0;
      return `${i ? '<div class="path"></div>' : ""}<button class="node ${lock ? "locked" : ""} ${nowW === w ? "now" : ""}" style="--c:${w.color};animation-delay:${i * .06}s" data-w="${w.id}">
        ${ART.ISLE[w.id] ? `<span class="isl" style="--gx:${ART.ISLE[w.id][0]}%;--gy:${ART.ISLE[w.id][1]}%"><img src="art/islands/island_${w.id}.webp" alt="" decoding="async"><b class="te">${w.icon}</b>${lock ? '<span class="lock"><img src="art/ui/lock_gold.webp" alt=""></span>' : ""}</span>` : `<span class="orb te">${w.icon}${lock ? '<span class="lock"><img src="art/ui/lock_gold.webp" alt=""></span>' : ""}</span>`}
        <span class="t1 te">${w.te}</span><span class="t2">${i + 1}. ${w.en}${w.free ? " · FREE" : " · 1st lesson free"}</span>
        <span class="sts">${S.exams[w.id] ? [0, 1, 2].map(i => `<img class="si" src="art/ui/star_${i < st ? "gold" : "empty"}.webp" alt="">`).join("") : ""}</span></button>`;
    }).join("")}<div class="path"></div>
    <button class="node cert-node" data-cert>${`<span class="isl" style="--gx:${ART.ISLE.cert[0]}%;--gy:${ART.ISLE.cert[1]}%"><img src="art/islands/island_cert.webp" alt="" decoding="async"><b>🎓</b></span>`}<span class="t1">Certificate</span><span class="t2">Pass all ${C.worlds.length} tests</span></button></div>
    <div class="row"><button class="btn go" data-plans>⭐ Unlock all worlds</button><button class="btn" data-road>🗺️ Course path</button><button class="btn" data-parent>Parent corner</button><button class="btn" data-about>ℹ️ About</button></div>
    <p class="foot">We never collect any data about your child. Progress stays only on this device.</p><p class="foot legal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p>`;
  wireInstall();
  app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { const w = C.worlds.find(x => x.id === b.dataset.w); go("world/" + w.id); });
  $("[data-cert]").onclick = () => go("cert");
  $("[data-plans]").onclick = () => go("plans");
  $("[data-road]").onclick = () => go("roadmap");
  $("[data-parent]").onclick = () => go("parent");
  $("[data-about]").onclick = () => go("about");
}

function world(id) {
  const w = C.worlds.find(x => x.id === id); if (!w) return home();
  document.documentElement.style.setProperty("--c", w.color);
  const allDone = w.lessons.every(l => S.done[l.id]);
  app.innerHTML = `<div class="whead"><img class="isl2" src="art/islands2/${w.id}.webp" alt="" decoding="async"><div><h2 class="te" style="margin:0">${w.te}</h2><div class="muted">${w.en}</div></div></div>
    ${guide(w.intro, "think")}
    <div class="wprog"><i style="width:${worldProgress(w).pct}%"></i><span>${worldProgress(w).d} / ${w.lessons.length} lessons${S.exams[w.id] ? " · test " + S.exams[w.id] + "%" : " · test not yet"}</span></div>
    <div class="lessons">${w.lessons.map((l, i) => `<button class="lesson ${S.done[l.id] ? "done" : ""} ${canLesson(w, l) ? "" : "lockd"}" data-l="${l.id}" style="animation-delay:${i * .05}s">
      <span class="n">${S.done[l.id] ? '<img class="ck" src="art/ui/check_green.webp" alt="">' : i + 1}</span><span class="lt te">${l.title}</span><span>${canLesson(w, l) ? "›" : '<img class="lk" src="art/ui/lock_gold.webp" alt="">'}</span></button>`).join("")}
      <button class="lesson exam" data-exam><span class="n" style="background:#f2a900">${S.exams[w.id] ? '<img class="mi" src="art/ui/medal_gold.webp" alt="">' : "📝"}</span><span class="lt">పరీక్ష · Test${S.exams[w.id] ? " — " + S.exams[w.id] + "% " + "⭐".repeat(starsFor(S.exams[w.id])) : allDone ? "" : "<br><small class='muted'>Finish the lessons first, or try anyway!</small>"}</span><span>›</span></button>
    </div>`;
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { const l = w.lessons.find(x => x.id === b.dataset.l); go(canLesson(w, l) ? `lesson/${w.id}/${l.id}` : "plans"); });
  $("[data-exam]").onclick = () => go(unlocked(w) ? "exam/" + w.id : "plans");
  { const my = ++tok, key = "mb_wsaid_" + w.id; if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, "1"); setTimeout(() => { if (my === tok) speak(`ఇప్పుడు మనం ${w.te} నేర్చుకుందాం.`, null, () => speakEn(w.intro)); }, 600); } }   // the world intro is said ONCE per visit to the app, not every time the child comes Back
}

const enLine = t => t ? "In English: " + String(t).replace(/\s*·.*$/, "") + "." : null;
// Build "pages" for a lesson: h = html, say = audio text, b = what the teacher's speech bubble shows
function pagesFor(l) {
  const L = it => ({
    b: it.t + (it.w ? " … " + it.w : ""), say: it.w ? it.t + ". " + it.w : it.t, en: enLine(it.en),
    h: `<div class="ltr"><div class="rays"></div><div class="big te">${it.t}</div></div>
      ${it.s ? `<div class="say">Say <b>"${esc(it.s)}"</b>${it.hint ? " — " + esc(it.hint) : ""}</div>` : ""}
      ${it.w ? wpic(it.w, it.pic) : `<div class="pic wig">${it.pic}</div>`}${it.w ? `<div class="word te">${it.w}</div>${trLine(it.w)}` : ""}<div class="en">${esc(it.en)}</div>${it.w ? "" : it.w2 ? `${wpic(it.w2, "")}<div class="word te">${it.w2}</div>${trLine(it.w2)}` : `<div class="say" style="font-size:15px;margin:6px 0">${esc(it.hint || "")}</div>`}${audioBtn(it.w ? it.t + ". " + it.w : it.w2 ? it.t + ". " + it.w2 : it.t)}` });
  if (l.type === "letters") return l.items.map(L);
  if (l.type === "gunintham") {
    const row = gunintham(l.base);
    return [{ b: `${l.base} + ా = ${l.base}ా`, say: null,
      h: `<div class="mid te">${l.base} + ా = ${l.base}ా</div><div class="say">Each vowel sign changes the sound of <b class="te">${l.base}</b>.</div>
        <div class="grid4">${row.map((r, i) => `<span class="cell te" style="animation-delay:${i * .04}s">${r.t}</span>`).join("")}</div>` },
      ...row.map(r => ({ b: r.t, say: r.t, h: `<div class="ltr"><div class="rays"></div><div class="big te">${r.t}</div></div><div class="say">${l.base} + "${r.s}"</div>${audioBtn(r.t)}` }))];
  }
  if (l.type === "words") return l.items.map(it => { const ex = (typeof EXPLAIN !== "undefined" && EXPLAIN[it.t]) || (typeof explainConjunct === "function" ? explainConjunct(it.note) : "");
    return { b: it.t, say: it.t + (ex ? ". " + ex : ""), rep: it.t, en: enLine(it.en),
    h: `${wpic(it.k || it.t, it.pic, "font-size:84px")}<div class="mid te">${it.t}</div>${trLine(it.t)}<div class="en">${esc(it.en)}</div>${it.note ? `<div class="note te">${it.note}</div>` : ""}${EXPLAIN && EXPLAIN[it.t] ? `<div class="note te ex">${EXPLAIN[it.t]}</div>` : ""}${audioBtn(it.t)}` }; });
  if (l.type === "sentences" || l.type === "story") return l.items.map(it => ({ b: it.t, say: it.t, en: enLine(it.en),
    h: `<div class="pic wig">${l.type === "story" ? "🦜" : "💬"}</div><div class="sent te">${it.t}</div>${trLine(it.t)}<div class="en">${esc(it.en)}</div>${it.note ? `<div class="note te">${it.note}</div>` : ""}${audioBtn(it.t)}` }));
  if (l.type === "poem") return [
    { b: l.title, say: null, h: `<div class="pic wig">🎵</div><div class="mid te" style="font-size:40px">${l.title}</div><div class="en">${esc(l.kind)}</div>` },
    { b: "🎵", poem: true, say: l.lines.join(". "), h: `<div class="poem te">${l.lines.map((x, i) => `<div style="animation-delay:${i * .3}s">${x}</div>`).join("")}</div>${audioBtn(l.lines.join(". "))}` },
    { b: "💡", say: null, h: `<div class="pic wig">💡</div><div class="say"><b>Meaning</b></div><div class="en" style="font-size:18px">${esc(l.meaning)}</div>` }];
  return [];
}

function lesson(wid, lid) {
  const w = C.worlds.find(x => x.id === wid); const l = w && w.lessons.find(x => x.id === lid);
  if (!l) return home();
  if (!canLesson(w, l)) return plans();
  document.documentElement.style.setProperty("--c", w.color);
  if (l.type === "trace") return trace(w, l);
  const pages = pagesFor(l); let i = 0;
  { const it = introFor(w, l);
    pages.unshift({ b: it.shown, say: it.say, en: it.en,
      h: `<div class="pic wig">📖</div><div class="mid te" style="font-size:34px">${it.shown}</div>${it.sub ? `<div class="en" style="font-size:20px">${esc(it.sub)}</div>` : ""}<div class="say" style="font-size:16px;margin-top:10px">Today's lesson · ${pages.length} pages</div>` }); }
  setTimeout(() => FX.whoosh(), 350);
  const tv = ((C.worlds.indexOf(w) + w.lessons.indexOf(l)) % 2) ? "tvr" : "tvl";   // tvl: Amma left of the board (pointer toward the board) · tr: Amma right, mirrored
  app.innerHTML = `<div class="lstage ${tv}"><div class="bdwrap"><img class="bdimg" src="art/bg/board.webp" alt="" decoding="async"><div class="book" id="book"></div><img class="perchowl owl ch" data-talk data-lip="mascot" src="art/mascot/wave.webp" alt=""></div>
      ${teachTag(outfitFor(w.id), "teach")}<div class="spk" id="spk"></div></div><div class="bubble te" id="bub" hidden></div>
    <div class="navrow"><button class="btn imgbtn" id="prev" data-q aria-label="Back"></button><div class="dots" id="dots"></div><span class="nxt"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go imgbtn" id="next" data-q aria-label="Next"></button></span></div>
    <div class="gtip">💡 ${adult() ? "Repeat each one aloud 3 times." : "Listen first, then say it back together."}</div>`;
  const book = $("#book");
  function show(dir) {
    const my = ++tok;
    book.querySelectorAll(".page").forEach((x, ix, all) => { if (ix < all.length - 1) x.remove(); });
    const old = book.querySelector(".page");
    const p = document.createElement("div"); p.className = "page" + (dir ? (dir > 0 ? " in-next" : " in-prev") : "");
    p.innerHTML = pages[i].h + `<span class="pg-no">${i + 1} / ${pages.length}</span>`;
    if (old) { old.classList.add(dir > 0 ? "out-next" : "out-prev"); setTimeout(() => old.remove(), 300); }
    book.appendChild(p); fitSoon(p);
    { const nx = document.querySelector(".nxt"); if (nx) nx.classList.remove("ready"); whenSpoken(my, () => { frogReady(); if (pages[i].say && !pages[i].poem && String(pages[i].say).length < 70) idleRepeat(my, () => speak(pages[i].rep || pages[i].say), 12000); }, pages[i].say ? 4500 : 900); }
    const ab = p.querySelector(".audio"); const spk = $("#spk"); spk.innerHTML = ab ? ab.outerHTML : ""; if (ab) ab.remove(); wireAudio(spk); wireAudio(p);
    const bub = $("#bub"); bub.textContent = pages[i].b || ""; bub.style.animation = "none"; void bub.offsetWidth; bub.style.animation = "";
    $("#dots").innerHTML = pages.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("");
    $("#prev").disabled = i === 0; const fin = i === pages.length - 1; $("#next").classList.toggle("fin", fin); $("#next").textContent = fin ? "Done ⭐" : "";
    if (dir) FX.flip();
    setTimeout(() => {
      if (my !== tok || !pages[i].say) return;
      speak(pages[i].say, null, pages[i].en ? () => speakEn(pages[i].en) : null);
      if (pages[i].poem && player) { const pl = player; pl.ontimeupdate = () => { const ls = document.querySelectorAll(".poem div"); if (!ls.length || !pl.duration) return; const idx = Math.min(ls.length - 1, Math.floor(pl.currentTime / pl.duration * ls.length)); ls.forEach((d, k) => d.classList.toggle("hl", k === idx)); }; }
    }, dir ? 420 : 700);
  }
  let busyUntil = 0;
  const free = () => { const t = Date.now(); if (t < busyUntil) return false; busyUntil = t + 620; return true; };
  const next = () => { if (!free()) return; if (i < pages.length - 1) { i++; show(1); } else finish(); };
  const prev = () => { if (!free()) return; if (i > 0) { i--; show(-1); } };
  $("#next").onclick = next; $("#prev").onclick = prev;
  let x0 = null;
  book.onpointerdown = e => x0 = e.clientX;
  book.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (dx < -40) next(); else if (dx > 40) prev(); };
  function finish() {
    stopSpeech();
    const first = !S.done[l.id]; if (first) { S.done[l.id] = 1; earn(3); }
    FX.win(); FX.applause(2); FX.rain(34); setTimeout(() => speak(PHRASES.lesson_done), 600);
    app.innerHTML = `<div class="result"><div class="big-ch">${ART.chitti("cheer")}</div>
      ${first ? '<img class="prize" src="art/ui/chest_open.webp" alt="">' : ""}
      <div class="bubble" style="display:inline-block;margin:6px 0">${adult() ? "Lesson complete! " + (first ? "+3 ⭐" : "") : "బాగుంది! Super! " + (first ? "You earned 3 stars! ⭐⭐⭐" : "")}</div>
      <div class="row"><span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="play">🎯 Play the game</button></span><button class="btn" id="back2">Back</button></div></div>`;
    whenSpoken(tok, frogReady, 4000);
    $("#play").onclick = () => go(`exam/${w.id}/${l.id}`);
    $("#back2").onclick = () => go("world/" + w.id);
  }
  show(0);
}

// Questions from a lesson (or the whole world for the test)
const qlisten = () => `<div class="qlisten">${SPK}</div><div class="say">Listen, then tap the answer</div>`;
const qbig = t => `<div class="qbig">${t}</div>`;
const OUTFITS = ["idle", "o1", "o2", "o3", "o4", "o5", "o6"];   // idle = purple saree (talking frames exist)
const outfitFor = key => { const i = typeof key === "number" ? key : Math.max(0, C.worlds.findIndex(w => w.id === key)); return OUTFITS[i % OUTFITS.length]; };
const teachTag = (outfit, id, cls) => `<img class="teach ${cls || ""}" id="${id}" data-talk data-lip="teacher" ${outfit === "idle" ? "" : "data-nolip"} data-dir="${outfit === "idle" ? "L" : "R"}" data-outfit="${outfit}" src="art/teacher/${outfit}.webp" alt="">`;
const qpic = word => `<div class="qpic"><img src="art/words/${WMAP[word]}" alt="" decoding="async"></div>`;
function qPool(w, onlyLesson) {
  const out = [];
  w.lessons.filter(l => !onlyLesson || l.id === onlyLesson).forEach(l => {
    if (l.type === "letters") l.items.forEach(it => {
      const art = it.w && WMAP[it.w];
      out.push({ ans: it.t, art: !!art, show: art ? qpic(it.w) : qlisten(),
        prompt: art ? "Which letter does this start with?" : "Find the letter you hear", pool: l.items.map(x => x.t),
        say: it.w ? it.t + ". " + it.w : it.t, pq: art ? PHRASES.q_letter : PHRASES.q_sound, stim: art ? null : it.t });
    });
    if (l.type === "gunintham") gunintham(l.base).slice(0, 14).forEach(r => out.push({ ans: r.t, prompt: `Which one is ${l.base} + "${r.s}"?`, art: false, kind: "listen", show: qlisten(), pool: gunintham(l.base).map(x => x.t), say: r.t, pq: PHRASES.q_sound, stim: r.t }));
    if (l.type === "words") l.items.forEach(it => out.push({ ans: it.t, prompt: WMAP[it.k || it.t] ? "Which word is this?" : "Which word means this?", art: !!WMAP[it.k || it.t], show: WMAP[it.k || it.t] ? qpic(it.k || it.t) : qbig(`“${esc(it.en)}”`), pool: l.items.map(x => x.t), small: true, say: it.t, pq: PHRASES.q_word }));
    if (l.id === "p24") out.slice(-l.items.length).forEach(o => { o.pq = "ఈ బొమ్మలో ఉన్న నెల ఏది?"; o.prompt = "Which month is in this picture?"; });
    if (l.type === "sentences" || l.type === "story") l.items.forEach(it => out.push({ ans: it.t, prompt: "Which one means:", show: `<div class="word" style="font-size:24px">"${esc(it.en)}"</div>`, pool: l.items.map(x => x.t), small: true, two: true, say: it.t, pq: PHRASES.q_mean }));
    if (l.type === "poem") out.push({ ans: l.lines[1], prompt: "What comes next?", show: `<div class="te" style="font-size:20px;font-weight:700">${l.lines[0]}</div>`, pool: w.lessons.filter(x => x.type === "poem").flatMap(x => x.lines.slice(1)), small: true, two: true, pq: PHRASES.q_next });
    if (l.type === "trace") l.items.forEach(t => out.push({ ans: t, prompt: "Find this letter", art: false, kind: "listen", show: qlisten(), pool: l.items, say: t, pq: PHRASES.q_find, stim: t }));
  });
  return out;
}

function exam(wid, onlyLesson) {
  const w = C.worlds.find(x => x.id === wid); if (!w) return home();
  if (!onlyLesson && !unlocked(w)) return plans();
  if (onlyLesson && !canLesson(w, w.lessons.find(x => x.id === onlyLesson))) return plans();
  document.documentElement.style.setProperty("--c", w.color);
  const isTest = !onlyLesson;
  const pool = qPool(w, onlyLesson), N = isTest ? 10 : 6;
  // only questions with a real picture (or listening-type lessons); questions without a related picture are left out
  const keep = pool.filter(q => q.art !== false || q.kind === "listen");
  const qs = shuffle((keep.length ? keep : pool)).slice(0, N);   // a world with no pictures yet falls back to all questions
  let k = 0, right = 0, combo = 0;
  function ask() {
    const q = qs[k];
    const wrongs = shuffle([...new Set(q.pool)].filter(x => x !== q.ans)).slice(0, q.two ? 1 : 2);
    const opts = shuffle([q.ans, ...wrongs]);
    app.innerHTML = `<div class="lstage qs ${(C.worlds.indexOf(w) % 2) ? "tvr" : "tvl"}"><div class="bdwrap"><img class="bdimg" src="art/bg/board.webp" alt="" decoding="async"><div class="book"><div class="page qpage"><div class="qprompt">${k + 1}/${qs.length} · ${q.prompt}</div>${q.show}</div><div class="qseg" aria-label="Progress">${qs.map((_, i) => `<i class="${i < k ? "on" : i === k ? "cur" : ""}"></i>`).join("")}<img src="art/ui/star_gold.webp" alt=""></div><div class="combo" id="combo"></div></div>
        <img class="perchowl owl ch" id="qowl" data-talk data-lip="mascot" src="art/mascot/happy.webp" alt=""></div>
        ${teachTag(outfitFor(w.id), "qteach")}<div class="spk"><button class="audio" id="qplay" data-q aria-label="Listen / stop">${SPK}</button></div></div>
      <div class="choices ${q.two ? "two" : ""}">${opts.map(o => `<button class="choice te ${q.small ? "small" : ""}" data-o="${esc(o)}" data-q>${o}</button>`).join("")}</div>
      <div class="cheer" id="cheer"></div>`;
    wireAudio(app);
    const myq = tok;
    const playQ = () => speak(q.pq, null, q.stim ? () => speak(q.stim) : null);
    $("#qplay").onclick = () => { FX.pop(); cancelIdle(); if (document.body.classList.contains("speaking")) stopSpeech(); else playQ(); };
    setTimeout(() => { if (myq === tok) playQ(); }, 500);
    whenSpoken(myq, () => idleRepeat(myq, playQ, 14000), 5000);
    const pose = (el, f) => { if (el) { el.src = f; el.dataset.src0 = f; } };
    const mood = e => { const T = $("#qteach"); if (T && T.hasAttribute("data-nolip")) { T.classList.remove("cheerhop"); void T.offsetWidth; if (e === "cheer") { T.classList.add("cheerhop"); setTimeout(() => FX.boing(), 80); }
      if (T.dataset.outfit === "o1") { const jp = e === "cheer" ? "j_clap" : e === "oops" ? "j_encourage" : null; if (jp) { T.src = `art/teacher/${jp}.webp`; setTimeout(() => { if (T.dataset.outfit === "o1") T.src = "art/teacher/o1.webp"; }, 1500); } } } const o = { cheer: "celebrate", oops: "encourage" }[e] || "happy"; pose($("#qowl"), `art/mascot/${o}.webp`); if (!$("#qteach").hasAttribute("data-nolip")) pose($("#qteach"), `art/teacher/${e === "cheer" ? "happy" : "idle"}.webp`); setTimeout(() => { pose($("#qowl"), "art/mascot/happy.webp"); if (!$("#qteach").hasAttribute("data-nolip")) pose($("#qteach"), "art/teacher/idle.webp"); }, 1400); };
    let tried = false;
    let lockUntil = 0;
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      if (Date.now() < lockUntil) return; lockUntil = Date.now() + 450;
      FX.unlock();
      if (b.dataset.o === q.ans) { { const st = (S.stat = S.stat || {}); const r = (st[w.id] = st[w.id] || { ok: 0, no: 0, miss: {} }); if (!tried) r.ok++; save(); }
        b.classList.add("right"); const r = b.getBoundingClientRect();
        FX.good(); FX.applause(1); FX.cheer(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, ["⭐", "✨", "🍬", "💖"], 14);
        if (!tried) { right++; combo++; } else combo = 0;
        const cb = $("#combo"); if (combo >= 2) { cb.textContent = `×${combo} 🔥`; cb.classList.remove("show"); void cb.offsetWidth; cb.classList.add("show"); }
        $("#cheer").className = "cheer"; $("#cheer").textContent = tried ? "Got it 👍" : ["బాగుంది! ⭐", "Super! 🎉", "భలే! 🌟", "Wow! 💖"][k % 4];
        mood("cheer"); const pr = pick(PHRASES.praise);
        app.querySelectorAll(".choice").forEach(x => x.disabled = true);
        // go on ONLY after the teacher has finished the word AND the praise (never cut off), with a calm minimum of 2 s and a 12 s safety net
        const tAns = Date.now(); let adv = false;
        const nextQ = () => { if (adv || myq !== tok) return; adv = true; k++; k < qs.length ? ask() : done(); };
        const after = () => setTimeout(nextQ, Math.max(800, 2000 - (Date.now() - tAns)));
        setTimeout(nextQ, 12000);
        if (q.say) speak(q.say, null, () => speak(pr, null, after)); else speak(pr, null, after);
      } else { { const st = (S.stat = S.stat || {}); const r = (st[w.id] = st[w.id] || { ok: 0, no: 0, miss: {} }); r.no++; const key = String(q.ans).slice(0, 12); r.miss[key] = (r.miss[key] || 0) + 1; save(); } tried = true; combo = 0; FX.bad(); b.classList.add("wrong"); mood("oops"); $("#cheer").className = "cheer no"; $("#cheer").textContent = isTest ? "Not this one…" : "Try again 🙂"; $("#combo").textContent = ""; speak(pick(PHRASES.warn), null, () => setTimeout(() => { if (myq === tok) playQ(); }, 1200)); }
    });
  }
  async function done() {
    const pct = Math.round(100 * right / qs.length), pass = pct >= PASS * 100, st = starsFor(pct);
    if (isTest && pass && (!S.exams[w.id] || S.exams[w.id] < pct)) { S.exams[w.id] = pct; earn(10); } else if (!isTest) earn(right);
    app.innerHTML = `<div class="result"><div class="big-ch">${ART.chitti(pass ? "cheer" : "think")}</div>
      <div class="stars">${[0, 1, 2].map(i => `<span class="${i < st ? "" : "off"}" style="animation-delay:${i * .35}s"><img src="art/ui/star_${i < st ? "gold" : "empty"}.webp" alt=""></span>`).join("")}</div>
      ${isTest && pass ? '<img class="prize" src="art/ui/trophy.webp" alt="">' : ""}<div class="score">${pct}%</div>
      <div class="bubble" style="display:inline-block;margin:6px 0">${isTest ? (pass ? `🏅 You passed the <b class="te">${w.te}</b> test! +10 ⭐` : "Almost! You need 80% to pass. Practice a little and try again — you can do it! 💪") : `You got ${right} of ${qs.length}! +${right} ⭐`}</div>
      <div class="row"><button class="btn go big" id="again">${pass ? "Play again" : "Try again"}</button><button class="btn" id="back2">Back</button></div></div>`;
    $("#again").onclick = () => exam(wid, onlyLesson);
    $("#back2").onclick = () => go("world/" + w.id);
    const my = tok;
    if (pass) { FX.win(); FX.applause(2.8); FX.rain(40); }
    setTimeout(() => { if (my === tok) speak(isTest ? (pass ? PHRASES.test_pass : PHRASES.test_fail) : pick(PHRASES.praise)); }, 700);
    for (let i = 0; i < st; i++) { await wait(350); if (my !== tok) return; FX.star(i); }
  }
  qs.length ? ask() : home();
}

// how well did the finger follow the letter? coverage of the glyph + precision of the stroke (0..1), computed on a small grid
function traceScore(cv, ghost) {
  const S = 4, w = Math.max(8, Math.round(cv.width / S)), h = Math.max(8, Math.round(cv.height / S));
  const cvr = cv.getBoundingClientRect(), gr = (() => { const r = document.createRange(); r.selectNodeContents(ghost); return r.getBoundingClientRect(); })();
  const gc = document.createElement("canvas"); gc.width = w; gc.height = h; const g = gc.getContext("2d");
  const cs = getComputedStyle(ghost), px = parseFloat(cs.fontSize) * (w / cvr.width);
  g.font = `700 ${px}px "Noto Sans Telugu"`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#000";
  const text = ghost.textContent, m = g.measureText(text), cx = (gr.left + gr.width / 2 - cvr.left) * (w / cvr.width), cy = (gr.top + gr.height / 2 - cvr.top) * (h / cvr.height);
  const asc = m.actualBoundingBoxAscent || px * .7, desc = m.actualBoundingBoxDescent || 0;
  g.fillText(text, cx, cy + (asc - desc) / 2);
  const sc = document.createElement("canvas"); sc.width = w; sc.height = h; sc.getContext("2d").drawImage(cv, 0, 0, w, h);
  const G = g.getImageData(0, 0, w, h).data, T = sc.getContext("2d").getImageData(0, 0, w, h).data;
  const dil = (mask, r) => { const out = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x]) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const yy = y + dy, xx = x + dx; if (yy >= 0 && yy < h && xx >= 0 && xx < w) out[yy * w + xx] = 1; } return out; };
  const gm = new Uint8Array(w * h), tm = new Uint8Array(w * h); let gn = 0, tn = 0;
  for (let k = 0; k < w * h; k++) { if (G[k * 4 + 3] > 100) { gm[k] = 1; gn++; } if (T[k * 4 + 3] > 100) { tm[k] = 1; tn++; } }
  if (!gn || !tn) return { cov: 0, prec: 0, ok: false, gn, tn };
  const tD = dil(tm, 3), gD = dil(gm, 4); let hit = 0, inside = 0;
  for (let k = 0; k < w * h; k++) { if (gm[k] && tD[k]) hit++; if (tm[k] && gD[k]) inside++; }
  const cov = hit / gn, prec = inside / tn, ratio = tn / gn; return { cov, prec, ratio, ok: cov >= 0.5 && prec >= 0.6 && ratio <= 2.6 };
}

window.traceScore = traceScore;   // exposed for tests/trace-check.e2e.js
function trace(w, l) {
  let i = 0;
  const tv = ((C.worlds.indexOf(w) + 1) % 2) ? "tvl" : "tvr";
  function draw() {
    const t = l.items[i];
    app.innerHTML = `<div class="lstage ${tv} trc"><div class="bdwrap"><img class="bdimg" src="art/bg/board.webp" alt="" decoding="async">
        <div class="book"><div class="page"><div class="qprompt" id="tmsg">${adult() ? "Trace the letter with your finger." : "Draw over the letter with your finger!"}</div>
          <div class="tracebox" id="tb"><div class="ghost te">${t}</div><canvas id="cv"></canvas></div></div></div>
        <img class="perchowl owl ch" id="qowl" data-talk data-lip="mascot" src="art/mascot/happy.webp" alt=""></div>
        ${teachTag(outfitFor(w.id), "qteach")}<div class="spk">${audioBtn(t)}</div></div>
      <div class="navrow"><button class="btn imgbtn" id="clr" aria-label="Clear"></button><div class="dots">${l.items.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div>
        <span class="nxt"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go imgbtn ${i < l.items.length - 1 ? "" : "fin"}" id="ok" aria-label="Next">${i < l.items.length - 1 ? "" : "Done ⭐"}</button></span></div>`;
    wireAudio(app); setTimeout(() => speak(i === 0 ? PHRASES.trace : null, null, () => speak(t)), 500);
    const cv = $("#cv"), tb = $("#tb"); const dpr = devicePixelRatio || 1; const g = cv.getContext("2d");
    // the board picture decides the size of the writing area: size the canvas whenever it really has a size (and again after the picture loads)
    const sizeCv = () => { const r = tb.getBoundingClientRect(); if (r.width < 40 || r.height < 40) return false; const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.lineCap = g.lineJoin = "round"; g.lineWidth = 14; g.strokeStyle = "#e8452f"; } return true; };
    sizeCv(); const bimg = document.querySelector(".bdimg"); if (bimg && !bimg.complete) bimg.addEventListener("load", () => { if (!inked) sizeCv(); }); requestAnimationFrame(() => { if (!inked) sizeCv(); }); setTimeout(() => { if (!inked) sizeCv(); }, 400);
    let down = false, inked = 0;
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.onpointerdown = e => { if (!inked) sizeCv(); down = true; cv.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...pos(e)); };
    let lastS = 0;
    cv.onpointermove = e => { if (!down) return; g.lineTo(...pos(e)); g.stroke(); inked++; const n = performance.now(); if (n - lastS > 70) { lastS = n; FX.scribble(); } if (inked === 15) frogReady(); };
    cv.onpointerup = () => down = false;
    $("#clr").onclick = () => { g.clearRect(0, 0, cv.width, cv.height); inked = 0; };
    let tries = 0;
    $("#ok").onclick = () => {
      if (inked < 15) { $("#tmsg").textContent = "Trace it first! ✍️"; speak("ముందు అక్షరాన్ని దిద్దు!"); return; }
      const sc = traceScore(cv, tb.querySelector(".ghost")); tries++;
      if (sc.ok || tries >= 3) {
        if (sc.ok) { FX.good(); FX.cheer(); $("#tmsg").textContent = "Correct! 🌟"; speak("కరెక్ట్‌గా రాశావు! " + pick(PHRASES.praise)); }
        const adv = () => { earn(1); const r2 = $("#ok").getBoundingClientRect(); FX.burst(r2.left + r2.width / 2, r2.top, ["⭐", "✨"], 10);
          if (i < l.items.length - 1) { i++; draw(); } else { if (!S.done[l.id]) { S.done[l.id] = 1; earn(3); } FX.win(); go("world/" + w.id); } };
        if (sc.ok) setTimeout(adv, 1900); else { $("#tmsg").textContent = "Good try! Let's go on."; speak("పర్వాలేదు, ముందుకు వెళ్దాం.", null, adv); }
      } else { FX.bad(); $("#tmsg").textContent = "Not quite, try again ✍️"; g.clearRect(0, 0, cv.width, cv.height); inked = 0; speak("కాదు, మళ్ళీ రాసి చూడు. అక్షరం మీద జాగ్రత్తగా దిద్దు."); }
    };
  }
  draw();
}

function roadmap() {
  const worldById = id => C.worlds.find(w => w.id === id);
  const stageStatus = st => {
    if (!st.worlds.length) return { tag: "In development", pct: 0, cls: "soon" };
    const passed = st.worlds.filter(id => S.exams[id]).length;
    return { tag: passed === st.worlds.length ? "Completed ✓" : "Available now", pct: Math.round(100 * passed / st.worlds.length), cls: passed === st.worlds.length ? "done" : "now" };
  };
  app.innerHTML = `<h2>Your path to fluent Telugu</h2>
    ${guide("Follow the path one stage at a time. 15 minutes a day is enough. Every stage has a test, and Sarada Teacher keeps guiding you further. 🌟", "happy")}
    <div class="road">${ROADMAP.map(st => { const x = stageStatus(st); return `<div class="stage ${x.cls}">
      <div class="sn">${st.icon}</div>
      <div class="sb"><div class="st1"><span class="te">${st.n}. ${st.te}</span> · ${st.en}</div>
        <div class="sg">${st.goal}</div>
        <div class="sm"><span class="tag ${x.cls}">${x.tag}</span>${st.worlds.length ? `<span class="bar"><i style="width:${x.pct}%"></i></span>` : ""}</div></div></div>`; }).join("")}</div>
    <aside class="tip"><b>How each stage works</b>1. <b>Learn</b> — a teacher speaks and shows each letter or word. 2. <b>Play</b> — a game to practise. 3. <b>Test</b> — pass with 80%. 4. <b>Earn</b> stars, badges and the final certificate.</aside>
    <aside class="tip"><b>Honest note</b>Stages 6–8 are being built right now. Stages 1–5 are ready to learn today; we keep adding lessons to them too.</aside>`;
}

function parent() {
  const days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5); return { k: d.toISOString().slice(0, 10), l: d.toLocaleDateString(undefined, { weekday: "short" }) }; });
  const mins = days.map(d => Math.round((S.min || {})[d.k] || 0)), mx = Math.max(10, ...mins);
  const lessonsDone = Object.keys(S.done).length, totalLessons = C.worlds.reduce((n, w) => n + w.lessons.length, 0);
  const wordsLearned = C.worlds.reduce((n, w) => n + w.lessons.filter(l => S.done[l.id]).reduce((m, l) => m + (l.items ? l.items.length : 0), 0), 0);
  const next = C.worlds.find(w => !S.exams[w.id]) || C.worlds[0];
  const nl = next.lessons.find(l => !S.done[l.id]);
  app.innerHTML = `<h2>Parent corner</h2>
    <div class="pstats"><div><b>${lessonsDone}/${totalLessons}</b><span>lessons done</span></div><div><b>${wordsLearned}</b><span>words &amp; phrases met</span></div><div><b>${Object.keys(S.exams).length}/${C.worlds.length}</b><span>world tests passed</span></div><div><b>🔥 ${S.streak}</b><span>day streak</span></div></div>
    <div class="qcard" style="text-align:left"><b>Minutes practised this week</b>
      <div class="wk">${days.map((d, i) => `<div><i style="height:${Math.max(4, 90 * mins[i] / mx)}px"></i><small>${mins[i]}</small><small>${d.l}</small></div>`).join("")}</div></div>
    <div class="qcard" style="text-align:left"><b>World by world</b>
      <table class="ptab">${C.worlds.map(w => { const p = worldProgress(w), st = (S.stat || {})[w.id], tot = st ? st.ok + st.no : 0, acc = tot ? Math.round(100 * st.ok / tot) : null;
        return `<tr><td class="te">${w.te}</td><td>${p.d}/${p.n}</td><td>${acc === null ? "–" : acc + "%"}</td><td>${S.exams[w.id] ? S.exams[w.id] + "% ★" : "–"}</td></tr>`; }).join("")}
      <tr class="h"><td>World</td><td>Lessons</td><td>Accuracy</td><td>Test</td></tr></table></div>
    ${(() => { const miss = {}; Object.values(S.stat || {}).forEach(r => Object.entries(r.miss || {}).forEach(([k, n]) => miss[k] = (miss[k] || 0) + n));
      const top = Object.entries(miss).sort((x, y) => y[1] - x[1]).slice(0, 8);
      return top.length ? `<div class="qcard" style="text-align:left"><b>Worth practising again</b><div class="miss te">${top.map(([k, n]) => `<span>${esc(k)} <small>×${n}</small></span>`).join("")}</div></div>` : ""; })()}
    <aside class="tip"><b>Next step for your child</b>${esc(next.en)} → ${nl ? esc(nl.title) : "take the world test"}. <br>A short daily session beats a long weekly one: aim for <b>10–15 minutes every day</b>.</aside>
    <aside class="tip"><b>How you can help</b>1. Sit beside your child for the first minutes. 2. Say each word aloud together. 3. Use one new word at home today. 4. Praise effort, not just right answers.</aside>
    <p class="foot">All of this stays on this device. We never see it.</p>`;
}

function plans() {
  const own = S.plan === "full" && S.lic;
  const legal = `<p class="foot legal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p>`;
  if (own) {
    app.innerHTML = `${guide("You are a Mana Bhasha member! 🎉 Every world is open.", "cheer")}
      <div class="plan best"><div class="price">✅ Member</div><ul><li>Plan: ${S.lic.plan === "year" ? "Family yearly" : "Family monthly"}</li><li>Active until ${new Date(S.lic.exp * 1000).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</li><li>Keep your Razorpay receipt email — it helps you restore on a new phone.</li></ul></div>
      <div class="row"><button class="btn go big" id="home2">Continue learning</button></div>${legal}`;
    $("#home2").onclick = () => go(""); return;
  }
  const m = money[curr];
  app.innerHTML = `${guide("Unlock every world — from your first letter to professional Telugu — with every test and Sarada Teacher by your side! 🌟", "cheer")}
    <div class="plans">
      <div class="plan best"><span class="ribbon">BEST VALUE</span><div class="price">${m.year} <small>/ year · family</small></div>
        <ul><li>Every world and test, with Sarada Teacher guiding you</li><li>Every child and grown-up in your home</li><li>Teacher voice, songs, games, works offline</li><li>New lessons added all year</li><li>7-day full refund, no questions</li></ul>
        <div class="row"><button class="btn go big" data-buy="year" ${PAY.enabled ? "" : "disabled"}>Choose yearly</button></div></div>
      <div class="plan"><div class="price">${m.month} <small>/ month</small></div><ul><li>Everything, month to month</li><li>Cancel any time</li></ul>
        <div class="row"><button class="btn" data-buy="month" ${PAY.enabled ? "" : "disabled"}>Choose monthly</button></div></div>
    </div>
    ${new URLSearchParams(location.search).has("paytest") && PAY.enabled ? `<div class="row"><button class="btn" data-buy="test" data-inr>🧪 Owner test: pay ₹1 (10-minute unlock)</button></div>` : ""}
    <p class="foot" id="paymsg" style="font-size:14px;opacity:1;color:#c0392b"></p>
    ${PAY.enabled ? "" : `<p class="foot">Payments open very soon 🙏</p>`}
    <p class="foot"><button class="btn" id="cur" style="padding:8px 14px;font-size:13px">${curr === "USD" ? "🇮🇳 Paying from India? Pay in ₹" : "💲 Pay in US dollars"}</button></p>
    <details class="plan" style="margin-top:12px"><summary style="font-weight:700;cursor:pointer">Already paid? Restore on this phone</summary>
      <p class="muted" style="font-size:14px">Enter the email you paid with and the payment id (starts with <b>pay_</b>) from your Razorpay receipt email.</p>
      <input class="name" id="remail" type="email" placeholder="Email used for payment" autocomplete="email"><input class="name" id="rpid" placeholder="pay_XXXXXXXXXXXXXX">
      <div class="row"><button class="btn" id="restore">Restore purchase</button></div><p class="foot" id="restmsg" style="font-size:14px;opacity:1"></p></details>
    ${legal}
    <p class="foot">First world is free forever, plus the first lesson of every world. Compare: weekly community classes often cost $300+ per year, and need a weekly drive.</p>`;
  app.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => { if (b.hasAttribute("data-inr")) curr = "INR"; buy(b.dataset.buy); });
  $("#cur").onclick = () => { curr = curr === "USD" ? "INR" : "USD"; plans(); };
  $("#restore").onclick = restorePurchase;
}

function thanks() {
  app.innerHTML = `<div class="result"><div class="big-ch">${ART.chitti("cheer")}</div>
    <img class="prize" src="art/ui/trophy.webp" alt=""><h2>ధన్యవాదాలు! Thank you! 🎉</h2>
    <div class="bubble" style="display:inline-block;margin:6px 0">Every world is now open for your whole family. Happy learning!</div>
    ${S.lic && S.lic.pid ? `<p class="foot">Payment id: <b>${esc(S.lic.pid)}</b><br>Keep Razorpay's receipt email — you can restore on another phone from the Plans page.</p>` : ""}
    <div class="row"><button class="btn go big" id="go1">Start learning</button></div></div>`;
  $("#go1").onclick = () => go("");
}

function cert() {
  if (!PREVIEW) {   // locked: certificates come only from Sarada Teacher's final check (not built yet)
    app.innerHTML = `${guide("Your certificate comes at the very end of the journey, when Sarada Teacher herself checks your Telugu. Keep learning, there is always more! 🌟", "happy")}
      <div class="row"><button class="btn go big" id="cgo">Keep learning ▶</button></div>`;
    $("#cgo").onclick = () => go("");
    return;
  }
  const all = true;
  if (!all) {
    const n = Object.keys(S.exams).length;
    app.innerHTML = `${guide(`Pass all ${C.worlds.length} world tests to get your certificate! You have passed <b>${n}</b>. 🏅`, "think")}
      <div class="lessons">${C.worlds.map(w => `<div class="lesson"><span class="n" style="background:${S.exams[w.id] ? "#2bb673" : "#bbb"}">${S.exams[w.id] ? "🏅" : "·"}</span><span class="lt te">${w.te}</span></div>`).join("")}</div>`;
    return;
  }
  app.innerHTML = `${guide("Congratulations! 🎉 Type the learner's name — it stays only on this device.", "cheer")}
    <input class="name" id="nm" maxlength="40" placeholder="Name" value="${esc(S.name)}">
    <canvas class="cert" id="cv" width="1400" height="1000"></canvas>
    <div class="row"><button class="btn go" id="dl">⬇️ Save / print</button></div>
    <p class="foot">This is a Mana Bhasha course certificate. It is not a school or university credit.</p>`;
  const cv = $("#cv"), g = cv.getContext("2d");
  function paint() {
    const name = $("#nm").value.trim() || "Your name";
    const bgG = g.createLinearGradient(0, 0, 0, 1000); bgG.addColorStop(0, "#fffdf2"); bgG.addColorStop(1, "#ffefc2");
    g.fillStyle = bgG; g.fillRect(0, 0, 1400, 1000);
    const rim = g.createLinearGradient(0, 0, 1400, 0); rim.addColorStop(0, "#4b1f8f"); rim.addColorStop(.5, "#8d5bea"); rim.addColorStop(1, "#4b1f8f");
    g.strokeStyle = rim; g.lineWidth = 22; g.strokeRect(30, 30, 1340, 940);
    g.strokeStyle = "#ffb800"; g.lineWidth = 6; g.strokeRect(66, 66, 1268, 868);
    g.fillStyle = "#ffb800"; [[66, 66], [1334, 66], [66, 934], [1334, 934]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); });
    g.textAlign = "center"; g.fillStyle = "#4b1f8f";
    g.font = "700 72px 'Noto Sans Telugu'"; g.fillText("మన భాష", 700, 180);
    g.font = "700 44px 'Noto Sans Telugu'"; g.fillText("Certificate of Completion · తెలుగు", 700, 260);
    g.font = "400 34px 'Noto Sans Telugu'"; g.fillText("This certifies that", 700, 360);
    g.font = "700 80px 'Noto Sans Telugu'"; g.fillStyle = "#6a35c4"; g.fillText(name, 700, 470);
    g.fillStyle = "#2b2140"; g.font = "400 34px 'Noto Sans Telugu'";
    g.fillText(`completed all ${C.worlds.length} worlds of the Mana Bhasha Telugu course:`, 700, 560);
    g.font = "400 28px 'Noto Sans Telugu'";
    const names = C.worlds.map(w => w.en);
    g.font = "400 26px 'Noto Sans Telugu'";
    for (let k = 0; k < names.length; k += 4) g.fillText(names.slice(k, k + 4).join(" · "), 700, 610 + (k / 4) * 42);
    g.font = "700 30px 'Noto Sans Telugu'"; g.fillText(new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }), 700, 770);
    g.font = "400 24px 'Noto Sans Telugu'"; g.fillStyle = "#8a7f99"; g.fillText("బాగా నేర్చుకున్నావు! Well done!", 700, 860);
  }
  $("#nm").oninput = () => { S.name = $("#nm").value.trim(); save(); paint(); };
  $("#dl").onclick = () => { const a = document.createElement("a"); a.download = "mana-bhasha-certificate.png"; a.href = cv.toDataURL("image/png"); a.click(); };
  document.fonts.ready.then(paint); FX.win(); FX.rain(40);
}

function about() {
  app.innerHTML = `<h2>About Mana Bhasha</h2>
    <p class="foot" style="font-size:14px">Mana Bhasha helps children and grown-ups living abroad learn their mother tongue at home. Telugu first — more Indian languages coming.</p>
    ${installBanner()}
    <div class="row"><button class="btn" data-who>🔁 ${adult() ? "Switch to child mode" : "Switch to grown-up mode"}</button></div>
    <p class="foot">Privacy: no account, no tracking, no child data. Progress is saved only in this browser.</p>
    <p class="foot">Credits: Teacher voice generated with Google Gemini text-to-speech (until it is ready, your phone's voice is used). Font: Noto Sans Telugu (SIL Open Font License). Characters and artwork: created for Mana Bhasha with AI image tools; sounds made in-app.</p>`;
  wireInstall();
  $("[data-who]").onclick = () => { S.who = adult() ? "kid" : "adult"; save(); FX.good(); go(""); };
}

paintChips();
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
})();
