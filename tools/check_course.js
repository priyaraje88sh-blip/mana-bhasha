// Automatic course check (run: node tools/check_course.js). Looks at ALL 93 lessons: empty/duplicate text, missing English, Latin letters inside Telugu text,
// broken Telugu vowel-sign order, words without a picture, spoken lines without a clip. Prints problems only.
const fs = require('fs');
eval(fs.readFileSync('js/content-te.js', 'utf8') + ';' + fs.readFileSync('js/content-te-more.js', 'utf8') + ';' + fs.readFileSync('js/content-te-more2.js', 'utf8') + ';globalThis.TE=TE;globalThis.G=gunintham;globalThis.introFor=introFor');
const wmap = JSON.parse(fs.readFileSync('art/words/map.json', 'utf8')), amap = JSON.parse(fs.readFileSync('audio/te/map.json', 'utf8'));
const probs = [], te = /[ఀ-౿]/, lat = /[A-Za-z]/; let spoken = 0, clips = 0, lessons = 0, items = 0;
for (const w of TE.worlds) for (const l of w.lessons) { lessons++; const seen = new Set(); const where = `${w.id}/${l.id} ${l.title}`;
  const its = l.type === 'trace' ? [] : l.items || (l.lines ? l.lines.map(t => ({ t })) : l.type === 'gunintham' ? G(l.base) : []);
  for (const it of its) { items++; const t = (it.t || '').trim();
    if (!t) { probs.push(`${where}: EMPTY text`); continue; }
    if (seen.has(t)) probs.push(`${where}: duplicate "${t}"`); seen.add(t);
    if (te.test(t) && lat.test(t) && l.type !== 'trace') probs.push(`${where}: Latin letters inside Telugu "${t}"`);
    if (/[ా-ౌ]{2,}/.test(t.replace(/[్]/g, ''))) probs.push(`${where}: two vowel signs in a row "${t}"`);
    if (['letters', 'words', 'sentences', 'story'].includes(l.type) && !it.en) probs.push(`${where}: no English for "${t}"`);
    if (l.type === 'words' && !wmap[it.k || t] && !it.pic) probs.push(`${where}: no picture for "${t}"`);
    spoken++; if (amap[t]) clips++; }
  if (!its.length && l.type !== 'trace') probs.push(`${where}: no items`); }
console.log(`lessons ${lessons} · items ${items} · lines with our own clip ${clips}/${spoken}`); console.log(probs.length ? probs.join('\n') : 'NO PROBLEMS FOUND');
// ---- spoken intro lines (what the teacher says before every lesson) ----
const intro = [];
for (const w of TE.worlds) for (const l of w.lessons) { if (l.type === 'trace') continue; const it = introFor(w, l), words = (it.say.match(/[ఀ-౿]+/g) || []);
  const real = words.filter(x => x.length >= 4).length;   // real words, not single letters like అ ఆ ఇ ఈ
  if (real < 3 || /[A-Za-z]/.test(it.say) || !it.shown || /^[అ-ఔ\s]+$/.test(it.shown)) console.log(`INTRO PROBLEM ${w.id}/${l.id}: "${it.say}"`); intro.push(it.say); }
console.log(`intro lines checked: ${intro.length}`);
