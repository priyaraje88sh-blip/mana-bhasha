"""Generate all Telugu audio with the chosen voice (Gemini TTS "Vindemiatrix", model gemini-3.8-flash-tts).
Resumable: re-run any time; it skips clips that already exist and stops cleanly when the daily free quota ends.
Every clip must be heard and approved by a fluent Telugu speaker before launch (Rule 1)."""
import json, hashlib, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio_batch as A

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "audio", "te"); MAP = os.path.join(OUT, "map.json")
TEACH = "Speak in Telugu like a warm, caring, clear Telugu school teacher teaching a young child. Pronounce every syllable crisply and correctly, slightly slow, with friendly intonation."
CONV = "Speak in Telugu in a natural, friendly, conversational tone, clearly and a little slowly, like a family member talking to a child."
CHEER = "Speak in Telugu in a cheerful, encouraging, expressive voice, like a teacher praising and encouraging a child."
LULLABY = "Sing this traditional Telugu lullaby in a soft, sweet, melodious sing-song voice, as one flowing verse, like a loving grandmother singing to a child."
WARN = "Speak in Telugu sternly and firmly, like a strict teacher correcting a mistake in class: short, sharp and serious, but not shouting and not cruel."
PADYAM = "Recite each classical Telugu padyam in the traditional melodic poetic chanting style, rhythmic and clear, as one continuous verse."
PLAN = [  # group, style, batch size, pause seconds, min silence to cut on  (order = most useful first)
    ("phrases", CHEER, 8, 3, 1.2), ("warn", WARN, 8, 3, 1.2), ("letters", TEACH, 8, 3, 1.2), ("sentences", CONV, 8, 3, 1.2),
    ("words", TEACH, 8, 3, 1.2), ("gunin", TEACH, 8, 3, 1.2), ("lullaby", LULLABY, 1, 3, 1.2), ("padyam", PADYAM, 3, 5, 2.5)]

MODELS = ["gemini-3.8-flash-tts"]   # ONLY the model the owner approved (Vindemiatrix S4); never mix models
MAX_REQ = int(os.environ.get("MB_MAX_REQ", "9")); reqs = [0]   # free tier is ~10 requests/day; stay under it
EXHAUSTED = set()

def call(items, style, pause, min_sil):
    if reqs[0] >= MAX_REQ: return "QUOTA", 0
    reqs[0] += 1
    for m in MODELS:
        if m in EXHAUSTED: continue
        chunks, got = A.run(items, style, model=m, pause=pause, min_sil=min_sil)
        if chunks == "QUOTA":
            print("  model out of quota:", m); EXHAUSTED.add(m); continue
        return chunks, got           # chunks may be None (failure / split mismatch) -> caller bisects
    return "QUOTA", 0

def load_map(): return json.load(open(MAP, encoding="utf-8")) if os.path.exists(MAP) else {}
def save_map(m): json.dump(m, open(MAP, "w", encoding="utf-8"), ensure_ascii=False, indent=0)

def save_clip(pcm, key, m):
    from clean_clip import clean_pcm16
    pcm = clean_pcm16(pcm)   # removes stray crackle / intro bursts left by the model at clip edges
    fid = hashlib.sha1(key.encode()).hexdigest()[:12] + ".mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                    "-af", "highpass=f=60,loudnorm=I=-17:TP=-2,apad=pad_dur=0.12", "-b:a", "64k", os.path.join(OUT, fid)], input=pcm, check=True)
    m[key] = fid; save_map(m)

def do_batch(items, style, pause, min_sil, m):
    """items: [{key,text}]. Returns 'quota' or 'ok'. Bisects when the silence split does not match."""
    chunks, got = call([i["text"] for i in items], style, pause, min_sil)
    if chunks == "QUOTA": return "quota"
    if chunks is None or got != len(items):
        print(f"  split not clear for {len(items)} items (got {got}); raw audio kept in /tmp/mb_raw", flush=True)
        if got != 0 and len(items) > 3 and chunks is not None: print("  -> bisecting (costs quota)", flush=True)
        if len(items) <= 3: print("  skipped (split mismatch):", [i["key"] for i in items]); return "ok"
        h = len(items) // 2; time.sleep(20)
        return _two(items[:h], items[h:], style, pause, min_sil, m)
    for it, c in zip(items, chunks): save_clip(c, it["key"], m)
    print("  saved", len(items)); return "ok"

def _two(a, b, style, pause, min_sil, m):
    if do_batch(a, style, pause, min_sil, m) == "quota": return "quota"
    time.sleep(20)
    return do_batch(b, style, pause, min_sil, m)

def main():
    os.makedirs(OUT, exist_ok=True)
    items = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "export_items.js")]))
    m = load_map()
    for free_pass in (True, False):   # free-lesson clips first, then the rest
      for group, style, size, pause, min_sil in PLAN:
        todo = [i for i in items[group] if bool(i.get("free")) == free_pass and not (i["key"] in m and os.path.exists(os.path.join(OUT, m[i["key"]])))]
        print(f"{group} free={free_pass}: {len(todo)} to do")
        for k in range(0, len(todo), size):
            if do_batch(todo[k:k + size], style, pause, min_sil, m) == "quota":
                print("QUOTA — stopping. Re-run later."); return
            time.sleep(20)
    print("ALL DONE", len(m), "clips")
if __name__ == "__main__": main()
