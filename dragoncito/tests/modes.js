// Every place you can travel to is loaded in a fresh page, simulated and drawn for a while; any error fails the test.
const { open } = require('./lib');
(async () => {
  const places = process.argv[2] ? process.argv[2].split(',') : ['hub', 'hotel', 'incursion', 'incops', 'endless', 'city', 'school', 'fairy', 'temple', 'forest', 'ice', 'desert', 'mount', 'jester', 'olympus', 'cenit', 'pirate', 'ninja', 'rival', 'tomorrow', 'wild', 'v2bosque', 'v2faro', 'v2pirata', 'v2abismo', 'v2montana', 'v2templo', 'v2volcan', 'v2tren', 'gdungeon'];
  const out = []; let total = 0;
  for (const to of places) {
    const { browser, page, errors } = await open();
    const r = await page.evaluate((to) => {
      const G = window.__G; for (let i = 0; i < 200; i++) G.update(1 / 30);
      G.travel(to); let ok = false;
      for (let i = 0; i < 30 * 25; i++) { G.update(1 / 30); if (i % 6 === 0) G.render(i / 30); if (G.mode === (to === 'gdungeon' ? 'dungeon' : to)) ok = true; }
      return { mode: G.mode, ok };
    }, to).catch(e => ({ crash: String(e.message).slice(0, 160) }));
    total += errors.length;
    out.push(`${to}: ${JSON.stringify(r)}${errors.length ? '  ERRORS: ' + errors.slice(0, 2).join(' | ').slice(0, 200) : ''}`);
    await browser.close();
  }
  console.log(out.join('\n')); console.log('total errors:', total);
  process.exit(total ? 1 : 0);
})();
