#!/usr/bin/env node
// Runs everything: static checks, then the smoke tests.   node tests/run.js   ·   node tests/run.js modes
const { spawnSync } = require('child_process');
const path = require('path');
const root = path.join(__dirname, '..');
const TESTS = [
  ['static checks (build, duplicates, syntax)', ['tools/check.js']],
  ['modes: every place you can travel to', ['tests/modes.js']],
];
const filter = process.argv[2]; let failed = 0;
for (const [name, args] of TESTS) {
  if (filter && !name.includes(filter)) continue;
  console.log(`\n=== ${name}`);
  const r = spawnSync('node', args.map(a => path.join(root, a)), { stdio: 'inherit', cwd: root });
  if (r.status) { failed++; console.log('    FAILED'); } else console.log('    ok');
}
console.log(failed ? `\n${failed} group(s) failed` : '\nall good'); process.exit(failed ? 1 : 0);
