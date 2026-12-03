// Shared helpers for the smoke tests: the game is loaded with a hidden hook that exposes a few internals.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const HOOK = "window.__G = { TILE, get torches() { return torches; }, travel: (...a) => travel(...a), get heroes() { return heroes; }, get arena() { return arena; }, update, render: t => render(t), get mode() { return mode; }, get dragon() { return dragon; }, get gold() { return gold; }, set gold(v) { gold = v; }, get city() { return city; }, get wave() { return wave; }, closeShop: () => closeShop(), solidAt: (x, y) => solidAt(x, y) };\n  function update(dt) {";
async function open(file, opts) {
  const html = fs.readFileSync(file || path.join(__dirname, '..', 'index.html'), 'utf8');
  if (!html.includes('function update(dt) {')) throw new Error('update() not found');
  const tmp = path.join(__dirname, '.smoke.html');
  fs.writeFileSync(tmp, html.replace('function update(dt) {', HOOK));
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 400, height: 760 }, deviceScaleFactor: (opts && opts.dsf) || 1, isMobile: true, hasTouch: true })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e.message)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + tmp);
  await page.waitForTimeout(600);
  return { browser, page, errors };
}
module.exports = { open };
