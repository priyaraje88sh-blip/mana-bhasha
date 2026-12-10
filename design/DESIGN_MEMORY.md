# మన భాష — DESIGN MEMORY (one place; read this + RESUME.md first)
Short on purpose. Chat history may be deleted at any time; everything we decided about design lives HERE and in the repo.

## 1. How the app looks (final, 10 Dec 2026)
- **Home** = the owner's ChatGPT picture `art/home/home_main.webp` (941x1672): wooden "మన భాష" sign, globe + landmarks, elephant pilot / panda / fox / peacock reading a magic book, 11 world tiles, progress pill, red Continue button, bottom nav (Unlock · Path · Voice · Parents · About).
  - Invisible buttons sit on top (`HOME_TILES` + `welcome()` in `js/app.js`, coordinates in picture pixels). Padlocks are part of the picture; for open worlds a green ▶ (or ⭐ when passed) badge is drawn over them. Progress text is a live overlay on the pill.
  - Picture is anchored to the TOP of the screen, backdrop = sky→grass gradient, dark green below (matches picture's bottom edge). Legal links under it (Razorpay needs them).
  - 5 taps on the wooden sign = owner Admin on/off (⚙ Admin button then appears, only for owner).
  - NO teacher photo/video on home, NO "who is learning" screen (child mode is the default; Parent corner switches to grown-up mode).
- **Lesson / quiz** = a classroom board (`art/bg/board.webp`) with the teacher beside it and owl Chitti on the board's corner. Page text auto-shrinks to stay inside the board (`fitPage`). Each world has its own scenery (`art/bg/world_<id>.webp`) and island (`art/islands2/<id>.webp`).
- **Teacher = "శారద టీచర్" (Sarada Teacher)**, purple saree; 6 outfits (`art/teacher/o1..o6`, `idle` = purple saree with talking frames `speak_a/b`). The Flow video `art/video/sarada_intro.mp4` exists but is DISABLED (`USE_VIDEO=false`): it played silently on some phones. Still image + voice only.
- **Owl guide = "చిట్టి" (Chitti)**, purple owl with graduation cap (`art/mascot/*`).
- Word pictures: 251 webp in `art/words` (+`map.json`), made from ChatGPT sheets (`design/sheets/`) cut with `tools/cut_sheet.py` / `tools/add_words.py` (magenta chroma-key).
- Fonts: Noto Sans Telugu. Colours: royal purple + gold, per-world accent `--c`.

## 2. How we made the art (repeat this for new languages)
1. Prompts live in `design/PROMPTS.md`, `design/ASSET_MANIFEST.md`, `design/sheets/prompts.html` (+`gen.py`, `sheets.json`). Style prefix = soft glossy 3D cartoon, no text inside images (all text is code, so scripts are always right).
2. Owner generates in ChatGPT (flat magenta/green background for cut-outs) and sends the PNG here; I cut + convert to webp and wire it in.
3. New-language kit: `design/NEW_LANGUAGE_PACK.md`, `design/OTHER_WORLDS_PLAN.md`. Reuse: board, owl, teacher poses, island art, home picture layout (re-draw only the tile titles + sign).

## 3. Voice (decisions)
- Telugu voice: phone voice first (rate .82, single words .7); our own Gemini clips (`audio/te/*.mp3`, map in `audio/te/map.json`) are used ONLY when the phone has no Telugu voice. Voice = Gemini TTS "Vindemiatrix" (`tools/gen_audio.py`), free daily quota job at 13:40 IST (~3-4 clips/day; ~109 of ~594 on 10 Dec).
- Months respelling table `SAYFIX` = only ఆశ్వయుజం→ఆశ్వీజం (owner chose originals for the rest in the Voice Lab).
- She speaks ONLY what is on screen; world intro once per visit; ONE natural repeat after 12-14 s of real silence; tapping any play button cancels repeats on that screen; never repeats on song pages (`idleRepeat`).
- English lines: best en-US voice, `cleanEn`.

## 4. Money / plans
- Plans in `functions/_lib.js`: yearly $99 (₹3,999), monthly $12.99 (₹499). Razorpay: International Payments enabled, manabhasha.com verified 7 Dec. Owner money page = /admin → Show money.

## 5. Tests = how we check (run before every release)
`tools/check_course.js` (text/pictures/intros) · `tests/rapid` · `repeat` (repeat rules) · `nav` (home hotspots, 6 sizes) · `fit` (every lesson page inside the board, 4 sizes; needs `python3 -m http.server 8777`) · `sweep` (110 questions) · `voice`. Bump `sw.js` VERSION on every release. Main auto-deploys on Cloudflare Pages.
