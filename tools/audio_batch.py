"""Pack many clips into one Gemini TTS request, then cut them apart on the silences between them."""
import re, subprocess, sys, os, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemini_tts import tts

VOICE = "Vindemiatrix"
MODEL = "gemini-3.8-flash-tts"
PAUSE = 3  # seconds of silence the model is told to leave between clips

def build_prompt(items, style, pause=PAUSE):
    # NOTE: keep the instruction short — long/"clever" instructions get read aloud by the model.
    return style + f" After each phrase, pause in silence for {pause} seconds.\n\n" + "\n\n".join(items)

RAW_DIR = os.environ.get("MB_RAW_DIR", "/tmp/mb_raw")

def silences(pcm, d=0.35, noise="-42dB"):
    with tempfile.NamedTemporaryFile(suffix=".raw") as f:
        f.write(pcm); f.flush()
        r = subprocess.run(["ffmpeg", "-hide_banner", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", f.name,
                            "-af", f"silencedetect=noise={noise}:d={d}", "-f", "null", "-"], capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    total = len(pcm) / 2 / 24000
    if len(ends) < len(starts): ends.append(total)       # silence runs to the end of the file
    return list(zip(starts, ends)), total

def split_pcm(pcm, n, min_sil=None):
    """Cut n clips out of one long recording. The pauses BETWEEN clips are the longest silences, so take the
    n-1 longest inner silences. Returns (chunks, n) or (None, reason) when it is not clear-cut."""
    if n == 1: return [pcm], 1
    sil, total = silences(pcm)
    lead = next((e for s, e in sil if s < 0.2), 0.0)                  # leading silence
    trail = next((s for s, e in sil if e >= total - 0.05 and s > 0.5), total)
    inner = [(s, e) for s, e in sil if s > lead + 0.15 and e < total - 0.05 and s < trail]
    if len(inner) < n - 1: return None, len(inner) + 1
    ranked = sorted((e - s for s, e in inner), reverse=True)
    if len(ranked) >= n and ranked[n - 2] < 1.3 * ranked[n - 1]: return None, -1   # ambiguous: do not guess
    cuts = sorted(sorted(inner, key=lambda x: x[1] - x[0], reverse=True)[:n - 1])
    pts = [(lead, cuts[0][0])] + [(cuts[i][1], cuts[i + 1][0]) for i in range(len(cuts) - 1)] + [(cuts[-1][1], trail)]
    out = []
    for a, b in pts:
        if b - a < 0.25: return None, -2
        a = max(0, a - 0.06); b = min(total, b + 0.15)
        out.append(pcm[int(a * 24000) * 2:int(b * 24000) * 2])
    return out, n

def run(items, style, model=MODEL, voice=VOICE, pause=PAUSE, min_sil=1.2):
    pcm = tts(build_prompt(items, style, pause), voice=voice, model=model, tries=2)
    if pcm == "QUOTA": return "QUOTA", 0
    if pcm is None: return None, 0          # other failure: caller should try a smaller batch
    try:
        os.makedirs(RAW_DIR, exist_ok=True)
        import hashlib
        open(os.path.join(RAW_DIR, hashlib.sha1(("\n".join(items) + model).encode()).hexdigest()[:12] + ".pcm"), "wb").write(pcm)
    except Exception: pass
    chunks, got = split_pcm(pcm, len(items), min_sil)
    return chunks, got
