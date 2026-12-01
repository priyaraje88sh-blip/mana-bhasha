"""Welcome / progress intro with Teacher Amma beside a glass panel + per-world progress strip. One-off helper."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

rep('({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin }[v] || home)(a, b);',
    '''if (!v && !sessionStorage.getItem("mb_welcomed")) { sessionStorage.setItem("mb_welcomed", "1"); return welcome(); }
  ({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin, welcome }[v] || home)(a, b);''')

welcome = r'''
// ---------- welcome: Teacher Amma tells how far the learner has come ----------
function welcome() {
  document.body.classList.add("inlesson");
  const all = C.worlds.reduce((s, w) => s + w.lessons.length, 0), done = Object.keys(S.done).length;
  const pct = all ? Math.round(100 * done / all) : 0, tests = Object.keys(S.exams).length;
  const nextW = C.worlds.find(w => !S.exams[w.id] && unlocked(w)) || C.worlds[0];
  const nextL = nextW.lessons.find(l => !S.done[l.id]) || nextW.lessons[0];
  const left = all - done;
  const hello = done ? (adult() ? "Welcome back" : "నమస్తే! Welcome back") : (adult() ? "Welcome" : "నమస్తే! Welcome");
  const line = done
    ? `You have finished ${done} of ${all} lessons and passed ${tests} of ${C.worlds.length} world tests. ${left} lessons to go!`
    : `Together we will learn Telugu, step by step: ${all} lessons in ${C.worlds.length} worlds. Let's begin!`;
  const orbs = C.worlds.map((w, i) => { const p = worldProgress(w); const st = !unlocked(w) && !p.d ? "lock" : p.pct >= 100 ? "full" : p.d ? "part" : "new";
    return `<i class="${st}" style="--c:${w.color};animation-delay:${.6 + i * .12}s" title="${esc(w.en)}"><b>${i + 1}</b></i>`; }).join("");
  app.innerHTML = `<div class="lstage wel"><div class="wpanel"><div class="wh te">${hello}</div>
      <div class="ring" id="ring" style="--p:0"><span id="rp">0%</span></div>
      <div class="wl1">${done} / ${all} lessons</div>
      <div class="orbs">${orbs}</div>
      <div class="wl2">${esc(line)}</div>
      <div class="wl3">Next: <b class="te">${nextW.te}</b> · ${esc(nextL.title.replace(/^.*·\s*/, ""))}</div>
      <div class="wl4">${adult() ? "15 minutes a day builds real fluency." : "Parents: 10 minutes a day is enough!"}</div></div>
      <img class="teach wteach" id="wt" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt=""></div>
    <div class="row"><button class="btn go big" id="wgo">${done ? "Continue ▶" : "Start ▶"}</button></div>`;
  const my = tok, ring = $("#ring"), rp = $("#rp"); let t0 = null;
  const step = ts => { if (my !== tok) return; t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 1400), e = 1 - Math.pow(1 - k, 3); const v = Math.round(pct * e);
    ring.style.setProperty("--p", v); rp.textContent = v + "%"; if (k < 1) requestAnimationFrame(step); };
  setTimeout(() => requestAnimationFrame(step), 350);
  setTimeout(() => { if (my === tok) speak(PHRASES.welcome); }, 500);
  $("#wgo").onclick = () => { FX.pop(); stopSpeech(); go(done ? `lesson/${nextW.id}/${nextL.id}` : ""); if (!done) route(); };
}
'''
rep('// ---------- views ----------', welcome + '\n// ---------- views ----------')

# world page: progress strip
rep('''${guide(w.intro, "think")}
    <div class="lessons">''', '''${guide(w.intro, "think")}
    <div class="wprog"><i style="width:${worldProgress(w).pct}%"></i><span>${worldProgress(w).d} / ${w.lessons.length} lessons${S.exams[w.id] ? " · test " + S.exams[w.id] + "%" : " · test not yet"}</span></div>
    <div class="lessons">''')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== welcome screen (Teacher Amma beside a glass panel) ===== */
.wel{min-height:430px;margin-top:2px}
.wpanel{width:min(70%,300px);margin:0 auto 0 0;padding:14px 12px;border-radius:26px;text-align:center;color:#2b1a5c;
  background:linear-gradient(135deg,#ffffffd0,#fff1c9b0);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:2px solid #ffffffbb;box-shadow:0 10px 24px #1b0a4a66,inset 0 1px 0 #fff;animation:pop .6s both}
.wh{font-size:20px;font-weight:800;color:#5a1fb0}
.ring{--p:0;width:112px;height:112px;margin:8px auto 2px;border-radius:50%;display:grid;place-items:center;
  background:conic-gradient(#ffb800 calc(var(--p) * 1%),#4b1f8f22 0);box-shadow:0 4px 12px #1b0a4a44}
.ring span{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;font-size:26px;font-weight:800;color:#5a1fb0;background:linear-gradient(#fffdf6,#fff1c9)}
.wl1{font-weight:800;font-size:16px}
.orbs{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:8px 0}
.orbs i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;color:#fff;background:var(--c);border:2px solid #fff;box-shadow:0 2px 0 #0003;animation:pop .45s both}
.orbs i.new{opacity:.55}.orbs i.lock{filter:grayscale(1);opacity:.4}.orbs i.part{box-shadow:0 0 0 3px #ffd25a,0 2px 0 #0003}
.orbs i.full{background:radial-gradient(circle at 35% 30%,#7bea8f,#1f9d55)}
.wl2{font-size:12.5px;line-height:1.35;margin-top:2px}.wl3{font-size:13px;margin-top:6px}.wl4{font-size:11.5px;opacity:.8;margin-top:4px}
.wteach{right:-2%}
.wel .teach{height:clamp(190px,50vw,270px)}
/* per-world progress strip */
.wprog{position:relative;height:24px;margin:8px 6px 10px;border-radius:14px;background:#2a0f5ccc;border:2px solid var(--gold);overflow:hidden;box-shadow:0 3px 0 #b88a1d}
.wprog i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#fff2a8,#ffb300);transition:width .6s}
.wprog span{position:relative;display:block;text-align:center;font-size:12px;font-weight:800;line-height:20px;color:#fff;text-shadow:0 1px 2px #000a}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v81', 'mb-v82')
open('sw.js', 'w').write(w)
print('ok')
