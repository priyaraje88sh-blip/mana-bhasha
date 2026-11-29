// Prints every clip the app can speak, grouped by how it should sound. Used by gen_audio.py
const fs = require("fs");
eval(fs.readFileSync(__dirname + "/../js/content-te.js", "utf8") + ";globalThis.TE=TE;globalThis.G=gunintham;globalThis.PH=PHRASES");
const out = { letters: [], gunin: [], words: [], sentences: [], phrases: [], lullaby: [], padyam: [] };
const add = (g, key, text) => { if (!out[g].some(x => x.key === key)) out[g].push({ key, text }); };
for (const w of TE.worlds) for (const l of w.lessons) {
  if (l.type === "letters") l.items.forEach(i => add("letters", i.w ? i.t + ". " + i.w : i.t, i.w ? `${i.t}… ${i.w}.` : `${i.t}… ${i.t}.`));
  if (l.type === "trace") l.items.forEach(t => add("letters", t, `${t}… ${t}.`));
  if (l.type === "gunintham") G(l.base).forEach(r => add("gunin", r.t, `${r.t}… ${r.t}.`));
  if (l.type === "words") l.items.forEach(i => add("words", i.t, `${i.t}.`));
  if (l.type === "sentences" || l.type === "story") l.items.forEach(i => add("sentences", i.t, i.t));
  if (l.type === "poem") add(l.id === "s1" ? "lullaby" : "padyam", l.lines.join(". "), l.lines.join("\n"));
}
Object.values(PH).flat().forEach(t => add("phrases", t, t));
console.log(JSON.stringify(out));
