"""One request per clip, exactly like the approved sample (voice Vindemiatrix, model gemini-3.8-flash-tts).
This keeps the voice identical for every clip (no batching, no splitting, no mixing of models).
Needs the paid tier (free tier = ~10 requests/day). Resumable; stops cleanly if quota ends.
Every clip must be heard by a fluent Telugu speaker before launch (Rule 1)."""
import json, hashlib, os, subprocess, sys, time, threading
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemini_tts import tts
import gen_audio as G   # style texts only (its main() is guarded below)

ROOT = G.ROOT; OUT = G.OUT; MAP = G.MAP
VOICE, MODEL = "Vindemiatrix", "gemini-3.8-flash-tts"
STYLE = {"letters": G.TEACH, "gunin": G.TEACH, "words": G.TEACH, "sentences": G.CONV, "phrases": G.CHEER,
         "warn": G.WARN, "lullaby": G.LULLABY, "padyam": G.PADYAM}
lock = threading.Lock(); stop = threading.Event()
# Money guard (owner rule: ask before spending; hard ceiling ₹300). Price: $9 per 1M audio tokens (to 31 Dec 2026), 25 tokens/second.
BUDGET_RS = float(os.environ.get("MB_BUDGET_RS", "100")); RS_PER_USD = 90.0
spent = {"sec": 0.0}
def cost_rs(): return spent["sec"] * 25 / 1e6 * 9 * RS_PER_USD

def one(group, it, m):
    if stop.is_set(): return
    if cost_rs() >= BUDGET_RS: stop.set(); print(f"BUDGET reached (~Rs {cost_rs():.0f}) - stopping, ask the owner", flush=True); return
    pcm = tts(STYLE[group] + " " + it["text"], voice=VOICE, model=MODEL, tries=3)
    if pcm == "QUOTA": stop.set(); print("QUOTA — stopping", flush=True); return
    if not pcm: print("  failed:", it["key"], flush=True); return
    dur = len(pcm) / 48000
    with lock: spent["sec"] += dur
    # SAFETY: the model sometimes reads the style instruction aloud. A real clip is short: reject long ones.
    if dur > 1.6 + 0.2 * len(it["text"]): print("  REJECTED (too long, instruction read aloud?):", it["key"], round(dur, 1), "s", flush=True); return
    fid = hashlib.sha1(it["key"].encode()).hexdigest()[:12] + ".mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                    "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-2,apad=pad_dur=0.1",
                    "-b:a", "64k", os.path.join(OUT, fid)], input=pcm, check=True)
    with lock:
        m[it["key"]] = fid; json.dump(m, open(MAP, "w", encoding="utf-8"), ensure_ascii=False, indent=0)

def main():
    items = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "export_items.js")]))
    m = G.load_map(); jobs = []
    for group in ["phrases", "warn", "letters", "sentences", "words", "gunin", "lullaby", "padyam"]:
        for it in items[group]:
            if not (it["key"] in m and os.path.exists(os.path.join(OUT, m[it["key"]]))): jobs.append((group, it))
    jobs.sort(key=lambda j: 0 if j[1].get("free") else 1)   # clips in the FREE lessons first: they decide whether visitors become buyers
    print(len(jobs), "clips to make", flush=True)
    with ThreadPoolExecutor(int(os.environ.get("MB_THREADS", "3"))) as ex:
        for g, it in jobs: ex.submit(one, g, it, m)
    print(f"done: {len(m)} clips in map; audio {spent['sec']:.0f}s; estimated spend Rs {cost_rs():.1f}", flush=True)

if __name__ == "__main__": main()
