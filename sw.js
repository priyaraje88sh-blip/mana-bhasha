// Offline cache for Mana Bhasha. Bump VERSION on every release.
const VERSION = "mb-v53";
const CORE = ["./", "index.html", "css/app.css", "js/content-te.js", "js/content-te-more.js", "js/content-te-more2.js", "js/fx.js", "js/art.js", "js/app.js", "art/chitti.svg", "art/mascot/mascot_idle.webp", "art/mascot/speak_a.webp", "art/mascot/speak_b.webp", "art/mascot/wave.webp", "art/mascot/happy.webp", "art/mascot/celebrate.webp", "art/mascot/think.webp", "art/mascot/encourage.webp", "art/mascot/sad.webp", "art/islands/island_achulu.webp", "art/islands/island_hallulu.webp", "art/islands/island_gunintalu.webp", "art/islands/island_vattulu.webp", "art/islands/island_padalu.webp", "art/islands/island_matalu.webp", "art/islands/island_vakyalu.webp", "art/islands/island_jeevitam.webp", "art/islands/island_chaduvu.webp", "art/islands/island_patalu.webp", "art/islands/island_vruttiparam.webp", "art/islands/island_cert.webp", "art/ui/star_gold.webp", "art/ui/star_empty.webp", "art/ui/medal_gold.webp", "art/ui/crown.webp", "art/ui/chest_open.webp", "art/ui/chest_closed.webp", "art/ui/trophy.webp", "art/ui/flame.webp", "art/ui/speaker_idle.webp", "art/ui/speaker_press.webp", "art/ui/check_green.webp", "art/ui/lock_gold.webp", "art/bg/bg_main.webp", "art/bg/branch.webp", "art/bg/board.webp", "art/words/map.json", "art/words/w041.webp", "art/words/w037.webp", "art/words/w036.webp", "art/words/w034.webp", "art/words/w032.webp", "art/words/w029.webp", "art/words/w027.webp", "art/words/w024.webp", "art/words/w023.webp", "art/words/w022.webp", "art/words/w020.webp", "art/words/w019.webp", "art/words/w018.webp", "art/words/w017.webp", "art/words/w015.webp", "art/words/w014.webp", "art/words/w013.webp", "art/words/w012.webp", "art/words/w011.webp", "art/words/w010.webp", "art/words/w009.webp", "art/words/w007.webp", "art/words/w006.webp", "art/words/w005.webp", "art/words/w001.webp", "art/words/w002.webp", "art/words/w003.webp", "art/words/w004.webp", "art/teacher/idle.webp", "art/teacher/speak_a.webp", "art/teacher/speak_b.webp", "art/teacher/happy.webp",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "audio/te/map.json",
  "fonts/noto-sans-telugu-telugu-400-normal.woff2", "fonts/noto-sans-telugu-telugu-700-normal.woff2",
  "fonts/noto-sans-telugu-latin-400-normal.woff2", "fonts/noto-sans-telugu-latin-700-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Cache-first; audio files are cached the first time they are played.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
    return res;
  })));
});
