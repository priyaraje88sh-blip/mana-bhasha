# Mana Bhasha — Premium redesign: feasibility report (honest version)

## 1. What we have
Static PWA: vanilla JS (js/app.js ~530 lines + 3 content files), one CSS file (~300 lines), service worker, no build step, no framework. Page weight is tiny (js 124 KB, css 32 KB). Hosted on Cloudflare Pages. Playwright + Chromium are installed in my environment, so I can run the real app and take real screenshots.

## 2. Can the stack deliver the quality? YES — with one condition
Candy-Crush-class look = (a) layout, glossy buttons, shadows, animation, state, audio  (b) painted artwork.
- (a) I do fully in code (HTML/CSS/SVG/Canvas/Web Animations). Already started: purple theme v2 is live.
- (b) I cannot paint 3D-quality illustrations. I have no image generator. Hand-made SVG/emoji from me will look "artificial" — exactly what the owner rejected. So (b) must come from ChatGPT as separate transparent images (see ASSET_MANIFEST.md).
No engine, framework or migration is needed. Do NOT switch to Unity/Flutter/React: costs weeks, zero gain for this look.

## 3. What I can build directly in code
Home map layout, curved golden path (SVG), glossy chips/buttons, cream cards, progress bars, star/medal/lock states, speech bubbles, tactile press animation, sound-wave bars on the speaker, letter highlight while speaking, confetti/sparkles (CSS/Canvas), chest-open and unlock animations (sprite swap + CSS), screen transitions, reduced-motion + sound toggles, parent dashboard (accuracy/letters learned from localStorage — no data leaves the device), haptics via navigator.vibrate.
## 4. What needs ChatGPT artwork
Mascot (9 poses), background, 11 world islands, ~270 word illustrations (start with 40), reward set (chest, trophy, medals, stars, crown), speaker button, certificate frame. All listed with prompts in ASSET_MANIFEST.md.

## 5. Tools (only what is truly needed)
| Tool | Needed? | Cost | Notes |
|---|---|---|---|
| Playwright (installed) | Essential | Free | real screenshots/tests, I run it |
| cwebp / Pillow image tools (here) | Essential | Free | I convert PNG->WebP, resize, cut transparent backgrounds |
| Noto Sans Telugu (already bundled, OFL) | Essential | Free | done |
| ChatGPT image generation | Essential | owner's plan | for artwork; free plan has daily limits -> assets arrive over days |
| Rive / Lottie | NOT needed | - | CSS sprite swaps are lighter on cheap phones |
| Figma / Figma MCP | Not needed | - | no designer handoff; references are PNG |
| Blender | Not needed | - | ChatGPT already outputs 2.5D look |
| Android Studio | Not needed | - | PWA; I test with Playwright phone emulation (Pixel 7 + small 360x640) |
| Claude Design | Unknown | - | I cannot see it in this environment; do not rely on it |
I make no purchase and activate nothing paid.
Real-device Moto G45 testing: I cannot. Owner opens the live link and reports; I emulate throttled CPU in Playwright meanwhile.

## 6. Performance budget (cheap Android)
Home screen total images <= 600 KB WebP; each world island <= 40 KB, mascot pose <= 50 KB, word illustration <= 25 KB (lazy-loaded per lesson, cached by service worker), background <= 150 KB. Animations only transform/opacity (GPU). One audio element at a time (already prevents overlap).

## 7. Limits stated plainly
- Artwork consistency depends on ChatGPT: always attach the 3 reference images + the style prefix.
- Reference screens contain wrong/duplicated Telugu letters (e.g. repeated "ఉ ఋ"): I never copy their text; all text comes from our data.
- Voice (audio) is a separate open issue: Gemini billing failed; free-quota batch generation continues after sample approval.

## 8. Plan / order
1. Owner generates assets in priority order (P1 first). 2. I integrate each as it arrives (drop into /art, WebP, manifest-driven loader with graceful fallback to the current theme so nothing breaks while assets are missing). 3. Screenshot, compare to references, iterate. 4. Lessons/modules/test screens. 5. Parent dashboard + rewards.
Launch gate unchanged: Dec 8 target; if art is late, we launch with theme v2 and upgrade art later (app updates instantly).
