#!/usr/bin/env node
// Checks: index.html matches src/, the game's script parses, and no top-level name is declared twice (all src/*.js share one scope).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'src');
const files = fs.readdirSync(dir).filter(f => /\.(js|html)$/.test(f)).sort();
const built = files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
let bad = 0;
if (built !== fs.readFileSync(path.join(root, 'index.html'), 'utf8')) { console.log('✗ index.html does not match src/ (run node tools/build.js)'); bad++; } else console.log('✓ index.html matches src/');
const js = files.filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
try { new Function(js.replace(/^\(\(\) => \{/, '').replace(/\}\)\(\);\s*$/, '')); console.log('✓ the script parses'); } catch (e) { console.log('✗ syntax error: ' + e.message); bad++; }
const seen = new Map(); let dup = 0;
for (const f of files.filter(f => f.endsWith('.js'))) for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
  const m = /^  (?:async )?function\s+([A-Za-z_$][\w$]*)|^  (?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/.exec(line); if (!m) continue;
  const n = m[1] || m[2]; if (seen.has(n)) { console.log(`✗ "${n}" in ${f} was already declared in ${seen.get(n)}`); dup++; } else seen.set(n, f); }
if (dup) bad++; else console.log(`✓ no duplicate top-level names (${seen.size} names)`);
process.exit(bad ? 1 : 0);
