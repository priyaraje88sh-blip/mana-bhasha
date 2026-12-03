"""Home v4: ChatGPT-designed home. 11 letter plaques in two even columns around the jewelled Teacher Amma, sky background, fully
computed from the real screen size (phone, tablet, desktop, TV). Replaces welcome()."""
import re
a = open('js/app.js', encoding='utf-8').read()
i = a.index('function welcome() {')
j = a.index('\n}\n', i) + 3
new = r'''function welcome() {
  document.body.classList.add("inlesson", "welcoming");
  const all = C.worlds.reduce((s, w) => s + w.lessons.length, 0), done = Object.keys(S.done).length;
  const pct = all ? Math.min(99, Math.round(100 * done / all)) : 0, tests = Object.keys(S.exams).length;
  const nextW = C.worlds.find(w => !S.exams[w.id] && unlocked(w)) || C.worlds[0];
  const nextL = nextW.lessons.find(l => !S.done[l.id]) || nextW.lessons[0];
  // what each plaque shows: a few real letters / words of that world (so the child sees what is inside)
  const FACE = { achulu: ["అ ఆ ఇ", "అచ్చులు"], hallulu: ["క ఖ గ", "హల్లులు"], gunintalu: ["కా కి కీ", "గుణింతాలు"], vattulu: ["క్క త్త", "ఒత్తులు"], padalu: ["అమ్మ ఆవు", "పదాలు"], matalu: ["నమస్తే", "మాటలు"],
    vakyalu: ["నేను వెళ్తా", "వాక్యాలు"], jeevitam: ["ఎంత?", "నిజ జీవితం"], chaduvu: ["✍ ఆ", "చదువు-రాత"], patalu: ["చంద్ర మామా", "పాటలు"], vruttiparam: ["శుభో దయం", "ధారాళంగా"] };
  const plaques = C.worlds.map((w, k) => { const p = worldProgress(w), mastered = !!S.exams[w.id], lock = !unlocked(w) && !p.d, f = FACE[w.id] || [w.te, w.en];
    return `<button class="hp ${mastered ? "gold" : lock ? "lock" : ""}" data-w="${w.id}" data-k="${k}" aria-label="${esc(w.en)}">
      <i class="bg"></i><b class="ft te">${f[0]}</b><span class="med">${k + 1}</span>${mastered ? '<span class="stb"></span>' : ""}
      <span class="lab te">${f[1]}</span><span class="trk"><u style="width:${p.pct}%"></u></span></button>`; }).join("");
  app.innerHTML = `<div class="hscene" id="hs"><div class="hcol" id="hc">
      <div class="hgrid" id="hg">${plaques}</div>
      <div class="hamma" id="ha"><img class="hteach" id="wt" data-talk data-nolip src="art/home/teacher.webp" alt=""></div>
      <div class="hbot" id="hb"><div class="wsum"><b id="rp">0%</b> · ${done} / ${all} lessons · ${tests} / ${C.worlds.length} tests</div>
        <span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="wgo">${done ? "Continue ▶" : "Start ▶"}</button></span>
        <div class="wlinks"><button data-plans>⭐ Unlock</button><button data-road>🗺️ Path</button><button data-parent>Parents</button><button data-about>About</button></div>
        <p class="wlegal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p></div>
    </div></div>`;
  // ---- layout from the REAL screen size: one column of width LW (phone-shaped even on tablets/desktops/TVs) ----
  const fit = () => { const sc = $("#hs"); if (!sc) return; const W = sc.clientWidth, H = sc.clientHeight;
    const LW = Math.min(W, H * 0.58), hc = $("#hc"); hc.style.width = LW + "px"; hc.style.left = (W - LW) / 2 + "px";
    const top = Math.max(86, H * 0.095), bot = Math.max(112, Math.min(170, H * 0.17));
    const avail = H - top - bot;
    let pitch = Math.min(avail / 6, (LW * 0.335) * 0.8 + 10), ph = pitch - 10, pw = Math.min(LW * 0.335, ph / 0.8);
    ph = pw * 0.8; pitch = ph + 10; const y0 = top + (avail - 6 * pitch) / 2;
    const gx = LW * 0.025;
    document.querySelectorAll(".hp").forEach(p => { const k = +p.dataset.k, row = k === 10 ? 5 : k >> 1, left = k % 2 === 0, cx = k === 10 ? LW / 2 - pw / 2 : left ? gx : LW - gx - pw;
      p.style.cssText = `left:${cx}px;top:${y0 + row * pitch}px;width:${pw}px;height:${ph}px;--pw:${pw}px`; });
    const cw = LW - 2 * (gx + pw) - 6, ah = Math.min(cw / 0.305, 5 * pitch - 6), ha = $("#ha");
    ha.style.cssText = `left:${LW / 2}px;top:${y0 + 5 * pitch - ah - 4}px;height:${ah}px;width:${ah * 0.305}px`;
    const hb = $("#hb"); hb.style.cssText = `top:${y0 + 6 * pitch + 2}px;bottom:auto`; };
  fit(); addEventListener("resize", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe($("#hs"));
  document.querySelectorAll(".hp").forEach(b => b.onclick = () => { FX.whoosh(); stopSpeech(); go("world/" + b.dataset.w); });
  const my = tok, rp = $("#rp"); let t0 = null;
  const step = ts => { if (my !== tok) return; t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 1400), e = 1 - Math.pow(1 - k, 3); rp.textContent = Math.round(pct * e) + "%"; if (k < 1) requestAnimationFrame(step); };
  setTimeout(() => requestAnimationFrame(step), 350);
  if (!sessionStorage.getItem("mb_spoke")) { sessionStorage.setItem("mb_spoke", "1"); setTimeout(() => { if (my === tok) speak(PHRASES.welcome); }, 600); }
  whenSpoken(tok, frogReady, 2200); setTimeout(() => FX.chime(), 500);
  $(".wlinks [data-plans]").onclick = () => go("plans"); $(".wlinks [data-road]").onclick = () => go("roadmap");
  $(".wlinks [data-parent]").onclick = () => go("parent"); $(".wlinks [data-about]").onclick = () => go("about");
  $("#wgo").onclick = () => { FX.pop(); stopSpeech(); go(done ? `lesson/${nextW.id}/${nextL.id}` : ""); if (!done) route(); };
}
'''
a = a[:i] + new + a[j:]

