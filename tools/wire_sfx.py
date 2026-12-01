"""Sound effects + frog logic + Chitti/Teacher naming. One-off helper (kept for reference)."""
import re
# ---------- fx.js ----------
f = open('js/fx.js', encoding='utf-8').read()
add = r'''
    frog() { osc("sine", 170, 420, 0, 0.13, 0.24); osc("sine", 250, 640, 0.15, 0.15, 0.22); noise(0, 0.06, 0.06, 700, 1700, 1); },
    boing() { osc("sine", 200, 540, 0, 0.2, 0.2); },
    whoosh() { noise(0, 0.38, 0.26, 280, 3600, 0.8); },
    chime() { [784, 988, 1319].forEach((fr, i) => osc("sine", fr, 0, i * 0.12, 0.55, 0.13)); },
    scribble() { noise(0, 0.05, 0.045, 1700, 2500, 2); },
    cheer() {   // a small group of children shouting "yay" (formant-filtered voices) on top of a short clap
      const c = ac(); if (!c || muted) return;
      [0, 0.07, 0.15, 0.24].forEach((d, i) => {
        const t0 = c.currentTime + d, f0 = 520 + i * 85 + Math.random() * 50, dur = 0.55 + Math.random() * 0.15;
        const o = c.createOscillator(), g = c.createGain(), b1 = c.createBiquadFilter(), b2 = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * 1.3, t0 + dur * 0.5); o.frequency.linearRampToValueAtTime(f0 * 1.1, t0 + dur);
        lfo.frequency.value = 6 + Math.random() * 2; lg.gain.value = f0 * 0.02; lfo.connect(lg); lg.connect(o.frequency);
        b1.type = "bandpass"; b2.type = "bandpass"; b1.Q.value = 5; b2.Q.value = 7;
        b1.frequency.setValueAtTime(700, t0); b1.frequency.linearRampToValueAtTime(420, t0 + dur); b2.frequency.setValueAtTime(1500, t0); b2.frequency.linearRampToValueAtTime(2700, t0 + dur);
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.1, t0 + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(b1); o.connect(b2); b1.connect(g); b2.connect(g); g.connect(master); o.start(t0); lfo.start(t0); o.stop(t0 + dur + 0.05); lfo.stop(t0 + dur + 0.05);
      });
    },
'''
f = f.replace('    pop() { osc("sine", 300, 900, 0, 0.12, 0.2); },', '    pop() { osc("sine", 300, 900, 0, 0.12, 0.2); },' + add, 1)
open('js/fx.js', 'w', encoding='utf-8').write(f)

# ---------- app.js ----------
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:90]
    a = a.replace(old, new, 1)

# talk start/end events + helper
rep('function setTalk(on) {\n', 'function setTalk(on) {\n  document.dispatchEvent(new Event(on ? "mb-talk-start" : "mb-talk-end"));\n')
rep('const SPK = ', '''// calls cb once the teacher has FINISHED speaking on this screen (token `my`), or after `fallback` ms if no speech starts (muted / no voice)
function whenSpoken(my, cb, fallback) {
  let started = false, done = false;
  const fin = () => { if (done) return; done = true; document.removeEventListener("mb-talk-start", st); document.removeEventListener("mb-talk-end", en); clearTimeout(tm); if (my === tok) cb(); };
  const st = () => { started = true; }, en = () => { if (started) setTimeout(fin, 250); };
  document.addEventListener("mb-talk-start", st); document.addEventListener("mb-talk-end", en);
  const tm = setTimeout(() => { if (!started) fin(); }, fallback);
  return () => { done = true; document.removeEventListener("mb-talk-start", st); document.removeEventListener("mb-talk-end", en); clearTimeout(tm); };
}
const frogReady = () => { const n = document.querySelector(".nxt"); if (n && !n.classList.contains("ready")) { n.classList.add("ready"); FX.frog(); } };
const SPK = ''')

