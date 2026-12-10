> FIRST read design/DESIGN_MEMORY.md (how the app looks, art pipeline, voice rules, tests). It is the compact memory of all design decisions.
# RESUME — read THIS first (short). Full old history: design/archive/MEMORY_FULL_2026-12-03.md (do NOT read unless needed)
Updated 3 Dec 2026. Project = "మన భాష / Mana Bhasha" Telugu-learning PWA. Repo = this one only (Raji-video-editing, mana-pathakalu = other projects: NEVER touch, never mention in this chat).

## Owner & style
Owner is non-technical. Replies: SHORT simple Telugu, ONE step at a time, red-circle + number annotated screenshots (PIL → SendUserFile), warn about dangerous buttons, give copy-paste text in code blocks, end with "బార్డర్ దాటలేదు ✅". Do clicks/tech work myself; ask owner only for decisions/payments/his-account clicks. Test every change myself (tests/ + look at screenshots) — never "tell me if wrong". Never ask him to attach reference images (ChatGPT prompts must be self-contained text).

## 9:17 IST daily report (chat + PushNotification)
"హాయ్, అంతా బాగుంది ✅", "అంతా మన రిపోలోనే, వేరే పనులకి డిస్టర్బెన్స్ లేదు", then rules 1–7 each ✅/⚠️ honestly: 1 zero risk/legal (incl. native review) 2 premium customer experience 3 automatic income & ₹0 cost 4 no work for owner 5 free marketing by me 6/7 never touch the two other repos/chats; "బార్డర్ దాటలేదు ✅"; one step for the day.
Daily audio job trig_01EajH1ah1T1MaaEVdHtopcJ keeps running (owner said don't stop; clips unused for now since phone voice is primary; no repeated words).

## State (3 Dec 2026)
- LIVE: https://manabhasha.com (bought GoDaddy ₹1,295 incl tax, 1 yr, auto-renew OFF, renewal ₹1,699; DNS on Cloudflare Free; Pages project mana-bhasha, acct priyaraje88sh@gmail.com). Old mana-bhasha.pages.dev still works. Repo URLs/canonical/sitemap/legal switched to manabhasha.com (sw VERSION mb-v148).
- Razorpay: pages.dev Approved; manabhasha.com submitted 3 Dec ("scanning", 3-5 min). USD+INR plans in code; never press "Regenerate Key". Real USD payment never tested (accepted risk).
- Search Console: old property (pages.dev) verified + sitemap sent. DONE 3 Dec: manabhasha.com URL-prefix property verified (HTML file google987ff4263e32af80.html — NEVER delete), sitemap submitted (first status 'Couldn't fetch' = normal, recheck), home page already 'URL is on Google'. SEO needs nothing more now.
- Course: 11 worlds, 93 lessons, 598 items (owner-approved). Word art 139/~259 done (next ChatGPT sheet after W27; W28 animals prompt given: rabbit, bear, fox, snake, donkey, sheep, magenta key, 3×2). Words left ≈108: birds, vehicles, jobs, school items, verbs, opposites, seasons/months.
- Voice: phone Telugu voice (USE_CLIPS=false) + #voice help page; clips fallback exists. Parent corner done. Tests: tests/*.e2e.js (sweep, rapid, frog, frogpos, nav(6 sizes), trace, trace-check, teacher-consistency, repeat, fade-probe, voice, payments). After any layout change run sweep+rapid+nav+teacher-consistency+trace+fade-probe and LOOK at screenshots.
- Owner unlock: tap logo tiles "మ న భా ష" 5× (or ?owner=1). Admin app: /admin.
- Teacher name in UI = "Sarada Teacher" (app.js strings) done.
- SEO done by me 3 Dec: og tags + JSON-LD (Article, Breadcrumb, WebSite) on 4 SEO pages + home, sitemap lastmod. Search Console manabhasha.com verified + sitemap submitted (7 pages). Request-indexing optional (owner account click) — skipped.
- ADMIN_PIN set in Cloudflare 3 Dec (owner). Money page in /admin (functions/api/money.js, read-only, needs Cloudflare variable ADMIN_PIN set by owner). Sarada+SEO merged to main 3 Dec.
- Word art 245/259 done (3 Dec): ALL 19 sheets cut (sheet 8 added 4 Dec). 13 rare letters skipped on purpose. sw mb-v149. Note: bommala koluvu pic (w238) shows deity dolls — owner to confirm; a few purple balloons greyed by key.
- Owner work order from 4 Dec: 1 Designing, 2 Developing (more languages: Hindi etc. for US kids), 3 Advertising (daily, I tell owner what to do), 4 Money (report from /admin money page daily), 5 Complaints, 6 Rules. Remind daily where each stands.
- Teacher video (Flow, with her Telugu voice) = art/video/sarada_intro.mp4, tap teacher on home plays it (canvas magenta key, works on iPhone). 4 Dec.
- Fixed 3 Dec: first-run screen (onboarding) body classes.

## Pending (owner decisions/to do)
1. DONE: Search Console + sitemap.
2. DONE: Sarada Teacher in UI strings.
3. Word art sheets one by one (ChatGPT, magenta/green key, tools/cut_sheet.py / add_words.py).
4. Native review by owner: js/explain-te.js, 4 SEO pages, any new content (rule 1).
5. Later: double the course (weekly batches after review), intro video for Amma (check free app watermark/commercial licence), AI teacher (needs owner's cost OK + API key + child-safety), Play Store (not now), per-world intro scenes, parent tracking done.
6. Marketing: free only (marketing/PLAN.md, FREE_LAUNCH_KIT.md); ads only with owner's approval/money; owner/wife must do actual posting.
7. Language #2 → see design/NEW_LANGUAGE_PACK.md.

## Context hygiene
This chat reached 83% of 1M context (MCP tools ~70k fixed). Start a NEW chat for new work; first message: "RESUME.md చదివి కొనసాగించు". Keep screenshots few.

## How to work (same as the old chat)
I CAN do everything in this repo + tests + screenshots. Cloudflare/GoDaddy/Razorpay/Search Console are the owner's logged-in accounts: guide him with annotated screenshots (he clicks). Do NOT say 'I can't do SEO' — SEO/domain/Search Console are finished; only monitoring remains.

## Word sheets plan (3 Dec, owner doing in ChatGPT, delivers 4 Dec)
113 words (13 rare letters w008,016,021,025,026,028,030,031,033,047,050,051,052 skipped) = 19 sheets, 3x2, magenta key. Prompts: design/sheets/sheets.json (+ owner page, artifact "బొమ్మల ప్రాంప్ట్‌లు (19)"). Sheet N ids in order TL,TM,TR,BL,BM,BR. Cut: python3 tools/add_words.py --grid=3x2 --key=magenta SHEET.png "id:తెలుగు" ... (last sheet has 5, BR empty). LOOK at each cut (check counts for number groups, no magenta fringe).
Owner's order after that: free marketing content by me first (SEO/ads prep), then develop the course.

## Daily routine (owner's rule, 4 Dec): when owner says "హాయ్" -> give 9:17-style report + status of the 6 areas (1 Designing 2 Developing 3 Advertising 4 Money 5 Complaints 6 Rules) and pick ONE area for the day (alternate; do as much as possible myself).

## OWNER RULES (4 Dec, learn these)
- Talk SIMPLE Telugu, no official/formal words. Per area give ONE line: YES/NO (done / not done). No long lists of what I did. "Suriya movie rule": one question -> complete answer at once (counts, status, what's left, all in one message).
- Owner app = SAME as customer app (clean, locks ON). Owner only taps 5x on logo tiles -> "⚙ Admin" button appears (details + 💰 money page at /admin/). No separate confusing app; no auto-unlock (unlock only via ?owner=1 link on admin page). Done 4 Dec (sw v151, mb_admin flag).
- I must CHECK EVERYTHING myself with tools (voice timing per word length, guṇintham sounds like క్రూ, 93 lessons top-to-bottom, repeats) and FIX what I find; never hand checking back to owner. Slow is OK, neat matters.
- Every lesson/world: Teacher gives intro ("now we learn letters/vowels"), then explanation. Words are explained in English too (నమస్కారం = greeting) — the frog must not just say "press the button".
- Voice: no instructions to customers. After subscribing, phone voice used automatically; if phone has no Telugu voice -> our own clips (generate FULL course clips, 10-15 days fine, daily job). Free intro = our clips. Browsers cannot open phone settings/install voices; so clips are the fix.
- Teacher image (home, namaste) is low-res -> owner makes new one in ChatGPT with my text prompt (magenta key), later Flow video (no dialogue).
- Order: Designing, Developing (more languages for US kids), Advertising, Money, Complaints, Rules. Money/complaints: skip until income exists.
- 4 Dec later: teacher greets by herself right after the first tap (home), video 400x1048 + still = last video frame (no jump). Months quiz says "ఈ బొమ్మలో ఉన్న నెల ఏది?". SAYFIX table (js/app.js) = Telugu respelling for months the phone voice mispronounces (చైత్రం/భాద్రపదం/ఆశ్వయుజం/కార్తీకం) — owner must listen, tell me which still wrong. English lines use cleanEn (Mar–Apr -> March to April) + best en-US voice. Voice-settings button tries 3 Android intents (cannot be forced). Gemini key: owner can't pay (UPI/card fail) -> clips only via old session's free daily job (~83/594).

## 4 Dec (later) — owner decisions
- Voice Lab picks applied: only ఆశ్వయుజం→ఆశ్వీజం respelled; single words spoken at rate .7; sw network-first for js/css/html (stale cache had caused old respellings to be heard).
- GOOGLE BILLING (Gemini) NOT DONE: AI Studio keys (…QAhA, …qDUA) still "Free tier". Card rejected: Google accepts only Visa/Mastercard, owner's Indian Bank card is probably RuPay. UPI QR only verifies ₹2 autopay, no prepay step shown. Owner parked it. ADD ONE LINE TO EVERY DAILY REPORT under Developing: "Google billing అవ్వలేదు, కార్డ్ యాక్సెప్ట్ అవ్వలేదు (Visa/Mastercard కావాలి)". Never ask him to paste/send the API key (his screenshot showed one key in chat once: suggest rotating it when billing is done).
- Designing = DONE (owner). Developing = voice clips (81/~594 via free daily job) + settings button.
- New SEO page /telugu-months/ + noscript internal links on home (4 Dec). Marketing: cannot send to external orgs/parents ourselves; posts in marketing/DAY1_POSTS.md wait for Razorpay approval + native Telugu review.
- 4 Dec 11:55 VERIFIED by owner screenshot: Razorpay International Payments Enabled; pages.dev Approved; manabhasha.com STILL 'scanning your website' (says 24-48h; submitted 3 Dec). Payments on manabhasha.com may fail until Approved. Re-check 5 Dec: PD -> search 'website' -> Business website details. If still scanning after 48h (5 Dec evening) -> write Razorpay support ticket. Free marketing is OK meanwhile; no paid ads until Approved. Marketing audience = NRI Telugu parents abroad (FB groups, Pinterest, Shorts, Reddit), NOT his personal WhatsApp contacts.
- 4 Dec: teacher VIDEO disabled (USE_VIDEO=false in js/app.js): on owner's wife's phone lips moved but no sound. Now: teacher image + voice (clip or phone voice). RULE: before any go-live, list phone-compat risks to owner FIRST and choose the reliable option (image+voice over video).
- 4 Dec: HOME = owner's ChatGPT picture art/home/home_main.webp (941x1672) + invisible hotspots (HOME_TILES in js/app.js welcome()); teacher photo/video removed from home; tests/nav.e2e.js rewritten for it (17 hotspots x 6 sizes). Locks baked in picture are covered by green/star badges when a world is unlocked. 5-tap on the title sign = Admin toggle. Legal links under picture.
- 5 Dec 1:56PM IST: Razorpay support chat (agent Varun B) created TICKET 22244098 for manabhasha.com verification (stuck 'scanning' since 3 Dec). Update expected by email within 24-48h (to owner's registered email, priyaraje88sh@gmail.com likely) -> ask owner 6-7 Dec to check email / dashboard Website details. Until Approved: no paid ads; payments on manabhasha.com may fail.
- 6 Dec: idleRepeat rewritten: ONE repeat only after 12s (lesson) / 14s (quiz) of real silence, clock restarts after speech/song/touch, never on song pages or long text, any play-button tap cancels it for that screen (owner heard questions repeating after a song ended). tests/repeat.e2e.js now checks exactly-1-repeat, silent after play tap, silent on song page.
- 6 Dec: fitPage() in js/app.js shrinks any lesson page that is bigger than the board (poems like Uppu kappurambu / Vemana were cut off). tests/fit.e2e.js (needs python3 -m http.server 8777): steps through EVERY page of all lessons; run at 360x640,390x844,810x1080,1366x768 = 687 pages, 0 outside the board. Quiz boards not yet covered by this test.
- 7 Dec: Razorpay manabhasha.com VERIFIED by owner screenshot ('successfully verified'). Payments open. Real payment test still not done. Owner plan: start marketing AFTER voice is complete; extend course per daily clip quota; later other languages (Hindi/Tamil) in one app with language picker, one Razorpay.
- 10 Dec: removed the who-is-learning screen (child mode default; Parent corner toggles grown-up). World intro speech once per visit (silent on Back). Ads cost research done (see chat 10 Dec): Meta education CPC ~$1-2, so cold-ad cost per paying customer is probably $35-200 vs $99/yr plan -> test small ($5-10/day for 7-10 days) only after free channels. Voice clips 109/~594.

## FREE MARKETING ROUTINE (10 Dec) — owner approved; no paid ads (Meta account exists but no RuPay-proof; ads paused)
- Facebook: owner's own profile; posts in groups (TelugusInUSA, Telugu NRI Association London UK approved; Telugu People Group removed his post = no promo). Rule: max 3 new groups/day, same group once a week, read Group rules first. Reminder routine fires daily 11:23 IST with 3 search terms + 3 texts.
- Pinterest: owner's account, 4 pins posted (family/numbers/days/fruits). Routine Mon/Wed/Fri 11:41 IST: I make 2 new pin images (marketing/pins) + Title/Description/Link as separate copy blocks.
- Sunday 18:17 IST: weekly results check (sales, comments, removed posts).
- WhatsApp: owner skipped it for now. Never spend money without his OK. Never put his name/phone screenshots in the repo.
