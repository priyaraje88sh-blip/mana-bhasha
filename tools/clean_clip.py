"""Removes the stray crackle/'intro' bursts that the TTS model leaves at the start/end of a batch-cut clip.
Rule: find speech segments (25 ms RMS windows, gaps < 0.3 s merged); a short segment (< 0.45 s) that sits AFTER a >= 0.3 s silence at the
very end (or BEFORE one at the very start) is not speech of this clip -> cut it. Then 12 ms fades."""
import numpy as np

SR = 24000

def _segments(x, thr=0.02, win=600, merge=0.15):
    n = len(x) // win
    act = [float(np.sqrt((x[i * win:(i + 1) * win] ** 2).mean())) > thr for i in range(n)]
    segs = []; s = None
    for i, a in enumerate(act + [False]):
        if a and s is None: s = i
        if not a and s is not None: segs.append([s * win, i * win]); s = None
    out = []
    for a, b in segs:
        if out and (a - out[-1][1]) / SR < merge: out[-1][1] = b
        else: out.append([a, b])
    return out

def clean(x):
    """x: float32 mono 24 kHz in [-1,1]. returns (cleaned, changed)"""
    segs = _segments(x)
    changed = False
    def noisy(sg):   # stray bursts are full-scale static: many huge sample-to-sample jumps; real speech has none
        return int((np.abs(np.diff(x[sg[0]:sg[1]])) > 0.5).sum()) >= 15
    while len(segs) >= 2 and (segs[-1][1] - segs[-1][0]) / SR < 0.6 and (segs[-1][0] - segs[-2][1]) / SR >= 0.25 and noisy(segs[-1]):
        segs.pop(); changed = True
    while len(segs) >= 2 and (segs[0][1] - segs[0][0]) / SR < 0.6 and (segs[1][0] - segs[0][1]) / SR >= 0.25 and noisy(segs[0]):
        segs.pop(0); changed = True
    if not segs: return x, False
    a = max(0, segs[0][0] - int(0.06 * SR)); b = min(len(x), segs[-1][1] + int(0.10 * SR))
    y = x[a:b].copy(); f = int(0.012 * SR)
    if len(y) > 2 * f:
        y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y, changed or (a > 0 or b < len(x))

def clean_pcm16(pcm: bytes) -> bytes:
    x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    y, _ = clean(x)
    return (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()
