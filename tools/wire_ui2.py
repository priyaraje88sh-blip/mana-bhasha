"""Wire chest/trophy/flame icons (one-off helper, kept for reference)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:70]
    a = a.replace(old, new, 1)
rep('$("#streak").textContent = "🔥 " + S.streak;', '$("#streak").innerHTML = \'<img class="ci" src="art/ui/flame.webp" alt="">\' + " " + S.streak;')
# lesson complete: reward chest
rep('''app.innerHTML = `<div class="result"><div class="big-ch">${ART.chitti("cheer")}</div>
      <div class="bubble" style="display:inline-block;margin:6px 0">${adult() ? "Lesson complete! "''',
    '''app.innerHTML = `<div class="result"><div class="big-ch">${ART.chitti("cheer")}</div>
      ${first ? '<img class="prize" src="art/ui/chest_open.webp" alt="">' : ""}
      <div class="bubble" style="display:inline-block;margin:6px 0">${adult() ? "Lesson complete! "''')
# test passed: trophy
rep('''<div class="score">${pct}%</div>''', '''${isTest && pass ? '<img class="prize" src="art/ui/trophy.webp" alt="">' : ""}<div class="score">${pct}%</div>''')
# thank you
rep('<h2>ధన్యవాదాలు! Thank you! 🎉</h2>', '<img class="prize" src="art/ui/trophy.webp" alt=""><h2>ధన్యవాదాలు! Thank you! 🎉</h2>')
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read()
w = w.replace('"art/ui/crown.webp",', '"art/ui/crown.webp", "art/ui/chest_open.webp", "art/ui/chest_closed.webp", "art/ui/trophy.webp", "art/ui/flame.webp",').replace('mb-v24', 'mb-v25')
open('sw.js', 'w').write(w)
print('ok')
