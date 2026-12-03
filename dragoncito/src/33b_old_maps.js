  // ===== The older travel maps, registered like the rest (see 01b_maps.js). Their own logic still lives where it was; it moves into the map's own file when that map is redone. =====
  registerMap({ id: 'city', name: 'Castillo Valdoro', label: 'Castillo Valdoro', ico: '🏰', boss: 'Los Hermanos Cazadragones', region: 'Tierras del Dragón', level: 10, xp: 150, wave: 3,
    grid: () => CITY, paint: m => drawCityTiles(m), fights: CITY_FIGHTS, citizens: 22, greeting: 'Castillo Valdoro', onEnter: () => brIntro(), update: dt => brIntroUpdate(dt), light: () => 'rgba(14,12,40,0.42)',
    torches: () => [6.5, 13.5, 19.5, 25.5, 32.5, 38.5, 44.5, 50.5].flatMap((c, i) => [{ x: c * TILE, y: 3.6 * TILE, lit: true, t: i }, { x: (c + 1) * TILE, y: 7.6 * TILE, lit: true, t: i + .5 }]) });
  registerMap({ id: 'school', name: 'Castillo de magia', label: 'El castillo de magia', ico: '🔮', boss: 'El Mago Prodigio', region: 'Tierras del Dragón', level: 24, xp: 420, wave: 13,
    grid: () => SCHOOL, paint: m => drawSchoolTiles(m), fights: SCHOOL_FIGHTS, citizens: 14, citizenKind: 'student', citizenArea: [18, 46], greeting: 'El castillo de magia: las velas flotan solas', light: () => dragon.x < 16 * TILE ? 'rgba(20,20,50,0.18)' : 'rgba(20,10,40,0.38)',
    torches: () => [{ x: 15.4 * TILE, y: 3.3 * TILE, lit: true, t: 0 }, { x: 15.4 * TILE, y: 8.6 * TILE, lit: true, t: 1 }].concat([21.5, 28.5, 35.5, 42.5, 49.5, 56.5, 63.5].flatMap((c, i) => [{ x: c * TILE, y: 2.6 * TILE, lit: true, t: i }, { x: (c + 2) * TILE, y: 9 * TILE, lit: true, t: i + .5 }])),
    onEnter: () => vkEnter(), update: dt => vkUpdate(dt), drawGround: time => vkGround(time), drawWorld: time => cstWorld(time), drawHud: top => vkHud(top) });
  registerMap({ id: 'temple', name: 'El templo', label: 'El templo', ico: '⛩️', boss: 'El Monje Shaolin', region: 'Tierras del Dragón', level: 31, xp: 600, wave: 18,
    grid: () => TEMPLE, paint: m => drawTempleTiles(m), fights: TEMPLE_FIGHTS, citizens: 14, citizenKind: 'monk', greeting: 'El templo: llega al círculo del maestro', light: () => 'rgba(40,20,20,0.16)',
    torches: () => [7, 15, 23, 31, 39, 47, 55].flatMap((c, i) => [{ x: c * TILE, y: 3.4 * TILE, lit: true, t: i }, { x: c * TILE, y: 8.2 * TILE, lit: true, t: i + .5 }]),
    onEnter() { rocks = [{ x: 61.4 * TILE, y: 5.5 * TILE }]; } });
  registerMap({ id: 'forest', name: 'Bosque oscuro', label: 'El bosque', ico: '🌲', boss: 'La Oscuridad', region: 'Bosques y mares', level: 37, xp: 800, wave: 23,
    grid: () => FOREST, paint: m => drawForestTiles(m), fights: FOREST_FIGHTS, greeting: 'El bosque oscuro: algo te mira desde los arbustos', testStart: { x: 51, y: 5.5 }, light: () => 'rgba(4,6,12,0.66)',
    torches: () => [10, 22, 34, 46].map((c, i) => ({ x: c * TILE, y: (i % 2 ? 8.4 : 3.4) * TILE, lit: true, t: i })).concat([[59.5, 3.4], [67.5, 3.4], [59.5, 8.8], [67.5, 8.8]].map(([c, r], i) => ({ x: c * TILE, y: r * TILE, lit: false, t: i, boss: true }))),
    onEnter() { bushes = FOREST_BUSHES.map(([bx, by]) => ({ x: bx * TILE + 16, y: by * TILE + 20, heat: 0, burn: 0, done: false, ph: Math.random() * 6 })); } });
  registerMap({ id: 'ninja', name: 'Aldea ninja', label: 'Aldea ninja', ico: '🥷', boss: 'El Maestro de las Sombras', region: 'Bosques y mares', level: 44, xp: 1020, wave: 28,
    grid: () => NINJA, paint: m => drawNinjaTiles(m), fights: NINJA_FIGHTS, citizens: 16, citizenKind: 'villager', citizenArea: [6, 46], greeting: 'La aldea ninja: cuidado con las sombras', light: () => 'rgba(18,14,40,0.4)',
    torches: () => [7, 14, 21, 28, 35, 42, 49].map((c, i) => ({ x: c * TILE, y: (i % 2 ? 8.4 : 3.6) * TILE, lit: true, t: i, lantern: true })).concat([[58.5, 3.4], [58.5, 8.4], [64, 3.2], [64, 8.6]].map(([c, r], i) => ({ x: c * TILE, y: r * TILE, lit: true, t: i, lantern: true })), [{ x: 70.4 * TILE, y: 4.4 * TILE, lit: false, t: 0, lantern: true, chair: true }]),
    onEnter() { city.watch = { x: 69.5 * TILE, y: 5.6 * TILE, x0: 69.5 * TILE, y0: 5.6 * TILE, lx: 63.5 * TILE, ly: 5.6 * TILE, state: 'sit', lit: false, say: 0, line: '', t: 0, jumpH: 0 }; } });
  registerMap({ id: 'pirate', name: 'Barco pirata', label: 'Barco pirata', ico: '🏴‍☠️', boss: 'El Kraken', region: 'Bosques y mares', level: 51, xp: 1260, wave: 33,
    grid: () => PIRATE, paint: m => drawPirateTiles(m), fights: PIRATE_FIGHTS, greeting: '🏴‍☠️ El barco pirata: ¡al abordaje!', testStart: { x: 52, y: 5.5 }, bg: '#1a5687', minCamY: -4,
    light: () => `rgba(8,12,24,${Math.max(.05, .14 + (city ? (city.storm || 0) * .5 - (city.flash || 0) * .45 : 0))})`,
    torches: () => [10, 18, 26, 34, 42, 50, 58].map((c, i) => ({ x: c * TILE, y: (i % 2 ? 9.2 : 2.6) * TILE, lit: true, t: i, lantern: true })),
    onEnter() { for (const [cx, cy] of [[12, 2.7], [24, 9.2], [33, 2.7], [40, 9.2], [49, 2.7], [55, 9.2]]) { spawnHero('cannon', cx * TILE, cy * TILE); heroes[heroes.length - 1].face = 1; } city.captain = { x: 66 * TILE, y: 6 * TILE, state: 'idle', t: 0, say: 0, line: '', face: -1 }; } }); // cannons along the railings, and the captain waiting on his quarterdeck
  registerMap({ id: 'rival', name: 'La competencia', label: 'La competencia', ico: '🐲', boss: 'Ignaroth, el Dragón Ancestral', region: 'Reinos antiguos', level: 59, xp: 1520, wave: 38,
    grid: () => RIVAL, paint: m => drawRivalTiles(m), fights: RIVAL_FIGHTS, greeting: '🐲 La competencia: la guarida de otro dragón...', testStart: { x: 58.5, y: 8 }, bg: '#120c14', update: dt => updateRival(dt),
    torches: () => [4, 11, 18, 25, 32, 39, 46, 53].flatMap((c, i) => [{ x: c * TILE, y: 2.7 * TILE, lit: true, t: i }, { x: (c + 3) * TILE, y: 12.4 * TILE, lit: true, t: i + .5 }]).concat([[61, 1.6], [82, 1.6], [61, 14.2], [82, 14.2]].map(([c, r], i) => ({ x: c * TILE, y: r * TILE, lit: true, t: i }))) });
  registerMap({ id: 'ice', name: 'Tierras Heladas', label: 'Tierras Heladas', ico: '❄️', boss: 'La Doncella de las Nieves', region: 'Reinos antiguos', level: 66, xp: 1800, wave: 43,
    grid: () => ICE, paint: m => drawIceTiles(m), fights: ICE_FIGHTS, greeting: '❄️ Tierras Heladas: el frío no perdona...', testStart: { x: 63.5, y: 8 }, bg: '#c8d4e2', light: () => 'rgba(20,40,80,0.07)', update: dt => updateIce(dt) });
  registerMap({ id: 'desert', name: 'Desiertos de Egipto', label: 'Desiertos de Egipto', ico: '🏜️', boss: 'Ra, el Dios del Sol', region: 'Reinos antiguos', level: 74, xp: 2100, wave: 48,
    grid: () => DESERT, paint: m => drawDesertTiles(m), fights: DESERT_FIGHTS, start: { x: 2.6, y: 8.5 }, greeting: '🏜️ Desiertos de Egipto: el sol aún no sale...', testStart: { x: 63, y: 11 }, bg: '#d8b078',
    light: () => `rgba(10,12,38,${.04 + (city ? city.night || 0 : 0) * .6})`, update: dt => updateDesert(dt), drawGround: t => drawDesertGround(t), drawWorld: t => drawDesertWorld(t), drawHud: () => drawDesertHud() });
  registerMap({ id: 'olympus', name: 'El Olimpo', label: 'El Olimpo', ico: '🏛️', boss: '???', region: 'Tierras de leyenda', level: 83, xp: 2420, wave: 53, alsoOpenWith: ['desert'],
    grid: () => OLYMPUS, paint: m => drawOlympusTiles(m), fights: [], start: { x: 4.2, y: 11.5 }, hideDragon: true, backPortal: false, greeting: '🏛️ El Olimpo: el reino de los dioses', testStart: { x: 30, y: 11.5 }, bg: '#f8dcbc', light: () => 'rgba(40,30,60,0.02)',
    update: dt => { updateOlyFx(dt); updateOlympus(dt); updateDemigods(dt); updateGods(dt); updateAthena(dt); updateZeus(dt); } });
  finishMaps();
  // ---------- the dragon's panel (top left): a level medallion with its XP ring, a life bar and a fire bar, framed in gold ----------
  function hudBar(x, y, w, h, k, col, time, o) { // a beveled bar in a gold frame; o: { ticks, glow, text }
    const r = h / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.roundRect(x - 1, y + 1.5, w + 2, h + 2, r + 2); ctx.fill(); // shadow
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f6d27a'); g.addColorStop(.5, '#c8962e'); g.addColorStop(1, '#7a4e12');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - 2, y - 2, w + 4, h + 4, r + 2); ctx.fill(); // the gold frame
    ctx.fillStyle = '#1a0f12'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); // the empty part
    const fw = Math.max(0, Math.min(1, k)) * w;
    if (fw > 1) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
      const f = ctx.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, o.c0); f.addColorStop(.55, o.c1); f.addColorStop(1, o.c2); ctx.fillStyle = f; ctx.fillRect(x, y, fw, h);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(x, y + 1, fw, h * .32); // gloss
      if (o.ticks) { ctx.fillStyle = 'rgba(0,0,0,.28)'; for (let i = 1; i < o.ticks; i++) ctx.fillRect(x + w * i / o.ticks - .5, y, 1, h); }
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x + fw - 1.5, y, 1.5, h); // the bright end of the fill
      ctx.restore();
    }
    if (o.glow > 0) { ctx.strokeStyle = `rgba(255,70,70,${o.glow})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 2, y - 2, w + 4, h + 4, r + 2); ctx.stroke(); }
    ctx.restore();
  }
  function drawPlayerHud(top, bw, k, time) {
    const ds = dsAny(), lv = ds ? DS.dl || 1 : Math.max(1, up.lv || 1), kx = ds ? (lv >= DT_MAXLV ? 1 : Math.min(1, (DS.dx || 0) / dtNeed(lv))) : lv >= LV_MAX ? 1 : Math.min(1, (up.xp || 0) / lvNeed(lv)), cx = 36, cy = top + 25, bx = 52, w = Math.max(100, Math.min(176, Math.round(W * .4)));
    const low = k < .25, c = k > .5 ? ['#8af08a', '#3fbf4f', '#1f7a2f'] : k > .25 ? ['#ffd877', '#f0b030', '#a8700f'] : ['#ff8a8a', '#e8364f', '#8a1428'];
    // life: a bar that leaves the medallion; it throbs when you are low
    hudBar(bx, top + 4, w, 17, k, '', time, { c0: c[0], c1: c[1], c2: c[2], ticks: 10, glow: low ? .35 + .35 * Math.sin(time * 9) : 0 });
    ctx.save(); ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.fillStyle = '#fff';
    const hp = `${Math.ceil(dragon.hp)}`; ctx.strokeText(hp, bx + 9, top + 13); ctx.fillText(hp, bx + 9, top + 13); ctx.restore();
    // fire: a thinner bar underneath, it greys out when you overheat
    const hot = overheat > 0, wet = dragon.wet > 0;
    hudBar(bx, top + 26, w - 12, 9, fuel, '', time, hot ? { c0: '#9a9a9a', c1: '#6a6a6a', c2: '#3a3a3a' } : wet ? { c0: '#cdeeff', c1: '#7ac0f0', c2: '#2a6aa0' } : { c0: '#ffd070', c1: '#ff8a2a', c2: '#c0400a' });
    // the medallion: a gold ring, the XP going around it, and your level in the middle
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(cx, cy + 1.5, 24, 0, 6.3); ctx.fill();
    const rg = ctx.createLinearGradient(cx - 22, cy - 22, cx + 22, cy + 22); rg.addColorStop(0, '#f6d27a'); rg.addColorStop(.5, '#c8962e'); rg.addColorStop(1, '#7a4e12');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, 23, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#1b1030'; ctx.beginPath(); ctx.arc(cx, cy, 19, 0, 6.3); ctx.fill();
    ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(120,150,220,.28)'; ctx.beginPath(); ctx.arc(cx, cy, 16, 0, 6.3); ctx.stroke(); // the empty XP track
    if (kx > .005) { ctx.strokeStyle = '#6ab8ff'; ctx.shadowColor = 'rgba(100,180,255,.9)'; ctx.shadowBlur = 5; ctx.beginPath(); ctx.arc(cx, cy, 16, -Math.PI / 2, -Math.PI / 2 + kx * 6.2832); ctx.stroke(); ctx.shadowBlur = 0; }
    ctx.fillStyle = '#fff'; ctx.font = `bold ${lv >= 100 ? 11 : 14}px Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(lv), cx, cy + 1);
    ctx.fillStyle = '#e8c870'; ctx.font = 'bold 6.5px system-ui'; ctx.fillText('NV', cx, cy - 11.5);
    ctx.restore();
  }
  // ---------- a boss's life bar: a medallion, a gold-framed bar with a trail that shows the damage you just did, and a name banner ----------
  function bossShade(hex, f) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, m = f < 0 ? 0 : 255, t = Math.abs(f); return `rgb(${Math.round(r + (m - r) * t)},${Math.round(g + (m - g) * t)},${Math.round(b + (m - b) * t)})`; }
  function drawBossBar(bx, by, w, k, col, name, h, time) {
    const ml = bx + 12, bl = bx + 26, bw = w - 40, bh = 13, cy = by + bh / 2;
    const gd = Math.min(.1, time - (h.gT || time)); h.gT = time; h.ghostK = h.ghostK === undefined || k >= h.ghostK ? k : Math.max(k, h.ghostK - gd * .3); // the pale trail catches up slowly
    ctx.save();
    // the name banner, above the bar
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const tw = ctx.measureText(name).width, pw = Math.min(w - 20, tw + 44), px = bx + w / 2 - pw / 2, py = by - 24;
    const pg = ctx.createLinearGradient(0, py, 0, py + 18); pg.addColorStop(0, '#3a2438'); pg.addColorStop(1, '#1a0e1c');
    ctx.fillStyle = pg; ctx.strokeStyle = '#d8a63c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px, py + 9); ctx.lineTo(px + 8, py); ctx.lineTo(px + pw - 8, py); ctx.lineTo(px + pw, py + 9); ctx.lineTo(px + pw - 8, py + 18); ctx.lineTo(px + 8, py + 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8b84a'; for (const sx of [px + 4, px + pw - 4]) { ctx.beginPath(); ctx.moveTo(sx, py + 6); ctx.lineTo(sx + 3, py + 9); ctx.lineTo(sx, py + 12); ctx.lineTo(sx - 3, py + 9); ctx.closePath(); ctx.fill(); }
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.9)'; ctx.strokeText(name, bx + w / 2, py + 9.5); ctx.fillStyle = '#f8e4b0'; ctx.fillText(name, bx + w / 2, py + 9.5);
    // the bar: gold frame, dark well, the pale damage trail, then the life itself
    const rage = h.enraged ? .35 + .3 * Math.sin(time * 8) : 0;
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.roundRect(bl - 2, by + 1.5, bw + 4, bh + 3, 6); ctx.fill();
    const fg = ctx.createLinearGradient(0, by - 2, 0, by + bh + 2); fg.addColorStop(0, '#f6d27a'); fg.addColorStop(.5, '#c8962e'); fg.addColorStop(1, '#6a4010');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.roundRect(bl - 2, by - 2, bw + 4, bh + 4, 6); ctx.fill();
    ctx.fillStyle = '#160a12'; ctx.beginPath(); ctx.roundRect(bl, by, bw, bh, 4); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(bl, by, bw, bh, 4); ctx.clip();
    if (h.ghostK > k) { ctx.fillStyle = 'rgba(255,235,210,.75)'; ctx.fillRect(bl + bw * k, by, bw * (h.ghostK - k), bh); }
    if (k > 0) { const lg = ctx.createLinearGradient(0, by, 0, by + bh); lg.addColorStop(0, bossShade(col, .35)); lg.addColorStop(.5, col); lg.addColorStop(1, bossShade(col, -.45)); ctx.fillStyle = lg; ctx.fillRect(bl, by, bw * k, bh); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(bl, by + 1, bw * k, bh * .3); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(bl + bw * k - 1.5, by, 1.5, bh); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 1; i < 4; i++) ctx.fillRect(bl + bw * i / 4 - .5, by, 1, bh); // quarters
    ctx.restore();
    if (rage > 0) { ctx.strokeStyle = `rgba(255,70,50,${rage})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(bl - 2, by - 2, bw + 4, bh + 4, 6); ctx.stroke(); }
    if (h.enraged !== undefined) { const nx = bl + bw / 2; ctx.fillStyle = h.enraged ? '#ff5a3a' : '#f2e6c8'; ctx.strokeStyle = '#3a1a0a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(nx, by - 6); ctx.lineTo(nx + 3.5, by - 2.5); ctx.lineTo(nx, by + 1); ctx.lineTo(nx - 3.5, by - 2.5); ctx.closePath(); ctx.fill(); ctx.stroke(); } // the half-way mark: this boss gets angry there
    // the medallion on the left (a crest of the boss) and a pointed end on the right
    const mg = ctx.createRadialGradient(ml - 3, cy - 3, 1, ml, cy, 14); mg.addColorStop(0, '#5a3a60'); mg.addColorStop(1, '#1a0e22');
    ctx.fillStyle = '#d8a63c'; ctx.beginPath(); ctx.arc(ml, cy, 14.5, 0, 6.3); ctx.fill(); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(ml, cy, 11.5, 0, 6.3); ctx.fill();
    ctx.font = '15px system-ui'; ctx.fillStyle = '#fff'; ctx.fillText(h.bossIcon || '⚔️', ml, cy + 1);
    ctx.fillStyle = '#d8a63c'; ctx.beginPath(); ctx.moveTo(bl + bw + 2, cy - 7); ctx.lineTo(bl + bw + 13, cy); ctx.lineTo(bl + bw + 2, cy + 7); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3a1a0a'; ctx.beginPath(); ctx.moveTo(bl + bw + 3, cy - 3.5); ctx.lineTo(bl + bw + 8, cy); ctx.lineTo(bl + bw + 3, cy + 3.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
