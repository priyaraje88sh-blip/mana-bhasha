"""Tracing screen on the same garden stage: letter practice happens ON the board; Amma beside it; premium buttons; hopping frog."""
a = open('js/app.js', encoding='utf-8').read()
i = a.index('function trace(w, l) {')
j = a.index('\n}\n', i) + 3
new = r'''function trace(w, l) {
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
    const cv = $("#cv"), tb = $("#tb"); const r = tb.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr; const g = cv.getContext("2d"); g.scale(dpr, dpr);
    g.lineCap = g.lineJoin = "round"; g.lineWidth = 14; g.strokeStyle = "#e8452f";
    let down = false, inked = 0;
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...pos(e)); };
    cv.onpointermove = e => { if (!down) return; g.lineTo(...pos(e)); g.stroke(); inked++; };
    cv.onpointerup = () => down = false;
    $("#clr").onclick = () => { g.clearRect(0, 0, cv.width, cv.height); inked = 0; };
    $("#ok").onclick = () => {
      if (inked < 15) { $("#tmsg").textContent = "Trace it first! ✍️"; return; }
      earn(1); FX.good(); const r2 = $("#ok").getBoundingClientRect(); FX.burst(r2.left + r2.width / 2, r2.top, ["⭐", "✨"], 10);
      if (i < l.items.length - 1) { i++; setTimeout(draw, 350); }
      else { if (!S.done[l.id]) { S.done[l.id] = 1; earn(3); } FX.win(); go("world/" + w.id); }
    };
  }
  draw();
}
'''
a = a[:i] + new + a[j:]
open('js/app.js', 'w', encoding='utf-8').write(a)
c = open('css/app.css', encoding='utf-8').read()
c += '''
/* tracing board */
.lstage.trc .page{padding:4px 6px 6px!important;justify-content:flex-start!important}
.lstage.trc .qprompt{font-size:11.5px;margin:0 0 3px}
.lstage .tracebox{position:relative;width:100%;flex:1;min-height:0;margin:0;border-radius:12px;background:#ffffffaa;border:2px dashed #b88a1d88;overflow:hidden;touch-action:none;box-shadow:none}
.lstage .tracebox .ghost{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(110px,34vw,150px);font-weight:700;color:#5a1fb033;line-height:1;pointer-events:none}
.lstage .tracebox canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#clr.imgbtn{background-image:url(../art/ui/btn_back.webp)!important;filter:hue-rotate(40deg) drop-shadow(0 5px 4px #1b0a4a66);position:relative}
#clr.imgbtn::after{content:"↺";position:absolute;inset:0;display:grid;place-items:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 2px 0 #0006;filter:hue-rotate(-40deg)}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v105', 'mb-v106')
open('sw.js', 'w').write(w)
print('ok')
