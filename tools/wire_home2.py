"""The island welcome screen becomes THE home screen (Back from a world returns to it), with robust badge alignment and the old home's links."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

# old map home is kept under a new name (unused); home() now shows the island screen
rep('function home() {', 'function homeMap() {')
rep('({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome }[v] || home)(a, b);',
    '({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome }[v] || welcome)(a, b);')
rep('if (!v && !sessionStorage.getItem("mb_welcomed")) { sessionStorage.setItem("mb_welcomed", "1"); return welcome(); }\n  ', '')
rep('document.body.classList.toggle("welcoming", v === "welcome");', 'document.body.classList.toggle("welcoming", !v || v === "welcome");')
rep('function welcome() {\n  document.body.classList.add("inlesson", "welcoming");', 'function home() { return welcome(); }\nfunction welcome() {')

# badge/art placement: percentages inside a fitted box (alignment cannot drift)
i = a.index('  app.innerHTML = `<div class="wscene" id="wsc">'); j = a.index('  const my = tok, ring = $("#ring")', i)
body = r'''  const badges2 = C.worlds.map((w, k) => { const p = worldProgress(w), lock = !unlocked(w) && !p.d, full = p.pct >= 100;
    return `<button class="ibadge ${full ? "full" : p.d ? "part" : "new"} ${lock ? "lock" : ""}" data-w="${w.id}" style="left:${(AN[k][0] / 10.24).toFixed(2)}%;top:${(AN[k][1] / 15.36).toFixed(2)}%;--p:${p.pct};--c:${w.color}" aria-label="${esc(w.en)}"><span>${full ? "✓" : k + 1}</span></button>`; }).join("");
  app.innerHTML = `<div class="wscene" id="wsc"><div class="wfit" id="wfit"><img class="wbgi" src="art/bg/bg_welcome.webp" alt="" decoding="async">${badges2}</div>
    <div class="wcenter"><div class="wpanel"><div class="wh te">${hello}</div>
      <div class="ring" id="ring" style="--p:0"><span id="rp">0%</span></div>
      <div class="wl1">${done} / ${all} lessons · ${tests} / ${C.worlds.length} tests</div>
      <div class="wcap" id="wcap">${esc(caps[0])}</div>
      <div class="wl3">Next: <b class="te">${nextW.te}</b></div></div>
      ${teachTag(outfitFor(new Date().getDate() % 7), "wt", "wteach")}</div>
    <div class="wstart"><span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="wgo">${done ? "Continue ▶" : "Start ▶"}</button></span>
      <div class="wlinks"><button data-plans>⭐ Unlock</button><button data-road>🗺️ Path</button><button data-parent>Parents</button><button data-about>About</button><button data-cert>🎓</button></div>
      ${installBanner()}
      <p class="wlegal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p></div></div>`;
  // fit the 2:3 artwork to the scene (cover-like, top aligned, 84% height rule); badges are percentages inside this box so they cannot drift
  const fit = () => { const sc = $("#wsc"); if (!sc) return; const W = sc.clientWidth, H = sc.clientHeight, s = Math.max(W / 1024, .84 * H / 1536);
    const f = $("#wfit"); f.style.width = 1024 * s + "px"; f.style.height = 1536 * s + "px"; f.style.left = (W - 1024 * s) / 2 + "px"; f.style.top = "0px"; };
  fit(); addEventListener("resize", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe($("#wsc"));
  wireInstall();
  document.querySelectorAll(".wlinks [data-plans]").forEach(b => b.onclick = () => go("plans"));
  $(".wlinks [data-road]").onclick = () => go("roadmap"); $(".wlinks [data-parent]").onclick = () => go("parent");
  $(".wlinks [data-about]").onclick = () => go("about"); $(".wlinks [data-cert]").onclick = () => go("cert");
'''
a = a[:i] + body + a[j:]
rep('setTimeout(() => { if (my === tok) speak(PHRASES.welcome); }, 600);',
    'if (!sessionStorage.getItem("mb_spoke")) { sessionStorage.setItem("mb_spoke", "1"); setTimeout(() => { if (my === tok) speak(PHRASES.welcome); }, 600); }')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== home = island screen; art + badges live in one fitted box ===== */
.wfit{position:absolute}
.wfit .wbgi{position:static;width:100%;height:100%;display:block}
.wfit .ibadge{position:absolute;z-index:3}
.wscene{z-index:1}
.wstart{flex-direction:column;align-items:center;gap:6px;bottom:calc(10px + env(safe-area-inset-bottom))!important}
.wlinks{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:0 8px}
.wlinks button{padding:5px 12px;border-radius:16px;font-weight:700;font-size:12px;color:#fff;background:#2a0f5ccc;border:1.5px solid #ffffff66;backdrop-filter:blur(6px)}
.wlegal{margin:0;font-size:10.5px;color:#fff;opacity:.9;text-shadow:0 1px 2px #000a}.wlegal a{color:#ffe27a}
.wstart .install{margin:0 12px;padding:6px 10px;font-size:11px;max-width:340px}.wstart .install span:first-child{font-size:22px!important}
body.welcoming #app{padding:0}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v115', 'mb-v116')
open('sw.js', 'w').write(w)
print('ok')
