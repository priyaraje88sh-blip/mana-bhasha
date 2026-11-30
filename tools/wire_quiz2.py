"""Every question shows something (picture / big text / animated listening speaker); picture questions first."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

rep('const qpic = word =>', '''const qlisten = () => `<div class="qlisten">${SPK}</div><div class="say">Listen, then tap the answer</div>`;
const qbig = t => `<div class="qbig">${t}</div>`;
const qpic = word =>''')
rep('show: art ? qpic(it.w) : `<div class="say">Listen, then tap the letter</div>`,', 'art: !!art, show: art ? qpic(it.w) : qlisten(),')
rep('show: WMAP[it.t] ? qpic(it.t) : "",', 'art: !!WMAP[it.t], show: WMAP[it.t] ? qpic(it.t) : qbig(`“${esc(it.en)}”`),')
rep('prompt: WMAP[it.t] ? "Which word is this?" : `Which word means “${esc(it.en)}”?`', 'prompt: WMAP[it.t] ? "Which word is this?" : "Which word means this?"')
rep('show: "", pool: gunintham(l.base).map(x => x.t)', 'art: false, show: qlisten(), pool: gunintham(l.base).map(x => x.t)')
rep('show: `<div class="say">Listen, then tap the letter</div>`, pool: l.items', 'art: false, show: qlisten(), pool: l.items')
rep('const qs = shuffle(qPool(w, onlyLesson)).slice(0, isTest ? 10 : 6);', '''const pool = qPool(w, onlyLesson), N = isTest ? 10 : 6;
  const withArt = shuffle(pool.filter(q => q.art !== false)), noArt = shuffle(pool.filter(q => q.art === false));
  const qs = shuffle([...withArt, ...noArt].slice(0, N));   // picture questions first; sound/text ones only to fill up''')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* every question shows something: picture, big text, or an animated listening speaker */
.qlisten{width:clamp(84px,26vw,112px);height:clamp(84px,26vw,112px);margin:2px auto;border-radius:50%;padding:6px;
  background:radial-gradient(circle at 34% 26%,#fff8 0 9%,#fff0 10%),linear-gradient(#a06af0,#5a2aae);border:5px solid var(--gold);box-shadow:0 6px 0 #b88a1d,0 10px 16px #1b0a4a55;animation:pop .5s both}
.qlisten svg{width:100%;height:100%;transform:scale(1.15)}
.qlisten .sp{fill:#fff}.qlisten .w{fill:none;stroke:#ffe27a;stroke-width:6;stroke-linecap:round;animation:wv 1.1s ease-in-out infinite}
.qlisten .w2{animation-delay:.18s}.qlisten .w3{animation-delay:.36s}
.qbig{font-size:clamp(24px,7.6vw,32px);font-weight:700;color:#5a1fb0;margin:6px 0;line-height:1.25;animation:pop .5s both}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v62', 'mb-v63')
open('sw.js', 'w').write(w)

import json
p = 'admin/status.json'; d = json.load(open(p, encoding='utf-8'))
for x in d['checklist']:
    if x['t'].startswith('Word illustrations'): x['n'] = '48 of 259 done (sheets W1-W12), 4 per sheet'
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
