"""Wire premium reward icons (art/ui) into the app (one-off helper, kept for reference)."""
a = open('js/app.js', encoding='utf-8').read()
STAR = '<img class="ci" src="art/ui/star_gold.webp" alt="">'
def rep(old, new):
    global a
    assert old in a, old[:60]
    a = a.replace(old, new, 1)
rep('$("#stars").textContent = "⭐ " + S.stars;', '$("#stars").innerHTML = \'' + STAR + '\' + " " + S.stars;')
rep('"⭐".repeat(st) + "☆".repeat(3 - st)', '[0, 1, 2].map(i => `<img class="si" src="art/ui/star_${i < st ? "gold" : "empty"}.webp" alt="">`).join("")')
rep('style="animation-delay:${i * .35}s">⭐</span>', 'style="animation-delay:${i * .35}s"><img src="art/ui/star_${i < st ? "gold" : "empty"}.webp" alt=""></span>')
rep('${S.exams[w.id] ? "🏅" : "📝"}</span><span class="lt">పరీక్ష', '${S.exams[w.id] ? \'<img class="mi" src="art/ui/medal_gold.webp" alt="">\' : "📝"}</span><span class="lt">పరీక్ష')
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read()
w = w.replace('"art/islands/island_cert.webp",', '"art/islands/island_cert.webp", "art/ui/star_gold.webp", "art/ui/star_empty.webp", "art/ui/medal_gold.webp", "art/ui/crown.webp",').replace('mb-v21', 'mb-v22')
open('sw.js', 'w').write(w)
print('ok')
