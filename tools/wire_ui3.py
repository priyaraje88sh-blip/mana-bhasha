"""Wire speaker button, check badge and lock icons (one-off helper)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new, count=1):
    global a
    assert old in a, old[:70]
    a = a.replace(old, new) if count == 0 else a.replace(old, new, count)
rep('aria-label="Listen">🔊</button>', 'aria-label="Listen"><img class="i1" src="art/ui/speaker_idle.webp" alt=""><img class="i2" src="art/ui/speaker_press.webp" alt=""></button>')
rep('<span class="lock">🔒</span>', '<span class="lock"><img src="art/ui/lock_gold.webp" alt=""></span>', 0)
rep('${S.done[l.id] ? "✓" : i + 1}', '${S.done[l.id] ? \'<img class="ck" src="art/ui/check_green.webp" alt="">\' : i + 1}')
rep('${canLesson(w, l) ? "›" : "🔒"}', '${canLesson(w, l) ? "›" : \'<img class="lk" src="art/ui/lock_gold.webp" alt="">\'}')
open('js/app.js', 'w', encoding='utf-8').write(a)
w = open('sw.js').read()
w = w.replace('"art/ui/flame.webp",', '"art/ui/flame.webp", "art/ui/speaker_idle.webp", "art/ui/speaker_press.webp", "art/ui/check_green.webp", "art/ui/lock_gold.webp",').replace('mb-v28', 'mb-v29')
open('sw.js', 'w').write(w)
print('ok')
