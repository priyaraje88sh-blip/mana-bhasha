"""Adds the owner/admin overview page (#admin) and owner-preview switch to js/app.js (one-off helper)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:70]
    a = a.replace(old, new, 1)

rep('const PREVIEW = new URLSearchParams(location.search).has("preview");',
    'const PREVIEW = new URLSearchParams(location.search).has("preview") || localStorage.getItem("mb_owner") === "1";   // owner preview: everything unlocked on THIS phone only')
rep('({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks }[v] || home)(a, b);',
    '({ world, lesson, exam, plans, cert, about, roadmap, parent, thanks, admin }[v] || home)(a, b);')

admin = r'''
// ---------- owner / admin overview (#admin) ----------
function admin() {
  const cnt = l => l.items ? l.items.length : l.lines ? l.lines.length : l.type === "gunintham" ? gunintham(l.base).length : 1;
  let tl = 0, ti = 0;
  const rows = C.worlds.map((w, i) => {
    const n = w.lessons.reduce((s, l) => s + cnt(l), 0); tl += w.lessons.length; ti += n;
    return `<tr><td>${i + 1}</td><td class="te"><b>${w.te}</b><br><small>${w.en}</small></td><td>${w.lessons.length}</td><td>${n}</td><td>${w.free ? "Free" : "1st lesson free"}</td></tr>`;
  }).join("");
  const on = localStorage.getItem("mb_owner") === "1";
  app.innerHTML = `<h2>Owner overview</h2>
    <div class="tip"><b>What exists today</b>${C.worlds.length} worlds · ${tl} lessons · ${ti} learning items. Tap a world below to open it.<br>Telugu content: approved by owner on 30 Nov 2026. Audio: phone voice until Gemini voice sample is approved.</div>
    <div class="adm"><table><tr><th>#</th><th>World</th><th>Lessons</th><th>Items</th><th>Access</th></tr>${rows}</table></div>
    <div class="row"><button class="btn go" id="own">${on ? "Owner preview is ON — tap to turn off" : "Unlock everything on this phone (owner preview)"}</button></div>
    <p class="foot">Owner preview only unlocks lessons on this device. Customers are not affected.</p>
    <div class="row"><button class="btn" id="home2">← Home</button></div>`;
  $("#own").onclick = () => { localStorage.setItem("mb_owner", on ? "0" : "1"); location.reload(); };
  $("#home2").onclick = () => go("");
}
'''
rep('// ---------- views ----------', admin + '\n// ---------- views ----------')
open('js/app.js', 'w', encoding='utf-8').write(a)
print('ok')