# lesson: frog only after speech; whoosh when the owl lands
rep('    book.appendChild(p);\n', '    book.appendChild(p);\n    { const nx = document.querySelector(".nxt"); if (nx) nx.classList.remove("ready"); whenSpoken(my, frogReady, pages[i].say ? 4500 : 900); }\n')
rep('const tv = ((C.worlds.indexOf(w) + w.lessons.indexOf(l)) % 2)', 'setTimeout(() => FX.whoosh(), 350);\n  const tv = ((C.worlds.indexOf(w) + w.lessons.indexOf(l)) % 2)')
# result screens: frog after lesson_done speech
rep('<div class="row"><span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="play">',
    '<div class="row"><span class="nxt big"><img class="frog" src="art/words/w017.webp" alt="" aria-hidden="true"><button class="btn go big" id="play">')
rep('    $("#play").onclick = () => go(`exam/${w.id}/${l.id}`);', '    whenSpoken(tok, frogReady, 4000);\n    $("#play").onclick = () => go(`exam/${w.id}/${l.id}`);')
# welcome: frog after welcome speech
rep('  document.querySelectorAll(".wlinks [data-plans]").forEach(b => b.onclick = () => go("plans"));', '  whenSpoken(tok, frogReady, 2200); setTimeout(() => FX.chime(), 500);\n  document.querySelectorAll(".wlinks [data-plans]").forEach(b => b.onclick = () => go("plans"));')
rep('document.querySelectorAll(".ibadge").forEach(b => b.onclick = () => { FX.pop();', 'document.querySelectorAll(".ibadge").forEach(b => b.onclick = () => { FX.whoosh();')
# quiz: cheers on right, whoosh when board appears
rep('FX.good(); FX.applause(1);', 'FX.good(); FX.applause(1); FX.cheer();')
# trace: scribble sound while drawing; frog when enough ink
rep('cv.onpointermove = e => { if (!down) return; g.lineTo(...pos(e)); g.stroke(); inked++; };', 'let lastS = 0;\n    cv.onpointermove = e => { if (!down) return; g.lineTo(...pos(e)); g.stroke(); inked++; const n = performance.now(); if (n - lastS > 70) { lastS = n; FX.scribble(); } if (inked === 15) frogReady(); };')
# teacher hop boing
rep('if (e === "cheer") T.classList.add("cheerhop"); }', 'if (e === "cheer") { T.classList.add("cheerhop"); setTimeout(() => FX.boing(), 80); } }')
# naming: the teacher is Teacher Amma, the owl is Chitti
rep('guide("నమస్తే! I\'m <b>Chitti</b> 🦜<br>I\'ll help you learn Telugu. Who is learning today?")', 'guide("నమస్కారం! I\'m <b>Chitti</b> the owl 🦉<br>Teacher Amma and I will help you learn Telugu. Who is learning today?")')
open('js/app.js', 'w', encoding='utf-8').write(a)

# ---------- content: teacher says her own name; Chitti is an owl ----------
c = open('js/content-te.js', encoding='utf-8').read()
c = re.sub(r'welcome: "[^"]*"', 'welcome: "నమస్కారం! నేను మీ టీచరమ్మని. మనం కలిసి తెలుగు నేర్చుకుందాం!"', c, count=1)
c = c.replace('{ t: "చిట్టి ఒక చిలుక.", en: "Chitti is a parrot." }', '{ t: "చిట్టి ఒక గుడ్లగూబ.", en: "Chitti is an owl." }')
open('js/content-te.js', 'w', encoding='utf-8').write(c)

# ---------- css ----------
s = open('css/app.css', encoding='utf-8').read()
s += '''
/* the frog appears and hops ONLY when the child is expected to tap (teacher finished speaking / letter traced) */
.nxt .frog{display:none!important}
.nxt.ready .frog{display:block!important;animation:frogIn .35s ease-out,frogHop 1.5s ease-in-out .35s infinite!important}
@keyframes frogIn{from{transform:translateY(-14px) scale(.3);opacity:0}to{transform:none;opacity:1}}
'''
open('css/app.css', 'w', encoding='utf-8').write(s)
w = open('sw.js').read().replace('mb-v123', 'mb-v124')
open('sw.js', 'w').write(w)
print('ok')
