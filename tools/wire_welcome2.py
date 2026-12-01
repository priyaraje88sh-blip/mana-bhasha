"""Welcome v2: all 11 world islands around Teacher Amma; each island has a tappable progress badge. One-off helper."""
a = open('js/app.js', encoding='utf-8').read()
i = a.index('function welcome() {')
j = a.index('\n}\n', i) + 3
new = r'''function welcome() {
  document.body.classList.add("inlesson", "welcoming");
  const all = C.worlds.reduce((s, w) => s + w.lessons.length, 0), done = Object.keys(S.done).length;
  const pct = all ? Math.round(100 * done / all) : 0, tests = Object.keys(S.exams).length;
  const nextW = C.worlds.find(w => !S.exams[w.id] && unlocked(w)) || C.worlds[0];
  const nextL = nextW.lessons.find(l => !S.done[l.id]) || nextW.lessons[0];
  const left = all - done;
  const hello = done ? (adult() ? "Welcome back" : "నమస్కారం! Welcome back") : (adult() ? "Welcome" : "నమస్కారం! Welcome");
  const caps = [
    "I came to teach you Telugu, step by step.",
    adult() ? "Grown-ups can learn too, from the first letter onward." : "Children and grown-ups can all learn here.",
    "From your very first letter to a Master's level of Telugu.",
    done ? `${done} of ${all} lessons done, ${left} to go!` : `${all} lessons in ${C.worlds.length} worlds are waiting!`
  ];
  // island badge anchors (x, y in the 1024x1536 artwork), in the same order as the worlds
  const AN = [[195, 395], [405, 340], [645, 335], [865, 390], [140, 620], [875, 625], [140, 875], [880, 880], [160, 1115], [850, 1360], [200, 1365]];
  const badges = C.worlds.map((w, k) => { const p = worldProgress(w), lock = !unlocked(w) && !p.d, full = p.pct >= 100;
    return `<button class="ibadge ${full ? "full" : p.d ? "part" : "new"} ${lock ? "lock" : ""}" data-w="${w.id}" data-ax="${AN[k][0]}" data-ay="${AN[k][1]}" style="--p:${p.pct};--c:${w.color}" aria-label="${esc(w.en)}"><span>${full ? "✓" : k + 1}</span></button>`; }).join("");
  app.innerHTML = `<div class="wscene" id="wsc"><img class="wbgi" id="wbgi" src="art/bg/bg_welcome.webp" alt="" decoding="async">${badges}
    <div class="wcenter"><div class="wpanel"><div class="wh te">${hello}</div>
      <div class="ring" id="ring" style="--p:0"><span id="rp">0%</span></div>
      <div class="wl1">${done} / ${all} lessons · ${tests} / ${C.worlds.length} tests</div>
      <div class="wcap" id="wcap">${esc(caps[0])}</div>
      <div class="wl3">Next: <b class="te">${nextW.te}</b></div></div>
      ${teachTag(outfitFor(new Date().getDate() % 7), "wt", "wteach")}</div>
    <div class="wstart"><span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="wgo">${done ? "Continue ▶" : "Start ▶"}</button></span></div></div>`;
  // place badges on the artwork (image is "cover"-fitted, centred horizontally, anchored to the top)
  const place = () => { const W = innerWidth, H = innerHeight, s = Math.max(W / 1024, H / 1536), ox = (W - 1024 * s) / 2, oy = 0;
    const im = $("#wbgi"); if (im) { im.style.width = 1024 * s + "px"; im.style.height = 1536 * s + "px"; im.style.left = ox + "px"; im.style.top = oy + "px"; }
    document.querySelectorAll(".ibadge").forEach(b => { b.style.left = ox + b.dataset.ax * s + "px"; b.style.top = oy + b.dataset.ay * s + "px"; }); };
  place(); addEventListener("resize", place);
  const my = tok, ring = $("#ring"), rp = $("#rp"); let t0 = null;
  const step = ts => { if (my !== tok) return; t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 1400), e = 1 - Math.pow(1 - k, 3); const v = Math.round(pct * e);
    ring.style.setProperty("--p", v); rp.textContent = v + "%"; if (k < 1) requestAnimationFrame(step); };
  setTimeout(() => requestAnimationFrame(step), 350);
  let ci = 0; const capT = setInterval(() => { if (my !== tok || !$("#wcap")) { clearInterval(capT); return; } ci = (ci + 1) % caps.length; const c = $("#wcap"); c.classList.remove("in"); void c.offsetWidth; c.textContent = caps[ci]; c.classList.add("in"); }, 3600);
  setTimeout(() => { if (my === tok) speak(PHRASES.welcome); }, 600);
  document.querySelectorAll(".ibadge").forEach(b => b.onclick = () => { FX.pop(); stopSpeech(); go("world/" + b.dataset.w); });
  $("#wgo").onclick = () => { FX.pop(); stopSpeech(); go(done ? `lesson/${nextW.id}/${nextL.id}` : ""); if (!done) route(); };
}
'''
a = a[:i] + new + a[j:]
# leaving the welcome screen: drop the class + resize handler effect is harmless
old = 'document.body.classList.toggle("inlesson", v === "lesson" || v === "exam");'
assert old in a
a = a.replace(old, old + '\n  document.body.classList.toggle("welcoming", v === "welcome");', 1)
a = a.replace('if (!v && !sessionStorage.getItem("mb_welcomed")) { sessionStorage.setItem("mb_welcomed", "1"); return welcome(); }',
              'if (!v && !sessionStorage.getItem("mb_welcomed")) { sessionStorage.setItem("mb_welcomed", "1"); return welcome(); }', 1)
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== welcome v2: islands around Amma ===== */
body.welcoming::before{opacity:0!important}
body.welcoming main{padding:0!important;max-width:none}
.wscene{position:fixed;inset:0;z-index:2;overflow:hidden;background:#f6c9a8}
.wbgi{position:absolute;max-width:none;display:block}
.ibadge{position:absolute;transform:translate(-50%,-50%);width:36px;height:36px;border-radius:50%;padding:0;display:grid;place-items:center;font-weight:800;font-size:15px;color:#4b1f8f;
  background:conic-gradient(#ffb800 calc(var(--p) * 1%),#ffffffa0 0);border:2px solid #fff;box-shadow:0 3px 8px #1b0a4a77;animation:pop .5s both}
.ibadge span{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#fffdf6,#fff1c9)}
.ibadge.full{background:radial-gradient(circle at 35% 30%,#7bea8f,#1f9d55)}.ibadge.full span{background:none;color:#fff}
.ibadge.lock{filter:grayscale(.8);opacity:.75}
.ibadge:active{transform:translate(-50%,-48%) scale(.94)}
.wcenter{position:absolute;left:0;right:0;top:20%;display:flex;flex-direction:column;align-items:center;pointer-events:none}
.wcenter .wpanel{pointer-events:auto;width:min(54%,236px);margin:0;padding:10px 8px 8px}
.wcenter .wh{font-size:17px}
.wcenter .ring{width:88px;height:88px;margin:4px auto 0}.wcenter .ring span{width:66px;height:66px;font-size:22px}
.wcenter .wl1{font-size:12px;font-weight:800}
.wcap{min-height:34px;font-size:12px;line-height:1.3;margin-top:4px;font-weight:600}
.wcap.in{animation:capin .5s both}@keyframes capin{from{opacity:0;transform:translateY(6px)}}
.wcenter .wl3{font-size:12px;margin-top:2px}
.wcenter .teach.wteach{position:relative;right:auto;left:auto;bottom:auto;margin:6px auto 0;height:clamp(150px,34vh,250px);pointer-events:none;--fx:1}
.wstart{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;justify-content:center}
@media (prefers-reduced-motion:reduce){.ibadge{animation:none}}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v112', 'mb-v113').replace('"art/bg/bg_home.webp",', '"art/bg/bg_home.webp", "art/bg/bg_welcome.webp",')
open('sw.js', 'w').write(w)
print('ok')
