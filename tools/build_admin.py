"""Builds admin/data.json for the owner's Admin app (/admin/). Run before every commit:  python3 tools/build_admin.py
Contains NO secrets and no personal data: course counts, asset progress, checklist, change log."""
import json, os, subprocess, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

def sh(*a): return subprocess.check_output(a, text=True, cwd=ROOT)

# ---- course stats from the real content files ----
js = r"""
const fs=require('fs');eval(fs.readFileSync('js/content-te.js','utf8')+';'+fs.readFileSync('js/content-te-more.js','utf8')+';'+fs.readFileSync('js/content-te-more2.js','utf8')+';globalThis.TE=TE;globalThis.G=gunintham');
const cnt=l=>l.items?l.items.length:l.lines?l.lines.length:l.type==='gunintham'?G(l.base).length:1;
console.log(JSON.stringify(TE.worlds.map(w=>({id:w.id,te:w.te,en:w.en,free:!!w.free,lessons:w.lessons.length,items:w.lessons.reduce((s,l)=>s+cnt(l),0),titles:w.lessons.map(l=>l.title)}))));
"""
worlds = json.loads(sh("node", "-e", js))

# ---- asset progress ----
def count(d, ext=".webp"):
    p = os.path.join(ROOT, d)
    return len([f for f in os.listdir(p) if f.endswith(ext)]) if os.path.isdir(p) else 0
audio = 0
mp = os.path.join(ROOT, "audio/te/map.json")
if os.path.exists(mp): audio = len(json.load(open(mp, encoding="utf-8")))
assets = [
    {"name": "Owl mascot poses", "have": count("art/mascot"), "need": 10},
    {"name": "World islands (11 + certificate)", "have": count("art/islands"), "need": 12},
    {"name": "Reward icons (star, medal, crown ...)", "have": count("art/ui"), "need": 14},
    {"name": "Backgrounds", "have": count("art/bg"), "need": 2},
    {"name": "Word illustrations", "have": count("art/words"), "need": 259},
    {"name": "Teacher voice clips (Gemini)", "have": audio, "need": 594},
]

# ---- change log (plain subjects only) ----
log = []
for line in sh("git", "log", "-40", "--pretty=%ad|%s", "--date=format:%d %b %H:%M").splitlines():
    d, s = line.split("|", 1); log.append({"d": d, "s": s})

status = json.load(open(os.path.join(ROOT, "admin/status.json"), encoding="utf-8"))
out = {"built": datetime.datetime.now(datetime.timezone.utc).strftime("%d %b %Y %H:%M UTC"), "worlds": worlds,
       "totals": {"worlds": len(worlds), "lessons": sum(w["lessons"] for w in worlds), "items": sum(w["items"] for w in worlds)},
       "assets": assets, "log": log, "status": status}
json.dump(out, open(os.path.join(ROOT, "admin/data.json"), "w", encoding="utf-8"), ensure_ascii=False)
print("admin/data.json", out["totals"], len(log), "commits")
