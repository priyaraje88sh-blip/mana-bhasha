"""Owner rule (2 Dec): the app must NEVER tell a learner they are 'completed'. Learning is lifelong; the certificate is awarded only after
Teacher Amma's final check (AI teacher, later). Until then: no certificate button/page, no 100%, finished worlds show a star + 'practise again'."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

# cert(): only a "coming" message (the real certificate code stays below for the future Teacher-Amma final check)
rep('function cert() {\n  const all = C.worlds.every(w => S.exams[w.id]);\n  if (!all && !PREVIEW) {',
    '''function cert() {
  if (!PREVIEW) {   // locked: certificates come only from Teacher Amma's final check (not built yet)
    app.innerHTML = `${guide("Your certificate comes at the very end of the journey, when Teacher Amma herself checks your Telugu. Keep learning, there is always more! 🌟", "happy")}
      <div class="row"><button class="btn go big" id="cgo">Keep learning ▶</button></div>`;
    $("#cgo").onclick = () => go("");
    return;
  }
  const all = true;
  if (!all) {''')
# home links: remove the certificate button
rep('<button data-cert>🎓</button>', '')
rep('  $(".wlinks [data-about]").onclick = () => go("about"); $(".wlinks [data-cert]").onclick = () => go("cert");', '  $(".wlinks [data-about]").onclick = () => go("about");')
# roadmap / plans wording
rep('Every stage ends with a test, and you earn a certificate at the end. 🎓', 'Every stage has a test, and Teacher Amma keeps guiding you further. 🌟')
rep('from your first letter to professional Telugu — with all tests and the certificate! 🎓', 'from your first letter to professional Telugu — with every test and Teacher Amma by your side! 🌟')
rep('<li>Every world, test and the certificate</li>', '<li>Every world and test, with Teacher Amma guiding you</li>')
# welcome: never 100% / never "done": cap at 99, stars instead of ticks
rep('const pct = all ? Math.round(100 * done / all) : 0, tests', 'const pct = all ? Math.min(99, Math.round(100 * done / all)) : 0, tests')
rep('''${full ? '<i class="pip">✓</i>' : ""}''', '''${full ? '<i class="pip">★</i>' : ""}''')
rep('done ? `${done} of ${all} lessons done, ${left} to go!`', 'done ? `${done} lessons so far, there is always more to learn!`')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
.wfit .ibadge.full{background:conic-gradient(#ffb800 92%,#ffffffb0 0)!important}
.wfit .ibadge.full span{background:linear-gradient(#fffdf6,#fff1c9);color:#4b1f8f}
.wfit .ibadge .pip{background:#ffb800;color:#4b1f8f}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v126', 'mb-v127')
open('sw.js', 'w').write(w)

# legal pages: no promise of a certificate in the plan
for p in ('tools/make_legal.py',):
    t = open(p, encoding='utf-8').read()
    t = t.replace('The full course (all worlds, tests and certificate) needs', 'The full course (all worlds and tests) needs')
    t = t.replace('<h2>5. Certificates</h2><p>The certificate is a Mana Bhasha course certificate.', '<h2>5. Certificates</h2><p>Any certificate we issue is a Mana Bhasha course certificate.')
    open(p, 'w', encoding='utf-8').write(t)
print('ok')
