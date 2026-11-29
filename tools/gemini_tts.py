"""Gemini TTS helper (the user authorised using the connected Gemini key for this audio, 2026-11-29).
The proxy injects the real key; we send a dummy header. Free tier: ~10 requests/day, so we pack many clips per request."""
import json, base64, subprocess, sys, time, urllib.request, urllib.error

URL = "https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"
STYLE = ("Speak in Telugu like a warm, caring, clear Telugu school teacher teaching a young child. "
         "Pronounce every syllable crisply and correctly, slightly slow, with natural friendly intonation. ")

def tts(text, voice="Kore", model="gemini-2.5-flash-preview-tts", style=STYLE, tries=3):
    body = {"contents": [{"parts": [{"text": style + text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    for k in range(tries):
        try:
            req = urllib.request.Request(URL.format(m=model), json.dumps(body).encode(),
                                         {"Content-Type": "application/json", "x-goog-api-key": "dummy"})
            d = json.load(urllib.request.urlopen(req, timeout=300))
            return base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:300]
            print("HTTP", e.code, msg, file=sys.stderr)
            if e.code == 429: return "QUOTA"          # daily quota — stop, don't hammer
            time.sleep(8 * (k + 1))
        except Exception as e:
            print("err", repr(e), file=sys.stderr); time.sleep(8 * (k + 1))
    return None

def pcm_to_mp3(pcm, out, fx="highpass=f=60,loudnorm=I=-16:TP=-1.5"):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                    "-af", fx, "-b:a", "96k", out], input=pcm, check=True)
