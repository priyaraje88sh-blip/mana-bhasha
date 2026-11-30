"""Lesson screen -> blackboard stage with Disney-style Teacher Amma (one-off helper, kept for reference)."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

# 1) stage markup
rep('''app.innerHTML = `<div class="classtop">${ART.teacher()}<div class="bubble te" id="bub"></div></div>
    <div class="book" id="book"></div>
    <div class="navrow">''',
    '''app.innerHTML = `<div class="stage"><div class="bdwrap"><img class="bdimg" src="art/bg/board.webp" alt="" decoding="async"><div class="book" id="book"></div></div>
      <img class="teach" id="teach" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt=""><div class="spk" id="spk"></div></div><div class="bubble te" id="bub" hidden></div>
    <div class="navrow">''')

# 2) move the speaker button out of the page (it sits under the board, between the legs)
rep('''book.appendChild(p); wireAudio(p);''',
    '''book.appendChild(p);
    const ab = p.querySelector(".audio"); const spk = $("#spk"); spk.innerHTML = ab ? ab.outerHTML : ""; if (ab) ab.remove(); wireAudio(spk); wireAudio(p);''')

# 3) lip-sync for any talking character (owl or teacher)
rep('''const owls = [...document.querySelectorAll("img.owl[data-talk]")];''',
    '''const owls = [...document.querySelectorAll("img[data-talk]")].filter(o => o.tagName === "IMG");''')
rep('''owls.forEach(o => o.src = `art/mascot/${k ? "speak_b" : "speak_a"}.webp`)''',
    '''owls.forEach(o => o.src = `art/${o.dataset.lip === "teacher" ? "teacher" : "mascot"}/${k ? "speak_b" : "speak_a"}.webp`)''')
open('js/app.js', 'w', encoding='utf-8').write(a)

w = open('sw.js').read()
w = w.replace('"art/bg/branch.webp",', '"art/bg/branch.webp", "art/bg/board.webp", "art/teacher/idle.webp", "art/teacher/speak_a.webp", "art/teacher/speak_b.webp", "art/teacher/happy.webp",').replace('mb-v30', 'mb-v31')
open('sw.js', 'w').write(w)
print('ok')
