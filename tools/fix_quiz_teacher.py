"""Quiz: teacher keeps her own outfit on right/wrong answers (dataset.nolip was '' = falsy -> wrongly swapped to the purple-saree clap pose)."""
a = open('js/app.js', encoding='utf-8').read()
n = a.count('$("#qteach").dataset.nolip')
a = a.replace('!$("#qteach").dataset.nolip', '!$("#qteach").hasAttribute("data-nolip")')
old = 'const mood = e => {'
assert old in a
a = a.replace(old, 'const mood = e => { const T = $("#qteach"); if (T && T.hasAttribute("data-nolip")) { T.classList.remove("cheerhop"); void T.offsetWidth; if (e === "cheer") T.classList.add("cheerhop"); }', 1)
open('js/app.js', 'w', encoding='utf-8').write(a)
c = open('css/app.css', encoding='utf-8').read()
c += '''
.teach.cheerhop{animation:teachHop .6s ease-out 2!important}
@keyframes teachHop{0%,100%{transform:scaleX(var(--fx)) translateY(0)}40%{transform:scaleX(var(--fx)) translateY(-22px) rotate(2deg)}}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v98', 'mb-v99')
open('sw.js', 'w').write(w)
print('replaced', n)
