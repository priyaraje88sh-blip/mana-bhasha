"""One speaker toggle (green = speaking, soft orange = silent), no red; hide second owl in lessons; owl on the right of the board."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)

# inline SVG speaker button (state colours come from CSS)
i = a.index('const audioBtn = text =>'); j = a.index('\n', i)
a = a[:i] + '''const SPK = `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="sp" d="M22 40h14l17-14v48L36 60H22z"/><path class="w w1" d="M63 40q8 10 0 20"/><path class="w w2" d="M72 31q15 19 0 38"/><path class="w w3" d="M81 23q22 27 0 54"/></svg>`;
const audioBtn = text => text ? `<button class="audio" data-say="${esc(text)}" data-q aria-label="Listen / stop">${SPK}</button>` : "";''' + a[j:]

# toggle: tap while speaking = stop, tap again = play from the start
rep('b.onclick = e => { e.stopPropagation(); FX.pop(); speak(b.dataset.say, b); }',
    'b.onclick = e => { e.stopPropagation(); FX.pop(); if (document.body.classList.contains("speaking")) stopSpeech(); else speak(b.dataset.say, b); }')

# body.speaking mirrors the talking state
rep('function setTalk(on) {\n', 'function setTalk(on) {\n  document.body.classList.toggle("speaking", !!on);\n')

# hide the logo owl while the lesson owl is on the board
rep('if (!S.who) return onboarding();', 'document.body.classList.toggle("inlesson", v === "lesson");\n  if (!S.who) return onboarding();')

# English meaning directly under the Telugu word, romanization after it
open('js/app.js', 'w', encoding='utf-8').write(a)

h = open('index.html', encoding='utf-8').read()
h = h.replace('<button class="chip" id="snd" aria-label="Sound on/off">🔊</button>', '<button class="chip" id="snd" aria-label="Sound on/off" hidden>🔊</button>')
open('index.html', 'w', encoding='utf-8').write(h)
w = open('sw.js').read().replace('mb-v38', 'mb-v39')
open('sw.js', 'w').write(w)
print('ok')
