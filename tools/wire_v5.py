"""Phone voice for everyone + voice-enable help; spoken explanations; tracing check with voice feedback; owner flag; j_namaste on home."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new, cnt=1):
    global a
    assert old in a, old[:90]
    a = a.replace(old, new) if cnt == 0 else a.replace(old, new, cnt)

# ---------- 1) one voice for everyone: the phone's Telugu voice (clips kept on disk, not used) ----------
rep('const f = AMAP[text];', 'const f = USE_CLIPS ? AMAP[text] : null;')
rep('let AMAP = {}, WMAP = {}, player = null, TEV = null;', 'const USE_CLIPS = false;   // owner decision 3 Dec: ONE voice for everyone = the phone\'s own Telugu voice (instant, offline, free)\nlet AMAP = {}, WMAP = {}, player = null, TEV = null;')
rep('const f = () => { TEV = speechSynthesis.getVoices().find(v => /^te/i.test(v.lang)) || null; };', 'const f = () => { const vs = speechSynthesis.getVoices(); TEV = vs.find(v => /^te[-_]?IN/i.test(v.lang)) || vs.find(v => /^te/i.test(v.lang)) || null; };')
rep('u.rate = .8;', 'u.rate = .82; u.pitch = 1.05;')
# owner flag from the URL
rep('const PREVIEW = ', 'try { const op = new URLSearchParams(location.search).get("owner"); if (op === "1") localStorage.setItem("mb_owner", "1"); if (op === "0") localStorage.removeItem("mb_owner"); } catch (e) {}\nconst PREVIEW = ')
# home: j_namaste (owner's own generated picture)
rep('src="art/home/teacher.webp" alt=""></div>', 'src="art/teacher/j_namaste.webp" alt=""></div>')
rep('const cw = LW - 2 * (gx + pw) - 6, ah = Math.min(cw / 0.305, 5 * pitch - 6), ha = $("#ha");', 'const cw = LW - 2 * (gx + pw) - 6, ah = Math.min(cw / 0.30, 5 * pitch - 6), ha = $("#ha");')
rep('width:${ah * 0.305}px`;', 'width:${ah * 0.30}px`;')

# home: voice link + automatic prompt when no Telugu voice exists
rep('<button data-parent>Parents</button><button data-about>About</button></div>', '<button data-voice>🔊 Voice</button><button data-parent>Parents</button><button data-about>About</button></div>')
rep('$(".wlinks [data-parent]").onclick = () => go("parent");', '$(".wlinks [data-voice]").onclick = () => go("voice"); $(".wlinks [data-parent]").onclick = () => go("parent");')
rep('  whenSpoken(tok, frogReady, 2200); setTimeout(() => FX.chime(), 500);', '''  whenSpoken(tok, frogReady, 2200); setTimeout(() => FX.chime(), 500);
  setTimeout(() => { if (my === tok && "speechSynthesis" in window && !TEV && !sessionStorage.getItem("mb_voice_nag") && $("#hb")) { sessionStorage.setItem("mb_voice_nag", "1");
    const d = document.createElement("div"); d.className = "vnag"; d.innerHTML = `<span>🔊 Turn on the Telugu teacher voice on this phone</span><button class="btn go">Set up ▶</button>`; $("#hb").prepend(d); d.querySelector("button").onclick = () => go("voice"); } }, 1800);''')
rep('({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome }[v] || welcome)(a, b);', '({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome, voice }[v] || welcome)(a, b);')
voice = r'''
// ---------- voice help: one tap guide to enable the phone's Telugu voice ----------
function voice() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), has = !!TEV;
  const steps = ios ? ["Open <b>Settings</b> → <b>Accessibility</b> → <b>Spoken Content</b> → <b>Voices</b>", "Choose <b>Telugu</b> and download a voice", "Come back here and tap <b>Test voice</b>"]
    : ["Tap <b>Open voice settings</b> below (or Settings → System → Languages → <b>Text-to-speech</b>)", "Choose <b>Speech Services by Google</b> → <b>Install voice data</b> → <b>Telugu (India)</b>", "Come back here and tap <b>Test voice</b>"];
  app.innerHTML = `<h2>Teacher voice</h2>
    <div class="glass vbox"><div class="vstat ${has ? "ok" : "no"}">${has ? "✅ Telugu voice found on this phone" : "⚠️ No Telugu voice found yet"}</div>
      <button class="btn go big" id="vtest">🔊 Test voice</button>
      <ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>
      ${ios ? "" : `<a class="btn" id="vset" href="intent:#Intent;action=com.android.settings.TTS_SETTINGS;end">⚙️ Open voice settings</a><a class="btn" id="vplay" href="https://play.google.com/store/apps/details?id=com.google.android.tts" target="_blank" rel="noopener">Get “Speech Services by Google”</a>`}
      <p class="foot" style="margin:6px 0 0">Ask a parent to help. The voice is made by your phone, nothing is recorded or sent anywhere.</p></div>`;
  $("#vtest").onclick = () => { FX.pop(); const ok = speak("నమస్కారం! నేను మీ టీచరమ్మని. మనం కలిసి తెలుగు నేర్చుకుందాం!"); if (!ok) $(".vstat").textContent = "⚠️ Still no Telugu voice: please follow the steps below"; else setTimeout(() => { $(".vstat").className = "vstat ok"; $(".vstat").textContent = TEV ? "✅ Telugu voice found on this phone" : "🔊 If you heard Telugu, you are all set!"; }, 600); };
}
'''
rep('\n// ---------- views ----------', voice + '\n// ---------- views ----------')

# ---------- 2) spoken explanations ----------
rep('''  if (l.type === "words") return l.items.map(it => ({ b: it.t, say: it.t,
    h: `${wpic(it.k || it.t, it.pic, "font-size:84px")}<div class="mid te">${it.t}</div>${trLine(it.t)}<div class="en">${esc(it.en)}</div>${it.note ? `<div class="note te">${it.note}</div>` : ""}${audioBtn(it.t)}` }));''',
'''  if (l.type === "words") return l.items.map(it => { const ex = (typeof EXPLAIN !== "undefined" && EXPLAIN[it.t]) || (typeof explainConjunct === "function" ? explainConjunct(it.note) : "");
    return { b: it.t, say: it.t + (ex ? ". " + ex : ""), rep: it.t,
    h: `${wpic(it.k || it.t, it.pic, "font-size:84px")}<div class="mid te">${it.t}</div>${trLine(it.t)}<div class="en">${esc(it.en)}</div>${it.note ? `<div class="note te">${it.note}</div>` : ""}${EXPLAIN && EXPLAIN[it.t] ? `<div class="note te ex">${EXPLAIN[it.t]}</div>` : ""}${audioBtn(it.t)}` }; });''')
rep('idleRepeat(my, () => speak(pages[i].say), 7000, 10000)', 'idleRepeat(my, () => speak(pages[i].rep || pages[i].say), 7000, 10000)')

# ---------- 3) tracing check ----------
i = a.index('    $("#ok").onclick = () => {\n      if (inked < 15)')
j = a.index('    };\n  }\n  draw();', i)
newok = r'''    let tries = 0;
    $("#ok").onclick = () => {
      if (inked < 15) { $("#tmsg").textContent = "Trace it first! ✍️"; speak("ముందు అక్షరాన్ని దిద్దు!"); return; }
      const sc = traceScore(cv, tb.querySelector(".ghost")); tries++;
      if (sc.ok || tries >= 3) {
        if (sc.ok) { FX.good(); FX.cheer(); $("#tmsg").textContent = "Correct! 🌟"; speak("కరెక్ట్‌గా రాశావు! " + pick(PHRASES.praise)); }
        const adv = () => { earn(1); const r2 = $("#ok").getBoundingClientRect(); FX.burst(r2.left + r2.width / 2, r2.top, ["⭐", "✨"], 10);
          if (i < l.items.length - 1) { i++; draw(); } else { if (!S.done[l.id]) { S.done[l.id] = 1; earn(3); } FX.win(); go("world/" + w.id); } };
        if (sc.ok) setTimeout(adv, 1900); else { $("#tmsg").textContent = "Good try! Let's go on."; speak("పర్వాలేదు, ముందుకు వెళ్దాం.", null, adv); }
      } else { FX.bad(); $("#tmsg").textContent = "Not quite, try again ✍️"; g.clearRect(0, 0, cv.width, cv.height); inked = 0; speak("కాదు, మళ్ళీ రాసి చూడు. అక్షరం మీద జాగ్రత్తగా దిద్దు."); }
'''
a = a[:i] + newok + a[j:]
check = r'''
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
  if (!gn || !tn) return { cov: 0, prec: 0, ok: false };
  const tD = dil(tm, 3), gD = dil(gm, 5); let hit = 0, inside = 0;
  for (let k = 0; k < w * h; k++) { if (gm[k] && tD[k]) hit++; if (tm[k] && gD[k]) inside++; }
  const cov = hit / gn, prec = inside / tn; return { cov, prec, ok: cov >= 0.5 && prec >= 0.6 };
}
'''
rep('\nfunction trace(w, l) {', check + '\nfunction trace(w, l) {')
open('js/app.js', 'w', encoding='utf-8').write(a)

h = open('index.html', encoding='utf-8').read()
h = h.replace('<script src="js/content-te-more2.js"></script>', '<script src="js/content-te-more2.js"></script>\n<script src="js/explain-te.js"></script>', 1)
open('index.html', 'w', encoding='utf-8').write(h)

c = open('css/app.css', encoding='utf-8').read()
c += '''
.vnag{display:flex;align-items:center;gap:8px;padding:5px 8px 5px 12px;border-radius:16px;background:linear-gradient(135deg,#fff3b8f0,#ffd25ae0);color:#2b1a5c;font-size:12px;font-weight:800;border:2px solid #fff;box-shadow:0 4px 10px #1b0a4a66;max-width:92%}
.vnag .btn{padding:6px 12px;font-size:13px;border-radius:14px}
.vbox{padding:12px;display:flex;flex-direction:column;gap:10px}
.vbox ol{margin:0;padding-left:20px;font-size:14px;line-height:1.45}
.vstat{padding:6px 10px;border-radius:12px;font-weight:800;text-align:center}.vstat.ok{background:#d9f9e3;color:#0f6a37}.vstat.no{background:#ffe9c9;color:#8a4b00}
.vbox .btn{text-decoration:none;text-align:center}
.lstage .note.ex{font-size:10.5px!important;background:#4b1f8f14!important;margin-top:2px}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v137', 'mb-v138').replace('"js/fx.js",', '"js/fx.js", "js/explain-te.js",')
open('sw.js', 'w').write(w)

# admin: opening the Admin app unlocks the customer app on this phone (same origin)
ad = open('admin/index.html', encoding='utf-8').read()
if 'mb_owner' not in ad:
    ad = ad.replace('<main id="m"><p>Loading…</p></main>', '<main id="m"><p>Loading…</p></main>')
    ad = ad.replace('const $ = s => document.querySelector(s)', 'try { localStorage.setItem("mb_owner", "1"); } catch (e) {}   // owner phone: the customer app opens fully unlocked\nconst $ = s => document.querySelector(s)', 1)
    ad = ad.replace('<a class="btn" href="../">Open Mana Bhasha (customer app)</a>', '<a class="btn go" href="../?owner=1">Open the app — everything UNLOCKED (owner)</a>\n  <a class="btn" href="../?owner=0">Open the app as a customer sees it (locks ON)</a>', 1)
open('admin/index.html', 'w', encoding='utf-8').write(ad)
print('ok')
