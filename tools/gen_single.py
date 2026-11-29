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

def one(group, it, m):
    if stop.is_set(): return
    pcm = tts(STYLE[group] + " " + it["text"], voice=VOICE, model=MODEL, tries=3)
    if pcm == "QUOTA": stop.set(); print("QUOTA — stopping", flush=True); return
    if not pcm: print("  failed:", it["key"], flush=True); return
    fid = hashlib.sha1(it["key"].encode()).hexdigest()[:12] + ".mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                    "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-2,apad=pad_dur=0.1",
                    "-b:a", "64k", os.path.join(OUT, fid)], input=pcm, check=True)
    with lock:
        m[it["key"]] = fid; json.dump(m, open(MAP, "w", encoding="utf-8"), ensure_ascii=False, indent=0)

def main():
    items = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "export_items.js")]))
    m = G.load_map(); jobs = []
    for group in ["letters", "phrases", "warn", "sentences", "words", "gunin", "lullaby", "padyam"]:
        for it in items[group]:
            if not (it["key"] in m and os.path.exists(os.path.join(OUT, m[it["key"]]))): jobs.append((group, it))
    print(len(jobs), "clips to make", flush=True)
    with ThreadPoolExecutor(int(os.environ.get("MB_THREADS", "3"))) as ex:
        for g, it in jobs: ex.submit(one, g, it, m)
    print("done", len(m), "clips in map", flush=True)

if __name__ == "__main__": main()
