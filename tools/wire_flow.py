"""Teacher flow: she repeats on her own (lesson idle, test idle, after a wrong answer), so the speaker button is rarely needed.
Frog sits exactly on the button on every screen."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:90]
    a = a.replace(old, new, 1)

# --- helper: the teacher repeats if the child does nothing (touch resets the timer) ---
rep('const frogReady = () =>', '''let lastTouch = Date.now(); addEventListener("pointerdown", () => { lastTouch = Date.now(); }, true);
// repeat `fn` after the child has been idle: first after d1 ms, then once more after d2 ms (stops on any screen change)
function idleRepeat(my, fn, d1 = 9000, d2 = 12000) {
  let n = 0;
  const tick = d => setTimeout(() => {
    if (my !== tok) return;
    if (document.body.classList.contains("speaking") || Date.now() - lastTouch < d - 1500) return tick(2500);   // still talking or the child just touched something
    fn(); if (++n < 2) tick(d2);
  }, d);
  const stop = () => { n = 99; };
  return tick(d1), stop;
}
const frogReady = () =>''')

# --- lesson: repeat the page's word when idle (after speech ended) ---
rep('{ const nx = document.querySelector(".nxt"); if (nx) nx.classList.remove("ready"); whenSpoken(my, frogReady, pages[i].say ? 4500 : 900); }',
    '{ const nx = document.querySelector(".nxt"); if (nx) nx.classList.remove("ready"); whenSpoken(my, () => { frogReady(); if (pages[i].say) idleRepeat(my, () => speak(pages[i].say), 9000, 12000); }, pages[i].say ? 4500 : 900); }')

# --- quiz: wrong answer -> scold, pause, then the teacher asks the question again by herself; idle repeats too ---
rep('$("#combo").textContent = ""; speak(pick(PHRASES.warn)); }', '$("#combo").textContent = ""; speak(pick(PHRASES.warn), null, () => setTimeout(() => { if (myq === tok) playQ(); }, 1200)); }')
rep('setTimeout(() => { if (myq === tok) playQ(); }, 500);', 'setTimeout(() => { if (myq === tok) playQ(); }, 500);\n    whenSpoken(myq, () => idleRepeat(myq, playQ, 10000, 12000), 5000);')
open('js/app.js', 'w', encoding='utf-8').write(a)

c = open('css/app.css', encoding='utf-8').read()
c += '''
/* frog always sits right on the top edge of its button (any screen) */
.nxt{display:inline-flex!important;align-items:flex-end;vertical-align:top;position:relative}
.nxt .btn{margin:0!important}
.nxt .frog{bottom:calc(100% - 6px)!important;top:auto!important;right:10px!important;left:auto!important}
.nxt.big .frog{bottom:calc(100% - 8px)!important}
'''
open('css/app.css', 'w', encoding='utf-8').write(c)
w = open('sw.js').read().replace('mb-v128', 'mb-v129')
open('sw.js', 'w').write(w)
print('ok')
