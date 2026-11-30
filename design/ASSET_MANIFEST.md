# Mana Bhasha — Asset manifest for ChatGPT (image generation)

## HOW TO USE (read once)
1. In ChatGPT, start a NEW chat per group. Attach the 3 reference images (home / world / letter screens) EVERY time.
2. Paste the STYLE PREFIX, then the asset prompt.
3. Ask for ONE asset per image, exactly the size given. If the background must be transparent and ChatGPT gives a checkerboard/white, ask: "same image on a pure flat #00FF00 green background" — I will cut it out cleanly myself.
4. NEVER put any text, letters or numbers inside the images (I add all text in code so Telugu is always correct).
5. Save with the exact file name, send to me in this chat. Order: P1 first.

## STYLE PREFIX (paste before every prompt)
"Premium casual mobile-game illustration for a children's Telugu learning app, same art style as the attached references: soft 3D-rendered cartoon look, glossy, rounded friendly shapes, rich royal-purple and violet palette with warm gold highlights, coral, emerald-green and sky-blue accents, soft ambient light, subtle sparkles, clean readable silhouette, high detail but not cluttered. Telugu/Indian cultural warmth. NO text, NO letters, NO numbers, NO watermark, NO UI elements. Original design, not copying any existing game's characters."

## MASCOT — Owl teacher "Chitti" (P1) — keep IDENTICAL design in all poses
Base description (repeat in each prompt): "the same cute purple owl teacher as the reference: big glossy brown eyes, cream belly, small orange beak, purple graduation cap with gold tassel, purple cape with gold clasp, tiny feet, standing on nothing (no branch)". Front view, full body centred, 3/4 camera slightly from above, transparent background, PNG 1024x1024 (I shrink to 512 WebP, target <=50 KB).
| ID | File | Pose / expression | Use |
|---|---|---|---|
| M01 | mascot_idle.png | calm smile, wings relaxed | default |
| M02 | mascot_wave.png | one wing waving, big smile | welcome, home |
| M03 | mascot_speak_a.png | mouth open (talking) | speaking frame A |
| M04 | mascot_speak_b.png | mouth half closed, same pose as M03 | speaking frame B (I alternate A/B = lip-sync) |
| M05 | mascot_happy.png | eyes closed in joy, cheeks up | correct answer |
| M06 | mascot_celebrate.png | both wings up, jumping, confetti-free | lesson complete |
| M07 | mascot_think.png | wing on chin, looking up | quiz question |
| M08 | mascot_encourage.png | gentle smile, wing forward "try again" | wrong answer (kind) |
| M09 | mascot_sad.png | soft disappointed eyes, slight head tilt | gentle disappointment |
| M10 | mascot_sleep.png | eyes closed, small "z" free, resting head | rest / goodbye |
Pose prompt = STYLE PREFIX + base description + pose line from the table.

## BACKGROUND (P1)
| B01 | bg_main.png | 1080x2400 (9:20), NOT transparent | whole app background, behind everything. Prompt: STYLE PREFIX + "vertical fantasy landscape, no characters: night-violet sky with soft clouds and stars at top fading to pink dusk, lush green meadow and gentle hills at bottom, a distant stone arch and waterfall at the sides, large empty calm centre so UI stays readable." Target <=150 KB WebP |
| B02 | bg_lesson.png | 1080x2400, not transparent | lesson/book screens, same world but calmer, more cream-lavender and less detail |

## WORLD ISLANDS (P1) — 640x560 PNG, transparent, floating grassy rock island seen from slightly above, empty round glossy gem-medallion on top (I place the Telugu letter on it), crown optional. Target <=40 KB WebP each. One theme colour per world (my app colour in brackets).
| ID | File | World | Gem colour / theme details |
|---|---|---|---|
| I01 | island_achulu.png | Vowels | coral-red gem, golden crown, flowers |
| I02 | island_hallulu.png | Consonants | blue gem, waterfall |
| I03 | island_gunintalu.png | Guninthalu | emerald gem, crystals |
| I04 | island_vattulu.png | Double letters | violet gem, twin stone pillars |
| I05 | island_padalu.png | Words | golden gem, small market-cart |
| I06 | island_matalu.png | Speaking | pink gem, two speech-bubble flowers |
| I07 | island_vakyalu.png | Sentences | orange gem, bridge and lantern |
| I08 | island_jeevitam.png | Real-life Telugu | teal gem, tiny house and tree |
| I09 | island_chaduvu.png | Read & Write | turquoise gem, giant open book, pencil |
| I10 | island_patalu.png | Songs & Poems | crimson gem, tambura/veena and music notes |
| I11 | island_vruttiparam.png | Fluent | purple gem, golden temple-gate, extra glow |
| I12 | island_locked.png | any locked world | same shape, grey stone gem with golden padlock (I tint) |
Also: path_dots.png 256x256 transparent — a single golden glowing path dot; trail is drawn in code.

## REWARDS & UI (P2)
| R01 | star_gold.png | 256x256 transparent | glossy gold star |
| R02 | star_empty.png | 256x256 | same star, dim grey-lavender, empty |
| R03 | chest_closed.png / R04 chest_open.png | 512x512 | wooden-gold treasure chest, closed / open with light beams (same camera) |
| R05 | medal_gold.png | 256x256 | round medal with purple ribbon, star centre, no text |
| R06 | trophy.png | 512x512 | gold trophy |
| R07 | crown.png | 256x256 | small gold crown with purple gem |
| R08 | flame.png | 256x256 | streak flame, glossy orange |
| R09 | speaker_idle.png / R10 speaker_press.png | 256x256 | round glossy BLUE button with gold rim and white speaker icon with 3 sound arcs; pressed version slightly darker, pushed down |
| R11 | check_green.png | 256x256 | green glossy circle check with gold laurel |
| R12 | lock_gold.png | 128x128 | small gold padlock |
| R13 | gift_box.png | 256x256 | purple gift box gold ribbon |
| R14 | cert_frame.png | 1600x1130, transparent centre | ornate gold-and-purple certificate border with Indian motifs, EMPTY middle |

## WORD ILLUSTRATIONS (P1 = first 40, P3 = rest) — 512x512 transparent, ONE object/scene per image, centred, same glossy 3D style, soft sticker outline, <=25 KB WebP. Full list of 259 (Telugu word, English meaning, world) is in design/word_illustrations.csv — I give ChatGPT-ready prompts per row on request ("make prompts for w001–w040"). Priority P1 example (the key reference screen): 
| W-amma | mother_child.png | 700x700 | a loving Telugu mother in a purple silk saree with jasmine flowers in hair hugging her laughing small daughter with pink flower hair clips, hearts floating, cream sticker outline, transparent |
Then: ఆవు cow, ఇల్లు house, ఈగ housefly, ఉడుత squirrel, ఊరు village, ఋషి sage, ఎలుక mouse, ఏనుగు elephant, ఐదు five fingers, ఒంటె camel, ఓడ ship, ఔషధం medicine bottle with herbs …

## PRIORITY ORDER (what I need first)
P1: M01–M10, B01, B02, I01–I03 + I12, W-amma and first 12 vowel-words.  
P2: remaining islands, R01–R14.  
P3: remaining word illustrations (a few per day is fine).
## WHEN AN ASSET IS MISSING
My code falls back to the current theme v2 look, so nothing breaks and the app can launch any day.
