// Bot jugador: eventos de teclado reales + pasos de update rápidos. No toca el repo (copia temporal con gancho).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SRC = '/home/user/Nose/dragoncito/index.html';
const HOOK = `window.__G = { TILE, get heroes(){return heroes}, get dragon(){return dragon}, get mode(){return mode}, get wave(){return wave}, get gold(){return gold}, set gold(v){gold=v}, get up(){return up}, get state(){return state}, get calm(){return calm}, get brazier(){return brazier}, get waveActive(){return waveActive}, get city(){return city}, get cine(){return cine}, get trans(){return trans}, get arena(){return arena}, get endless(){return endless}, get beaten(){return beaten}, get minions(){return minions}, get portals(){return portals}, get spawnQueue(){return spawnQueue}, get items(){return items}, get fuel(){return fuel}, get overheat(){return overheat}, get savedWave(){return savedWave}, get shopOpen(){return shopOpen}, get topWave(){return topWave}, ROUTE, TRAVEL, isOpen: id => isOpen(id), setLevel: L => setLevel(L), travel: to => travel(to), closeShop: () => closeShop(), solidAt: (x,y)=>solidAt(x,y), update, render: t => render(t), BRAZ: () => [BRAZ_X, BRAZ_Y], BIG_PORTALS: () => (typeof BIG_PORTALS!=='undefined'?BIG_PORTALS:null), get BIG_CX(){return BIG_CX}, get bigD(){return bigD}, get checkpoint(){return checkpoint}, fromCheckpoint: () => fromCheckpoint(), get sk(){return typeof SK==='function'?1:0}, get cfg(){return cfg}, get awake(){return awake}, get minionStore(){return minionStore}, get over(){return over.style.display}, get COLS(){return COLS}, get ROWS(){return ROWS}, get hubLock(){return hubLock}, fits: (x,y,r)=>fitsAt(x,y,r) };\n  function update(dt) {`;
async function open(opts = {}) {
  let html = fs.readFileSync(SRC, 'utf8');
  if (!html.includes('function update(dt) {')) throw new Error('update() not found');
  const tmp = path.join(__dirname, '.play.html');
  fs.writeFileSync(tmp, html.replace('function update(dt) {', HOOK));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 800, height: 520 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { window.requestAnimationFrame = () => 0; const vt = []; let now = 0, seq = 0; window.setTimeout = (f, ms = 0, ...a) => { const id = ++seq; vt.push({ id, at: now + ms, f, a }); return id; }; window.clearTimeout = id => { const i = vt.findIndex(x => x.id === id); if (i >= 0) vt.splice(i, 1); }; window.__vadv = ms => { now += ms; for (;;) { const i = vt.findIndex(x => x.at <= now); if (i < 0) break; const t = vt.splice(i, 1)[0]; try { if (typeof t.f === 'function') t.f(...t.a); } catch (e) { console.error(e); } } }; });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e.message)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + tmp);
  await page.waitForTimeout(500);
  await page.addScriptTag({ path: path.join(__dirname, 'bot.js') });
  return { browser, page, errors, ctx };
}
module.exports = { open };
