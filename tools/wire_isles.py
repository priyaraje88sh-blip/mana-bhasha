"""One-off helper used when wiring island sheet 5 (kept for reference)."""
p = 'js/art.js'
s = open(p, encoding='utf-8').read()
s = s.replace('jeevitam: [51, 30] }', 'jeevitam: [51, 30], chaduvu: [53, 28], patalu: [50, 31], vruttiparam: [52, 41], cert: [49, 30] }')
open(p, 'w', encoding='utf-8').write(s)
a = open('js/app.js', encoding='utf-8').read()
old = '<button class="node cert-node" data-cert><span class="orb">🎓</span>'
assert old in a
new = '<button class="node cert-node" data-cert>${`<span class="isl" style="--gx:${ART.ISLE.cert[0]}%;--gy:${ART.ISLE.cert[1]}%"><img src="art/islands/island_cert.webp" alt="" decoding="async"><b>🎓</b></span>`}'
a = a.replace(old, new, 1)
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read()
w = w.replace('"art/islands/island_jeevitam.webp",', '"art/islands/island_jeevitam.webp", "art/islands/island_chaduvu.webp", "art/islands/island_patalu.webp", "art/islands/island_vruttiparam.webp", "art/islands/island_cert.webp",').replace('mb-v20', 'mb-v21')
open('sw.js', 'w').write(w)
print('ok')
