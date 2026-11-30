"""Glass brand widget (separate letter tiles), no second moon, no tips cards on lesson/home."""
import re
h = open('index.html', encoding='utf-8').read()
i = h.index('<div class="brand" id="brand">'); j = h.index('</div>', i) + 6
brand = '''<div class="brand" id="brand"><span class="glass"><span class="tiles te" aria-label="మన భాష"><b>మ</b><b>న</b><b class="sp"></b><b>భా</b><b>ష</b></span><small>Telugu · more languages soon</small></span><img class="bowl" src="art/mascot/mascot_idle.webp" alt=""></div>'''
h = h[:i] + brand + h[j:]
open('index.html', 'w', encoding='utf-8').write(h)

a = open('js/app.js', encoding='utf-8').read()
# remove "Tip for Amma & Nanna" cards (lesson + home); they live in Parent corner
a2 = re.sub(r'\n\s*<aside class="tip"><b>💡 Tip for Amma &amp; Nanna</b>.*?</aside>', '', a, flags=re.S)
print('tips removed:', a.count('<aside class="tip">') - a2.count('<aside class="tip">'))
open('js/app.js', 'w', encoding='utf-8').write(a2)
w = open('sw.js').read().replace('mb-v41', 'mb-v42')
open('sw.js', 'w').write(w)
