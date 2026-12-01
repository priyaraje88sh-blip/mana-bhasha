"""Home v3: no overhead panel. Teacher Amma stands centred in the gap; world progress is shown ON each island (ring + x/y label);
overall progress sits above Start. Everything is placed in percentages inside the fitted art box, so all phones look the same."""
a = open('js/app.js', encoding='utf-8').read()
i = a.index('  const badges2 = C.worlds.map(')
j = a.index('  const my = tok, ring = $("#ring")', i)
new = r'''  const badges2 = C.worlds.map((w, k) => { const p = worldProgress(w), lock = !unlocked(w) && !p.d, full = p.pct >= 100;
    const x = (AN[k][0] / 10.24).toFixed(2), y = (AN[k][1] / 15.36).toFixed(2);
    return `<button class="ibadge ${full ? "full" : p.d ? "part" : "new"} ${lock ? "lock" : ""}" data-w="${w.id}" style="left:${x}%;top:${y}%;--p:${p.pct};--c:${w.color}" aria-label="${esc(w.en)}"><span>${full ? "✓" : k + 1}</span></button>
      <span class="ilab" style="left:${x}%;top:${y}%">${p.d}/${p.n}${S.exams[w.id] ? " ★" : ""}</span>`; }).join("");
  const amma = (() => { const o = outfitFor(1); return teachTag(o, "wt", "wamma").replace(`art/teacher/${o}.webp`, `art/teacher/${o}_namaste.webp`).replace('data-dir="R"', 'data-dir="N"'); })();
  app.innerHTML = `<div class="wscene" id="wsc"><div class="wfit" id="wfit"><img class="wbgi" src="art/bg/bg_welcome.webp" alt="" decoding="async">${badges2}
      <div class="wammabox">${amma}</div>
      <div class="wcap" id="wcap">${esc(caps[0])}</div></div>
    <div class="wstart"><div class="wsum"><b id="rp">0%</b> · ${done} / ${all} lessons · ${tests} / ${C.worlds.length} tests</div>
      <span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="wgo">${done ? "Continue ▶" : "Start ▶"}</button></span>
      <div class="wlinks"><button data-plans>⭐ Unlock</button><button data-road>🗺️ Path</button><button data-parent>Parents</button><button data-about>About</button><button data-cert>🎓</button></div>
      <p class="wlegal"><a href="legal/pricing.html">Pricing</a> · <a href="legal/terms.html">Terms</a> · <a href="legal/privacy.html">Privacy</a> · <a href="legal/refund.html">Refunds</a> · <a href="legal/shipping.html">Delivery</a> · <a href="legal/contact.html">Contact</a></p></div></div>`;
  const fit = () => { const sc = $("#wsc"); if (!sc) return; const W = sc.clientWidth, H = sc.clientHeight, s = Math.max(W / 1024, .84 * H / 1536);
    const f = $("#wfit"); f.style.width = 1024 * s + "px"; f.style.height = 1536 * s + "px"; f.style.left = (W - 1024 * s) / 2 + "px"; f.style.top = "0px"; };
  fit(); addEventListener("resize", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe($("#wsc"));
  document.querySelectorAll(".wlinks [data-plans]").forEach(b => b.onclick = () => go("plans"));
  $(".wlinks [data-road]").onclick = () => go("roadmap"); $(".wlinks [data-parent]").onclick = () => go("parent");
  $(".wlinks [data-about]").onclick = () => go("about"); $(".wlinks [data-cert]").onclick = () => go("cert");
'''
a = a[:i] + new + a[j:]
# counter animation now only drives the % text
a = a.replace('const my = tok, ring = $("#ring"), rp = $("#rp"); let t0 = null;', 'const my = tok, rp = $("#rp"); let t0 = null;', 1)
a = a.replace('    ring.style.setProperty("--p", v); rp.textContent = v + "%"; if (k < 1) requestAnimationFrame(step); };', '    rp.textContent = v + "%"; if (k < 1) requestAnimationFrame(step); };', 1)
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== home v3 ===== */
.wcenter,.wpanel{display:none!important}
.wammabox{position:absolute;left:50%;top:30%;height:46%;transform:translateX(-50%);display:flex;align-items:flex-end;justify-content:center;pointer-events:none;z-index:2}
.wammabox .teach{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;height:100%!important;width:auto;--fx:1;filter:drop-shadow(0 8px 10px #4b1f8f66)}
.wfit .wcap{position:absolute;left:50%;top:77.5%;transform:translateX(-50%);width:50%;min-height:0;padding:6px 10px;border-radius:16px;text-align:center;font-size:12px;line-height:1.3;font-weight:700;color:#4b1f8f;z-index:3;
  background:linear-gradient(135deg,#ffffffd9,#fff1c9b8);border:2px solid #ffffffbb;box-shadow:0 5px 12px #1b0a4a44;backdrop-filter:blur(6px)}
.wfit .ilab{position:absolute;transform:translate(-50%,14px);padding:1px 8px;border-radius:10px;font-size:11px;font-weight:800;color:#fff;background:#2a0f5cd9;border:1.5px solid #ffffff77;z-index:4;pointer-events:none;white-space:nowrap}
.wfit .ibadge{width:34px;height:34px}.wfit .ibadge span{width:24px;height:24px}
.wstart{gap:5px!important}
.wsum{padding:3px 14px;border-radius:14px;font-size:12px;font-weight:800;color:#fff;background:#2a0f5ccc;border:1.5px solid #ffffff66}
.wsum b{color:#ffe27a}
.wstart .nxt{display:flex!important;justify-content:center;height:auto!important;width:auto!important}
.wstart .nxt .btn{margin:0!important}
.wstart .nxt .frog{top:-36px!important;right:10px!important;left:auto!important}
@media (max-height:760px){.wfit .wcap{display:none}.wsum{font-size:11px;padding:2px 10px}}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v119', 'mb-v120')
open('sw.js', 'w').write(w)
print('ok')
