// CI check: the page parses and its game script compiles.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const fail = (m) => { console.error('FAIL:', m); process.exit(1); };

if (!html.startsWith('<!DOCTYPE html>')) fail('missing <!DOCTYPE html>');
if (!/<title>[^<]+<\/title>/.test(html)) fail('missing <title>');
if (!html.includes('id="c"')) fail('missing game canvas');

const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) fail('no inline game script');
scripts.forEach((code, i) => {
  try { new vm.Script(code, { filename: `inline-script-${i}.js` }); }
  catch (e) { fail(`inline script ${i} does not compile: ${e.message}`); }
});
console.log(`OK: ${scripts.length} script(s) compile, ${(html.length / 1024).toFixed(1)} KB`);