# world page: island picture next to the title
old = '''app.innerHTML = `<div class="whead"><span class="orb te">${w.icon}</span><div><h2 class="te" style="margin:0">${w.te}</h2><div class="muted">${w.en}</div></div></div>'''
assert old in a
a = a.replace(old, '''app.innerHTML = `<div class="whead"><img class="isl2" src="art/islands2/${w.id}.webp" alt="" decoding="async"><div><h2 class="te" style="margin:0">${w.te}</h2><div class="muted">${w.en}</div></div></div>''', 1)
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== home v4 ===== */
body.welcoming::before{opacity:0!important}
.hscene{position:fixed;inset:0;z-index:1;overflow:hidden;background:#d9b8ee url(../art/bg/bg_home2.webp) center top/cover no-repeat}
.hcol{position:absolute;top:0;bottom:0}
.hp{position:absolute;padding:0;border:0;background:none;color:#ffd84a;-webkit-tap-highlight-color:transparent;animation:pop .5s both;transition:transform .08s}
.hp:active{transform:translateY(3px) scale(.97)}
.hp .bg{position:absolute;inset:0;background:url(../art/home/plq.webp) center/100% 100% no-repeat;filter:drop-shadow(0 6px 8px #1b0a4a77)}
.hp.gold .bg{background-image:url(../art/home/plq_gold.webp)}.hp.lock .bg{background-image:url(../art/home/plq_lock.webp)}
.hp .ft{position:absolute;left:8%;right:8%;top:11%;height:46%;display:grid;place-items:center;text-align:center;white-space:nowrap;font-weight:800;line-height:1;
  font-size:calc(var(--pw) * .21);color:#ffd84a;text-shadow:0 2px 0 #5a2a00,0 0 calc(var(--pw) * .05) #ffb80099}
.hp .ft:has(+ .med){}
.hp .med{position:absolute;left:-4%;top:-6%;width:27%;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;font-weight:800;font-size:calc(var(--pw) * .14);color:#4b1f8f;background:url(../art/home/medal.webp) center/100% 100% no-repeat}
.hp .stb{position:absolute;right:-5%;top:-7%;width:27%;aspect-ratio:1;background:url(../art/home/star.webp) center/100% 100% no-repeat}
.hp .lab{position:absolute;left:12%;right:12%;top:57%;height:19%;display:grid;place-items:center;font-weight:800;font-size:calc(var(--pw) * .115);color:#4b1f8f;background:url(../art/home/label.webp) center/100% 100% no-repeat;white-space:nowrap}
.hp .trk{position:absolute;left:14%;right:14%;top:79%;height:9%;background:url(../art/home/track.webp) center/100% 100% no-repeat;overflow:hidden;border-radius:999px}
.hp .trk u{position:absolute;left:3%;top:18%;bottom:18%;border-radius:999px;background:linear-gradient(#9cf58a,#2bb673);max-width:94%}
.hp.lock .ft{color:#e5dff2;text-shadow:0 2px 0 #3a2a55;opacity:.85}
.hamma{position:absolute;transform:translateX(-50%);pointer-events:none;z-index:2;display:flex;align-items:flex-end;justify-content:center}
.hteach{height:100%;width:auto;display:block;filter:drop-shadow(0 8px 10px #4b1f8f55);transform-origin:50% 100%;animation:teachswayX 4s ease-in-out infinite;--fx:1}
.hteach.talk{animation:teachtalkX .5s ease-in-out infinite alternate}
.hbot{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:5px;z-index:3}
.hbot .nxt{margin-top:22px}
.hbot .wlegal{margin:2px 0 0}
@media (max-height:700px){.wlegal{display:none}}
@media (prefers-reduced-motion:reduce){.hp{animation:none}.hteach{animation:none}}
/* world page: island picture beside the title */
.whead{flex-direction:row!important;gap:10px;justify-content:center}
.whead .isl2{width:clamp(84px,24vw,120px);height:auto;filter:drop-shadow(0 6px 6px #1b0a4a66)}
.whead>div{display:flex;flex-direction:column;align-items:flex-start}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v131', 'mb-v132')
open('sw.js', 'w').write(w)
print('ok')
