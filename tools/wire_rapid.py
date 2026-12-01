"""Rapid-tap safety (no piling up), slimmer quiz track + smaller picture, glass widgets. One-off helper."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

rep('  const next = () => { if (i < pages.length - 1) { i++; show(1); } else finish(); };\n  const prev = () => { if (i > 0) { i--; show(-1); } };',
'''  let busyUntil = 0;
  const free = () => { const t = Date.now(); if (t < busyUntil) return false; busyUntil = t + 620; return true; };
  const next = () => { if (!free()) return; if (i < pages.length - 1) { i++; show(1); } else finish(); };
  const prev = () => { if (!free()) return; if (i > 0) { i--; show(-1); } };''')
rep('    const old = book.querySelector(".page");',
    '    book.querySelectorAll(".page").forEach((x, ix, all) => { if (ix < all.length - 1) x.remove(); });\n    const old = book.querySelector(".page");')
rep('    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {\n      FX.unlock();',
    '    let lockUntil = 0;\n    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {\n      if (Date.now() < lockUntil) return; lockUntil = Date.now() + 450;\n      FX.unlock();')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* ===== test screen: smaller picture, slim progress track at the very bottom of the board ===== */
.qpic img{height:clamp(84px,25vw,112px)!important;max-width:70%!important}
.qs .qpage{padding:6px 8px 26px!important;justify-content:center!important}
.lstage .qprompt{font-size:11.5px!important}
.lstage .book .qseg{left:12%;right:12%;bottom:5px;padding:3px 7px;gap:3px;border-radius:12px;border-width:1.5px;box-shadow:0 2px 0 #b88a1d}
.lstage .book .qseg i{height:6px}
.lstage .book .qseg img{width:15px;height:15px}
.lstage .book .combo{top:2px;font-size:12px}

/* ===== transparent (glass) widgets ===== */
.bubble,.tip,.install,.lesson,.btn:not(.go),.qcard,.adm,.plan{background:linear-gradient(135deg,#ffffffc9,#fff6dca3)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:2px solid #ffffffaa!important;box-shadow:0 6px 18px #1b0a4a55,inset 0 1px 0 #fff!important}
.lesson.exam{background:linear-gradient(135deg,#fff3b8dd,#ffd25aa8)!important}
.lesson .n{border:2px solid #ffffffcc}
.choice{background:linear-gradient(135deg,#ffffffd9,#fff3c9b5)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:3px solid #ffffffcc!important}
.node .t1{background:linear-gradient(135deg,#ffffffc9,#fff6dca3)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:2px solid #ffffffaa!important}
.gtip{background:linear-gradient(135deg,#ffe97cc2,#ffd23fa0)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v76', 'mb-v77')
open('sw.js', 'w').write(w)
print('ok')
