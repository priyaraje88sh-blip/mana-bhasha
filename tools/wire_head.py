"""Transparent header with logo, chips moved to a bottom pill, word-art hook (hide emoji tiles until real art exists)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new, cnt=1):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new) if cnt == 0 else a.replace(old, new, cnt)

# word illustrations map (art/words/map.json: { "అమ్మ": "w001.webp" }), optional
rep('let AMAP = {}, player = null, TEV = null;', 'let AMAP = {}, WMAP = {}, player = null, TEV = null;')
rep('fetch("audio/" + C.lang + "/map.json")', 'fetch("art/words/map.json").then(r => r.ok ? r.json() : {}).then(m => WMAP = m).catch(() => {});\nfetch("audio/" + C.lang + "/map.json")')
rep('const trLine = ', 'const wpic = (word, emoji, style) => WMAP[word] ? `<div class="pic art"><img src="art/words/${WMAP[word]}" alt="" decoding="async"></div>` : `<div class="pic wig"${style ? ` style="${style}"` : ""}>${emoji}</div>`;\nconst trLine = ')
rep('<div class="pic wig">${it.pic}</div>${it.w ? `<div class="word te">${it.w}</div>${trLine(it.w)}` : ""}', '${it.w ? wpic(it.w, it.pic) : `<div class="pic wig">${it.pic}</div>`}${it.w ? `<div class="word te">${it.w}</div>${trLine(it.w)}` : ""}')
rep('<div class="pic wig" style="font-size:84px">${it.pic}</div><div class="mid te">${it.t}</div>', '${wpic(it.t, it.pic, "font-size:84px")}<div class="mid te">${it.t}</div>')
open('js/app.js', 'w', encoding='utf-8').write(a)

h = open('index.html', encoding='utf-8').read()
old = '<div class="brand" id="brand"><span class="te">మన భాష</span><small>Mana Bhasha</small></div>'
assert old in h
h = h.replace(old, '<div class="brand" id="brand"><span class="logo" aria-hidden="true"><i class="moon"></i><img src="art/mascot/mascot_idle.webp" alt=""></span><span class="bt"><span class="te">మన భాష</span><small>Mana Bhasha</small></span></div>')
open('index.html', 'w', encoding='utf-8').write(h)
w = open('sw.js').read().replace('mb-v32', 'mb-v33')
open('sw.js', 'w').write(w)
print('ok')
