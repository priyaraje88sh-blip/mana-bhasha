"""Teacher Amma changes outfit per world / day. Outfit 0 = original purple saree (has lip-sync frames); others are static + sway."""
a = open('js/app.js', encoding='utf-8').read()
def rep(old, new, all_=False):
    global a
    assert old in a, old[:80]
    a = a.replace(old, new) if all_ else a.replace(old, new, 1)

# helper
rep('const qpic = word =>', '''const OUTFITS = ["idle", "o1", "o2", "o3", "o4", "o5", "o6"];   // idle = purple saree (talking frames exist)
const outfitFor = key => { const i = typeof key === "number" ? key : Math.max(0, C.worlds.findIndex(w => w.id === key)); return OUTFITS[i % OUTFITS.length]; };
const teachTag = (outfit, id, cls) => `<img class="teach ${cls || ""}" id="${id}" data-talk data-lip="teacher" ${outfit === "idle" ? "" : "data-nolip"} data-outfit="${outfit}" src="art/teacher/${outfit}.webp" alt="">`;
const qpic = word =>''')

# welcome: outfit by day
rep('<img class="teach wteach" id="wt" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt="">', '${teachTag(outfitFor(new Date().getDate() % 7), "wt", "wteach")}')
# lesson
rep('<img class="teach" id="teach" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt="">', '${teachTag(outfitFor(w.id), "teach")}')
# quiz
rep('<img class="teach" id="qteach" data-talk data-lip="teacher" src="art/teacher/idle.webp" alt="">', '${teachTag(outfitFor(w.id), "qteach")}')
# mood: only swap the default outfit's poses
rep('pose($("#qteach"), `art/teacher/${e === "cheer" ? "happy" : "idle"}.webp`);', 'if (!$("#qteach").dataset.nolip) pose($("#qteach"), `art/teacher/${e === "cheer" ? "happy" : "idle"}.webp`);')
rep('setTimeout(() => { pose($("#qowl"), "art/mascot/happy.webp"); pose($("#qteach"), "art/teacher/idle.webp"); }, 1400);', 'setTimeout(() => { pose($("#qowl"), "art/mascot/happy.webp"); if (!$("#qteach").dataset.nolip) pose($("#qteach"), "art/teacher/idle.webp"); }, 1400);')
# lip-sync: skip outfits without talking frames
rep('const owls = [...document.querySelectorAll("img[data-talk]")].filter(o => o.tagName === "IMG");', 'const owls = [...document.querySelectorAll("img[data-talk]")].filter(o => o.tagName === "IMG" && !o.hasAttribute("data-nolip"));')
open('js/app.js', 'w', encoding='utf-8').write(a)

w = open('sw.js').read().replace('mb-v85', 'mb-v86')
w = w.replace('"art/teacher/idle.webp",', '"art/teacher/idle.webp", ' + ', '.join(f'"art/teacher/o{i}.webp"' for i in range(1, 7)) + ',')
open('sw.js', 'w').write(w)
print('ok')
