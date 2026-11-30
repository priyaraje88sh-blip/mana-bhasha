"""Letters that never start a word get a 'contains' word + picture (like Telugu textbooks): field w2. Bigger board pictures."""
import re
c = open('js/content-te.js', encoding='utf-8').read()
W2 = {"ఞ": "జ్ఞానం", "ణ": "బాణం", "థ": "రథం", "ష": "వర్షం", "ళ": "కళ్ళు", "క్ష": "పక్షి", "ఝ": "ఝరి", "ఢ": "ఢమరుకం"}
n = 0
for letter, word in W2.items():
    pat = re.compile(r'(\{ t: "' + re.escape(letter) + r'", s: "[^"]*", hint: "[^"]*", )w: null,')
    c, k = pat.subn(r'\1w: null, w2: "' + word + '",', c, count=1); n += k
open('js/content-te.js', 'w', encoding='utf-8').write(c)
print('letters updated:', n)

a = open('js/app.js', encoding='utf-8').read()
def rep(old, new):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new, 1)
# lesson page: show the contained word + picture when there is no starting word
rep('${it.w ? "" : `<div class="say" style="font-size:15px;margin:6px 0">${esc(it.hint || "")}</div>`}${audioBtn(it.w ? it.t + ". " + it.w : it.t)}` });',
    '${it.w ? "" : it.w2 ? `${wpic(it.w2, "")}<div class="word te">${it.w2}</div>${trLine(it.w2)}` : `<div class="say" style="font-size:15px;margin:6px 0">${esc(it.hint || "")}</div>`}${audioBtn(it.w ? it.t + ". " + it.w : it.w2 ? it.t + ". " + it.w2 : it.t)}` });')
open('js/app.js', 'w', encoding='utf-8').write(a)

s = open('css/app.css', encoding='utf-8').read()
s += '''
/* bigger pictures on the board */
.lstage .pic.art img{height:clamp(104px,33vw,138px)!important;max-width:84%!important}
.lstage .big{font-size:clamp(26px,7.6vw,34px)!important}
.lstage .word{font-size:clamp(17px,5.2vw,21px)!important}
.lstage .en{font-size:12px!important}.lstage .tr{font-size:10px!important}
.lstage .page{gap:0!important}
.qpic img{height:clamp(120px,38vw,160px)!important;max-width:88%!important}
'''
open('css/app.css', 'w', encoding='utf-8').write(s)
w = open('sw.js').read().replace('mb-v65', 'mb-v66')
open('sw.js', 'w').write(w)
print('ok')
