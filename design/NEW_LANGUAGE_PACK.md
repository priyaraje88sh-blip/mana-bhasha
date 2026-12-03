# New-language pack (for language #2, e.g. Hindi/Tamil/Kannada) — what is reusable
Built 3 Dec 2026. The app is `const C = TE;` in js/app.js — a new language plugs in as another content object (`HI`, `TA`…) with the same shape as js/content-te.js.

## 1. Reuse AS-IS (language-neutral, already paid for with owner's time)
| What | Where | Notes |
|---|---|---|
| App engine (lessons, quizzes, tracing, parent corner, streaks, unlock, install, SW) | js/app.js, js/fx.js, css/app.css, sw.js, index.html | switch `C` to the new course; tracing needs the new script's font |
| Word pictures (language-neutral objects) | art/words/*.webp + art/words/map.json + design/word_illustrations.csv (id, telugu, ENGLISH, world, file) | add a new column (e.g. hindi) next to english → no new art for the same words |
| Backgrounds/islands/UI/mascot owl/rewards/sound FX | art/bg, art/islands, art/islands2, art/home, art/ui, art/mascot, js/fx.js | contain NO text |
| Payments + licences (Razorpay USD/INR) | functions/ | same prices unless owner changes |
| Legal pages | legal/ + tools/make_legal.py | change language names only |
| Pipelines | tools/cut_sheet.py, add_words.py (chroma-key sheets), gen_audio.py + clean_clip.py (Gemini voice), build_admin.py | |
| Tests | tests/*.e2e.js | point to new course ids |
| Image prompts + style | design/ASSET_MANIFEST.md, design/PROMPTS.md, design/WORLD_BACKGROUNDS.md, design/OTHER_WORLDS_PLAN.md | self-contained text prompts (owner never attaches reference images) |

## 2. Telugu-specific (must be rebuilt per language)
- js/content-te*.js (worlds/lessons/items; `VOWEL_SIGNS`, romanization `tr`, conjunct notes) → new content-xx.js. Lesson structure = same 11 worlds: vowels, consonants, combinations (matras), conjuncts, words, phrases, sentences, real life, read/write, songs, fluent.
- js/explain-te.js (spoken explanations) → needs a native review.
- Teacher Amma art (art/teacher, yellow/purple saree) — regional outfit may need new variants; owl is neutral.
- Fonts (fonts/) → Noto Sans <script>.
- Voice: phone SpeechSynthesis voice (lang code) first; Gemini clips optional (audio/te).
- SEO pages (telugu-*/) + sitemap; Search Console property.
- NATIVE REVIEW by a fluent speaker of the new language is mandatory before launch (rule 1).

## 3. Steps for a new language (owner does ONLY: native review + decisions)
1. Duplicate design/word_illustrations.csv → add target-language column; I translate, native speaker checks.
2. Write content-xx.js (same shape as TE) + explain-xx.js; wire `C` by language chooser (parent/onboarding).
3. Fonts + tracing glyph test (tests/trace*.e2e.js).
4. Voice check on phone; Gemini clips only if free quota allows.
5. Legal/SEO pages, sitemap, pricing page; run full test list in RESUME.md.
6. Free marketing as before (marketing/).
Time guide: content ≈ 2–3 sessions; art ≈ 0 (reuse); review ≈ owner's time.
