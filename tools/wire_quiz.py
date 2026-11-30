"""Quiz/test redesign: same garden stage, picture-only questions (no answer text, no emoji mixing)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:90]
    a = a.replace(old, new, 1)

# ---- question pool: pictures only (real art); no art -> sound/text question, never emoji ----
i = a.index('    if (l.type === "letters") l.items.forEach(it => out.push({ ans: it.t, show: it.w ?')
j = a.index('    if (l.type === "gunintham")', i)
a = a[:i] + '''    if (l.type === "letters") l.items.forEach(it => {
      const art = it.w && WMAP[it.w];
      out.push({ ans: it.t, show: art ? qpic(it.w) : `<div class="say">Listen, then tap the letter</div>`,
        prompt: art ? "Which letter does this start with?" : "Find the letter you hear", pool: l.items.map(x => x.t),
        say: it.w ? it.t + ". " + it.w : it.t, pq: art ? PHRASES.q_letter : PHRASES.q_sound, stim: art ? null : it.t });
    });
''' + a[j:]
rep('''if (l.type === "words") l.items.forEach(it => out.push({ ans: it.t, prompt: "Which word is this?", show: `<div class="pic wig">${it.pic}</div><div class="en">${esc(it.en)}</div>`,''',
    '''if (l.type === "words") l.items.forEach(it => out.push({ ans: it.t, prompt: WMAP[it.t] ? "Which word is this?" : `Which word means “${esc(it.en)}”?`, show: WMAP[it.t] ? qpic(it.t) : "",''')
rep('show: `<div class="say">Listen, then tap the letter!</div>${audioBtn(t)}`, pool: l.items', 'show: `<div class="say">Listen, then tap the letter</div>`, pool: l.items')
rep('function qPool(w, onlyLesson) {', 'const qpic = word => `<div class="qpic"><img src="art/words/${WMAP[word]}" alt="" decoding="async"></div>`;\nfunction qPool(w, onlyLesson) {')

# ---- stage layout for each question ----
i = a.index('    app.innerHTML = `<div class="qtop">${ART.chitti("happy")}')
j = a.index('    wireAudio(app);', i)
a = a[:i] + '''    app.innerHTML = `<div class="qtop"><div class="qbar"><i style="width:${100 * k / qs.length}%"></i></div><div class="combo" id="combo"></div></div>
      <div class="lstage qs"><div class="bdwrap"><img class="bdimg" src="art/bg/board.webp" alt="" decoding="async"><div class="book"><div class="page qpage"><div class="qprompt">${k + 1}/${qs.length} · ${q.prompt}</div>${q.show}</div></div>
        <img class="perchowl owl ch" id="qowl" data-talk data-lip="mascot" src="art/mascot/happy.webp" alt=""></div>
        <img class="teach" id="qteach" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt=""><div class="spk"><button class="audio" id="qplay" data-q aria-label="Listen / stop">${SPK}</button></div></div>
      <div class="choices ${q.two ? "two" : ""}">${opts.map(o => `<button class="choice te ${q.small ? "small" : ""}" data-o="${esc(o)}" data-q>${o}</button>`).join("")}</div>
      <div class="cheer" id="cheer"></div>`;
''' + a[j:]
rep('$("#qplay").onclick = () => { FX.pop(); playQ(); };', '$("#qplay").onclick = () => { FX.pop(); if (document.body.classList.contains("speaking")) stopSpeech(); else playQ(); };')
rep('const ch = $(".qtop .ch"); const mood = e => { ch.dataset.e = e; setTimeout(() => { if (ch.dataset.e === e) ch.dataset.e = "happy"; }, 1000); };',
    '''const pose = (el, f) => { if (el) { el.src = f; el.dataset.src0 = f; } };
    const mood = e => { const o = { cheer: "celebrate", oops: "encourage" }[e] || "happy"; pose($("#qowl"), `art/mascot/${o}.webp`); pose($("#qteach"), `art/teacher/${e === "cheer" ? "happy" : "idle"}.webp`); setTimeout(() => { pose($("#qowl"), "art/mascot/happy.webp"); pose($("#qteach"), "art/teacher/idle.webp"); }, 1400); };''')
rep('document.body.classList.toggle("inlesson", v === "lesson");', 'document.body.classList.toggle("inlesson", v === "lesson" || v === "exam");')
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read().replace('mb-v56', 'mb-v57')
open('sw.js', 'w').write(w)
print('ok')
