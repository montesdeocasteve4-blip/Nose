#!/usr/bin/env node
// Builds index.html by joining every file of src/ in name order (00_head.html first, zz_tail.html last).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'src');
const files = fs.readdirSync(dir).filter(f => /\.(js|html)$/.test(f)).sort();
const out = files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
fs.writeFileSync(path.join(root, 'index.html'), out);
console.log(`index.html built from ${files.length} files, ${out.split('\n').length - 1} lines`);
