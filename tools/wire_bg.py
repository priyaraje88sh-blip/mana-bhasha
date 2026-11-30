"""Wire the storybook background and the owl perch (branch) into the app (one-off helper)."""
a = open('js/app.js', encoding='utf-8').read()
old = 'const guide = (msg, e) => `<div class="guide">${ART.chitti(e || "happy")}<div class="bubble">${msg}</div></div>`;'
assert old in a
new = 'const guide = (msg, e) => `<div class="guide"><span class="perch">${ART.chitti(e || "happy")}<img class="branch" src="art/bg/branch.webp" alt="" decoding="async"></span><div class="bubble">${msg}</div></div>`;'
a = a.replace(old, new, 1)
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read()
w = w.replace('"art/ui/flame.webp",', '"art/ui/flame.webp", "art/bg/bg_main.webp", "art/bg/branch.webp",').replace('mb-v25', 'mb-v26')
open('sw.js', 'w').write(w)
print('ok')
