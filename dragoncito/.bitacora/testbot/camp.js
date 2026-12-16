const { open } = require('./lib');
const fs = require('fs');
(async () => {
  const { page, errors, browser } = await open();
  const ids = (process.argv[2] || 'city,temple').split(',');
  await page.evaluate(() => { const B = window.__bot; B.dungeon(40, 6000); });
  const res = [];
  for (const id of ids) {
    const r = await page.evaluate(id => { const B = window.__bot; return B.beat(id, { maxS: 700 }); }, id);
    res.push(r); console.log(JSON.stringify(r)); if (!r.won) { await page.evaluate(id => { const B = window.__bot; B.ensureHome(); B.G.beaten[id] = true; (B.skips = B.skips || []).push(id); }, id); console.log('SALTADO', id, r.err || ''); }
  }
  console.log('skips', JSON.stringify(await page.evaluate(() => window.__bot.skips))); console.log('helps', JSON.stringify(await page.evaluate(() => window.__bot.helps)), 'errors', errors.slice(0, 5));
  await browser.close();
})();
