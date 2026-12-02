// Which spoken texts of the app have a teacher clip? (coverage) and does the clip file exist? Prints the % for lessons.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const items = JSON.parse(require('child_process').execSync('node tools/export_items.js', { cwd: ROOT }).toString());
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio/te/map.json'), 'utf8'));
let all = 0, have = 0, free = 0, freeHave = 0, missingFile = 0;
for (const g of Object.keys(items)) for (const it of items[g]) { all++; const ok = !!map[it.key]; if (ok) { have++; if (!fs.existsSync(path.join(ROOT, 'audio/te', map[it.key]))) missingFile++; } if (it.free) { free++; if (ok) freeHave++; } }
console.log(`teacher clips: ${have}/${all} (${Math.round(100 * have / all)}%) | free-lesson clips ${freeHave}/${free} | clips whose file is missing: ${missingFile}`);
