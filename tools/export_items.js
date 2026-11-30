// Prints every clip the app can speak, grouped by how it should sound. Used by gen_audio.py
const fs = require("fs");
eval(fs.readFileSync(__dirname + "/../js/content-te.js", "utf8") + ";" + fs.readFileSync(__dirname + "/../js/content-te-more.js", "utf8") + ";" + fs.readFileSync(__dirname + "/../js/content-te-more2.js", "utf8") + ";globalThis.TE=TE;globalThis.G=gunintham;globalThis.PH=PHRASES");
const freeKeys = null;
const out = { letters: [], gunin: [], words: [], sentences: [], phrases: [], warn: [], lullaby: [], padyam: [] };
let curFree = false;
const add = (g, key, text) => { if (!out[g].some(x => x.key === key)) out[g].push({ key, text, free: curFree }); };
for (const w of TE.worlds) for (const l of w.lessons) {
  curFree = !!w.free || w.lessons[0] === l;
  if (l.type === "letters") l.items.forEach(i => add("letters", i.w ? i.t + ". " + i.w : i.t, i.w ? `${i.t}… ${i.w}.` : `${i.t}… ${i.t}.`));
  if (l.type === "trace") l.items.forEach(t => add("letters", t, `${t}… ${t}.`));
  if (l.type === "gunintham") G(l.base).forEach(r => add("gunin", r.t, `${r.t}… ${r.t}.`));
  if (l.type === "words") l.items.forEach(i => add("words", i.t, `${i.t}.`));
  if (l.type === "sentences" || l.type === "story") l.items.forEach(i => add("sentences", i.t, i.t));
  if (l.type === "poem") add(l.id === "s1" ? "lullaby" : "padyam", l.lines.join(". "), l.lines.join("\n"));
}
curFree = true;
Object.entries(PH).forEach(([k, v]) => [].concat(v).forEach(t => add(k === "warn" ? "warn" : "phrases", t, t)));
console.log(JSON.stringify(out));
