"""Cut a 4-picture word sheet and register it. Usage: python3 tools/add_words.py [--grid=3x2] [--key=magenta] SHEET.png "w005:ఉడుత" "w006:ఊరు" "w007:ఋషి" "w009:ఎలుక"  (TL TR BL BR)"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut_sheet import cut
args = sys.argv[1:]; grid = "2x2"; key = "green"; multi = False; keepgreen = False
while args and args[0].startswith("--"):
    if args[0].startswith("--grid="): grid = args[0][7:]
    if args[0].startswith("--key="): key = args[0][6:]
    if args[0] == "--multi": multi = True
    if args[0] == "--keepgreen": keepgreen = True
    args = args[1:]
cols, rows = map(int, grid.split("x"))
sheet, pairs = args[0], [p.split(":") for p in args[1:1 + cols * rows]]
cut(sheet, key, "art/words", 512, [p[0] for p in pairs], cols=cols, rows=rows, multi=multi, keepgreen=keepgreen)
mp = "art/words/map.json"; m = json.load(open(mp, encoding="utf-8")) if os.path.exists(mp) else {}
for fid, word in pairs: m[word] = fid + ".webp"
json.dump(m, open(mp, "w", encoding="utf-8"), ensure_ascii=False)
sw = open("sw.js").read()
for fid, _ in pairs:
    if fid + ".webp" not in sw: sw = sw.replace('"art/words/map.json",', f'"art/words/map.json", "art/words/{fid}.webp",')
open("sw.js", "w").write(sw); print(len(m), "words registered")
