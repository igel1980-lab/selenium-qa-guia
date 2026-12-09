// Compila (sin ejecutar) todos los snippets de Python para asegurar que no tienen errores de sintaxis.
import { DAYS } from '../content/days.js';
import { CHEAT } from '../content/cheatsheet.js';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const dir = mkdtempSync(join(tmpdir(), 'py-'));
const snippets = [];
for (const d of DAYS) {
  d.code.forEach((c, i) => { if (!c.lang || c.lang === "python") snippets.push([`d${d.n}_code${i}`, c.py]); });
  snippets.push([`d${d.n}_solution`, d.exercise.solution]);
}
CHEAT.forEach((c, i) => snippets.push([`cheat${i}`, c.py]));

let failed = 0;
for (const [name, src] of snippets) {
  const f = join(dir, `${name}.py`);
  writeFileSync(f, src);
  try { execFileSync('python3', ['-m', 'py_compile', f], { stdio: 'pipe' }); }
  catch (e) { failed++; console.error(`✗ ${name}\n${e.stderr}`); }
}
console.log(`${snippets.length - failed}/${snippets.length} snippets compilan`);
process.exit(failed ? 1 : 0);
