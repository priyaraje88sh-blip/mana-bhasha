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

def split_pcm(pcm, n, min_sil=1.2):
    """Return n pcm chunks (s16le 24kHz mono) or None if the silence-split count is wrong."""
    if n == 1: return [pcm], 1
    with tempfile.NamedTemporaryFile(suffix=".raw") as f:
        f.write(pcm); f.flush()
        r = subprocess.run(["ffmpeg", "-hide_banner", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", f.name,
                            "-af", f"silencedetect=noise=-42dB:d={min_sil}", "-f", "null", "-"], capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    total = len(pcm) / 2 / 24000
    # speech segments are between silences
    bounds, cur = [], 0.0
    for s, e in zip(starts, ends):
        if s - cur > 0.15: bounds.append((cur, s))
        cur = e
    if total - cur > 0.15: bounds.append((cur, total))
    if len(bounds) != n: return None, len(bounds)
    out = []
    for a, b in bounds:
        a = max(0, a - 0.05); b = min(total, b + 0.12)
        out.append(pcm[int(a * 24000) * 2:int(b * 24000) * 2])
    return out, n

def run(items, style, model=MODEL, voice=VOICE, pause=PAUSE, min_sil=1.2):
    pcm = tts(build_prompt(items, style, pause), voice=voice, model=model, tries=2)
    if pcm == "QUOTA": return "QUOTA", 0
    if pcm is None: return None, 0          # other failure: caller should try a smaller batch
    chunks, got = split_pcm(pcm, len(items), min_sil)
    return chunks, got
