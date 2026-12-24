// Writes edits from the dialogue editor page back into the source.
// usage: node apply.mjs <repo> <datadir> <edits.json>   edits.json: [{ id, v, base }]  (run extract.mjs first, on the same checkout)
import fs from 'fs'; import path from 'path';
const [repo, dir, file] = process.argv.slice(2); const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const lines = new Map(read(path.join(dir, 'lines.json')).map((l) => [l.id, l])); const jobs = {}; let bad = 0;
const say = (why, e) => { bad++; console.log(`SKIPPED ${e.id}: ${why}\n   ${JSON.stringify(e.v)}`); };
for (const e of read(file)) {
  const l = lines.get(e.id); if (!l) { say('no such line in the game now', e); continue; }
  if (e.base !== l.v) { say(`the game's text has changed since: ${JSON.stringify(l.v)}`, e); continue; }
  const src = (jobs[l.file] ??= { s: fs.readFileSync(path.join(repo, l.file), 'utf8'), e: [] }).s; let code;
  if (l.num) { if (!Number.isFinite(e.v)) { say('not a number', e); continue; } code = String(e.v); }
  else if (l.tok) {
    const want = Object.keys(l.tok); const have = [...e.v.matchAll(/\{([^{}]+)\}/g)].map((m) => m[1]); const odd = have.filter((h) => !(h in l.tok)); const lost = want.filter((w) => !have.includes(w));
    if (odd.length) { say(`unknown placeholder {${odd[0]}}`, e); continue; } if (lost.length) console.log(`NOTE ${e.id}: placeholder {${lost.join('}, {')}} dropped`);
    code = '`' + e.v.split(/(\{[^{}]+\})/).map((p) => (/^\{[^{}]+\}$/.test(p) ? '${' + l.tok[p.slice(1, -1)] + '}' : p.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${'))).join('') + '`';
  } else { const q = src[l.start]; code = q + e.v.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').split(q).join('\\' + q) + q; }
  jobs[l.file].e.push([l.start, l.end, code]);
}
let n = 0;
for (const [f, j] of Object.entries(jobs)) {
  // a line inside another line's placeholder is written first, so its new text must be carried into the outer one
  const es = j.e.sort((a, b) => b[0] - a[0]); const inside = es.find((x, i) => es.some((y, k) => k !== i && y[0] < x[0] && y[1] >= x[1]));
  if (inside) { console.log('NESTED edits: apply the inner ones first, extract again, then the outer ones.'); process.exitCode = 2; continue; }
  let s = j.s; for (const [a, b, c] of es) { s = s.slice(0, a) + c + s.slice(b); n++; } fs.writeFileSync(path.join(repo, f), s);
}
console.log(`${n} applied, ${bad} skipped`);
