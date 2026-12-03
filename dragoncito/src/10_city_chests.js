  // ---------- The city ----------
  const CITY_FIGHTS = [
    [10, ['knight', 'knight']], [17, ['knight', 'archer', 'archer']], [24, ['knight', 'squire', 'healer']],
    [33, ['knight', 'knight', 'archer', 'healer']], [41, ['squire', 'archer', 'archer', 'knight']], [47, ['knight', 'squire', 'healer', 'archer']],
  ];
  const ISLAND_FIGHTS = [
    [8, ['knight', 'archer']], [14, ['squire', 'knight', 'healer']], [20, ['archer', 'archer', 'knight']], [26, ['knight', 'squire', 'archer', 'healer']],
    [32, ['knight', 'knight', 'archer']], [38, ['squire', 'archer', 'healer', 'archer']], [43, ['knight', 'squire', 'knight', 'archer', 'healer']],
  ];
  const SCHOOL_FIGHTS = [
    [9, ['apprentice', 'apprentice']], [22, ['apprentice', 'healer', 'apprentice']], [30, ['apprentice', 'apprentice', 'archer']],
    [38, ['apprentice', 'apprentice', 'healer', 'apprentice']], [46, ['apprentice', 'squire', 'apprentice', 'apprentice']], [54, ['apprentice', 'apprentice', 'healer']],
  ];
  // places in the school where students summon golems (how many), each only once
  const GOLEM_SPOTS = [[25, 1], [34, 2], [43, 1], [51, 2], [58, 1]];
  const TEMPLE_FIGHTS = [
    [9, ['monkAir', 'monkFist']], [17, ['monkFist', 'monkAir', 'monkAir']], [25, ['monkFist', 'monkFist', 'healer']],
    [33, ['monkAir', 'monkAir', 'monkFist', 'monkFist']], [41, ['monkFist', 'monkAir', 'monkFist', 'archer']], [48, ['monkAir', 'monkAir', 'monkFist', 'monkFist']],
  ];
  const MONKS = new Set(['monkAir', 'monkFist', 'shaolin']);
  const FOREST_FIGHTS = [
    [9, ['wolf', 'wolf']], [17, ['shadow', 'wolf']], [25, ['wolf', 'wolf', 'shadow']],
    [33, ['shadow', 'shadow', 'wolf']], [41, ['wolf', 'wolf', 'wolf', 'shadow']], [48, ['shadow', 'shadow', 'wolf', 'wolf']],
  ];
  const PIRATE_FIGHTS = [
    [8, ['pirate', 'pirate']], [15, ['pirate', 'pirate', 'brute']], [22, ['pirate', 'pirate', 'pirate']], [29, ['brute', 'pirate', 'pirate']],
    [36, ['pirate', 'pirate', 'pirate', 'pirate']], [43, ['pirate', 'pirate', 'pirate']], [50, ['pirate', 'brute', 'pirate', 'pirate']],
  ];
  const NINJA_FIGHTS = [
    [9, ['ninja', 'ninja']], [16, ['ninja', 'ninjaElite']], [23, ['ninja', 'ninja', 'ninja']], [30, ['ninjaElite', 'ninja', 'ninja']],
    [37, ['ninja', 'ninjaElite', 'ninja']], [44, ['ninjaElite', 'ninjaElite', 'ninja']], [50, ['ninja', 'ninja', 'ninjaElite', 'ninja']],
  ];
  let nextDest = Math.random() < .5 ? 'city' : 'island';
  function grantItem(kind) {
    if (kind === 'biteorb') { atkOwn.bite = true; saveAtk(); say('🦈 ¡Nueva habilidad: Mordida del Mar! Equípala en el panel Ataques', '#9ad8ff', true); return; }
    if (kind === 'bannerorb') { atkOwn.banner = true; saveAtk(); say('🚩 ¡Nueva habilidad: Estandarte del Dragón! Equípala en el panel Ataques', '#ffd34a', true); return; }
    if (kind === 'crystal') { crystals++; saveCrys(); say('💎 ¡Un cristal mágico! Úsalo en el panel de Esbirros', '#c8a0ff', true); return; }
    if (kind !== 'oldchest' && kind !== 'magicchest' && !ITEMS[kind]) return;
    if (kind === 'oldchest') { chests++; saveInv(); say('¡Un cofre viejo! Te espera en la mazmorra', '#e0b070'); return; }
    if (kind === 'magicchest') { mchests++; saveInv(); say('¡Un cofre mágico! Te espera en la mazmorra', '#c08aff'); return; }
    const first = !owned[kind];
    owned[kind] = true;

    saveInv(); for (const m of minions) applyGear(m);
  }
  // ---------- Old chests ----------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function openChest(magic) {
    if ((magic ? mchests : chests) <= 0 || !calm || invCount() >= INV_MAX) return null;
    if (magic) mchests--; else chests--;
    const r = Math.random();
    let def;
    const fighters = ['sword', 'bow', 'shield', 'gob'];
    if (magic) {
      if (r < 0.35) { const hp = rnd(10, 20), pc = rnd(3, 10); def = { slot: 'weapon', ico: '🪄', name: 'Bastón mágico', rarity: 'common', kinds: ['heal'], hp, healAmt: pc / 100, healPct: pc, desc: `+${hp} de vida · cura ${pc}% más.` }; }
      else if (r < 0.70) { const dm = rnd(20, 40); def = { slot: 'special', ico: '🔮', name: 'Orbe mágico', rarity: 'common', kinds: fighters, hp: 0, fdmg: dm, desc: `+${dm} de daño.` }; }
      else if (r < 0.80) { const hp = rnd(30, 70), dm = rnd(30, 70); def = { slot: 'weapon', ico: '🏹', name: 'Arco mágico', rarity: 'rare', kinds: ['bow'], hp, fdmg: dm, aspd: .1, desc: `+${hp} de vida · +${dm} de daño. Dispara 10% más rápido.` }; }
      else if (r < 0.90) { const hp = rnd(30, 70), dm = rnd(30, 70); def = { slot: 'special', ico: '🔥', name: 'Orbe de fuego', rarity: 'rare', kinds: fighters, hp, fdmg: dm, dmg: .05, fireBoost: .1, desc: `+${hp} de vida · +${dm} de daño. Tu fuego hace 10% más de daño y quien lo lleva, 5% más.` }; }
      else { const hp = rnd(20, 40); def = { slot: 'armor', ico: '💠', name: 'Protección mágica', rarity: 'common', hp, desc: `Armadura de magia: +${hp} de vida.` }; }
      def.how = 'Sale de un cofre mágico.';
    } else {
    if (r < 0.32) { const hp = rnd(10, 20), dm = rnd(3, 10); def = { slot: 'weapon', ico: '🗡️', name: 'Espada vieja', rarity: 'common', kinds: ['sword', 'shield', 'gob'], hp, fdmg: dm, desc: `+${hp} de vida · +${dm} de daño.` }; }
    else if (r < 0.64) { const hp = rnd(10, 20), dm = rnd(3, 10); def = { slot: 'weapon', ico: '🏹', name: 'Arco viejo', rarity: 'common', kinds: ['bow'], hp, fdmg: dm, desc: `+${hp} de vida · +${dm} de daño.` }; }
    else if (r < 0.96) { const hp = rnd(15, 30), dm = rnd(1, 7); def = { slot: 'weapon', ico: '🛡️', name: 'Escudo viejo', rarity: 'common', kinds: ['sword', 'shield', 'gob'], hp, fdmg: dm, desc: `+${hp} de vida · +${dm} de daño.` }; }
    else { const hp = rnd(20, 40), dm = rnd(20, 40); def = { slot: 'weapon', ico: '⚔️', name: 'Espada encantada', rarity: 'epic', kinds: ['sword', 'shield', 'gob'], hp, fdmg: dm, enchant: true, desc: `+${hp} de vida · +${dm} de daño. Cada 4 ataques básicos lanza un ataque encantado con el doble de daño.` }; }
    }
    if (!def.how) def.how = 'Sale de un cofre viejo.';
    const id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
    custom[id] = def; ITEMS[id] = def;
    lastOpened = id;
    grantItem(id);
    if (navigator.vibrate) navigator.vibrate(def.rarity !== 'common' ? [40, 40, 120] : 40);
    return id;
  }
  let CHEST_X = 1.8 * TILE, CHEST_Y = 1.7 * TILE;
  let chestAnim = null, chestBtnOn = false;
  const chestBtnEl = document.getElementById('chestBtn');
  chestBtnEl.addEventListener('click', () => {
    if (chestAnim || chests + mchests <= 0) return;
    if (invCount() >= INV_MAX) { say('Inventario lleno: vende objetos en 🎒 Equipo', '#ff9a6a'); return; }
    const id = openChest(mchests > 0);
    if (id) sfx('chest');
    if (id) chestAnim = { t: 0, id, said: false, burst: false, magic: !!ITEMS[id] && (ITEMS[id].how || '').includes('mágico'), sell: !!cfg.autoSell && ITEMS[id].rarity === 'common' };
  });
  function updateChests(dt) {
    const near = mode === 'dungeon' && calm && state === 'play' && chests + mchests > 0 && !chestAnim && !shopOpen && Math.hypot(dragon.x - CHEST_X, dragon.y - CHEST_Y) < 60;
    if (near !== chestBtnOn) { chestBtnOn = near; chestBtnEl.hidden = !near; }
    if (!chestAnim) return;
    const a = chestAnim, t = ITEMS[a.id];
    a.t += dt;
    if (a.t > 0.35 && !a.burst) { a.burst = true; const big = t && t.rarity !== 'common', c = t && t.rarity === 'epic' ? [200, 130, 255] : t && t.rarity === 'rare' ? [90, 170, 255] : a.magic ? [190, 140, 255] : [255, 215, 120]; burst(CHEST_X, CHEST_Y - 10, big ? 50 : 26, c); shake = big ? .4 : .15; }
    if (a.t > 1.3 && !a.said && t) { a.said = true; say(`¡${t.name}! ${itemStats(t)}` + (a.sell ? ' · vendido +1 lingote' : ''), RARITY[t.rarity][1], t.rarity !== 'common'); }
    if (a.t > 2.4) { if (a.sell && owned[a.id] && !wearer(a.id)) sellItem(a.id); chestAnim = null; }
  }
  function drawMagicChest(x, y, sc, lid, time) { // deep violet wood, gold bands, glowing runes and a star gem
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 16); g.addColorStop(0, `rgba(170,100,255,${.35 + Math.sin(time * 3) * .12})`); g.addColorStop(1, 'rgba(120,60,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 7, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2470'; ctx.fillRect(-9, -3, 18, 10);
    ctx.fillStyle = '#d4a020'; ctx.fillRect(-9, -3, 2.5, 10); ctx.fillRect(6.5, -3, 2.5, 10);
    ctx.fillStyle = `rgba(120,230,255,${.6 + Math.sin(time * 4) * .3})`; ctx.fillRect(-4, 1, 1.4, 3); ctx.fillRect(-1, 2, 2.6, 1.2); ctx.fillRect(3, 0.6, 1.2, 3.4); // runes
    ctx.save(); ctx.translate(-9, -3); ctx.rotate(-lid);
    ctx.fillStyle = '#4a3090'; ctx.beginPath(); ctx.roundRect(0, -6, 18, 7, [5, 5, 0, 0]); ctx.fill();
    ctx.fillStyle = '#d4a020'; ctx.fillRect(0, -6, 2.5, 7); ctx.fillRect(15.5, -6, 2.5, 7);
    if (lid < .2) { ctx.fillStyle = '#fff2a0'; ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? 1.4 : 3; ctx.lineTo(9 + Math.cos(a) * r, -1 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.restore();
  }
  function drawOldChest(x, y, sc, lid) { // weathered grey-blue wood, iron corners, a big padlock, moss and a cobweb
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 7, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a6470'; ctx.fillRect(-9, -3, 18, 10);
    ctx.fillStyle = '#4a525c'; for (let k = 0; k < 3; k++) ctx.fillRect(-9, -1 + k * 3, 18, .8);
    ctx.fillStyle = '#3a3a40'; ctx.fillRect(-9, -3, 3, 10); ctx.fillRect(6, -3, 3, 10); // iron bands
    ctx.fillStyle = '#9aa0a8'; ctx.fillRect(-9, 5, 3, 2); ctx.fillRect(6, 5, 3, 2);
    ctx.fillStyle = '#5a7a3a'; ctx.fillRect(-5, 5.4, 5, 1.6); ctx.fillRect(2, 5.8, 3, 1.2); // moss
    ctx.save(); ctx.translate(-9, -3); ctx.rotate(-lid); // the lid swings open on its back hinge
    ctx.fillStyle = '#66717e'; ctx.beginPath(); ctx.roundRect(0, -6, 18, 7, [5, 5, 0, 0]); ctx.fill();
    ctx.fillStyle = '#3a3a40'; ctx.fillRect(0, -6, 3, 7); ctx.fillRect(15, -6, 3, 7);
    ctx.strokeStyle = 'rgba(230,230,240,.45)'; ctx.lineWidth = .4; // cobweb in the corner
    ctx.beginPath(); ctx.moveTo(15, -5); ctx.lineTo(11, -1); ctx.moveTo(15, -5); ctx.lineTo(17.5, 0); ctx.moveTo(13, -3); ctx.lineTo(16.5, -2.5); ctx.stroke();
    if (lid < .2) { // the padlock
      ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.roundRect(7, -1, 4, 4, 1); ctx.fill();
      ctx.strokeStyle = '#c8a040'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(9, -1, 1.4, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#3a2a10'; ctx.fillRect(8.6, .4, .8, 1.4);
    }
    ctx.restore();
    ctx.restore();
  }
  function drawDungeonChests(time) {
    const pile = Array(mchests).fill(true).concat(Array(chests).fill(false)), total = pile.length;
    for (let i = 0; i < Math.min(3, total); i++) { // waiting in a corner, hopping to be opened
      if (chestAnim && i === 0) continue;
      const ph = time * 5 + i * 1.7, hop = Math.max(0, Math.sin(ph)) * 5, sq = 1 + Math.max(0, -Math.sin(ph)) * .08;
      const x = CHEST_X + i * 17, y = CHEST_Y + (i === 1 ? 5 : 0);
      ctx.save(); ctx.translate(x, y + 6); ctx.scale(1 / sq, sq);
      if (pile[i]) drawMagicChest(0, -6 - hop, 1.1, 0, time); else drawOldChest(0, -6 - hop, 1.1, 0);
      ctx.restore();
    }
    if (total > 3) { ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe7a8'; ctx.fillText(`×${total}`, CHEST_X + 17, CHEST_Y + 22); }
    if (chestBtnOn) { ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffe7a8'; ctx.fillText('📦', CHEST_X, CHEST_Y - 26 + Math.sin(time * 6) * 2); }
    if (!chestAnim) return;
    const a = chestAnim, t = ITEMS[a.id], rc = t ? RARITY[t.rarity][1] : '#ffd34a', epic = t && t.rarity !== 'common';
    const lid = Math.min(1, Math.max(0, (a.t - 0.15) / 0.25)) * 1.9, x = CHEST_X, y = CHEST_Y + 4;
    if (a.t > 0.3) { // beams of light pouring out
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const k = Math.min(1, (a.t - 0.3) / 0.3) * Math.max(0, 1 - (a.t - 1.7) / 0.7);
      for (let j = 0; j < (epic ? 9 : 6); j++) {
        const an = -Math.PI / 2 + (j - (epic ? 4 : 2.5)) * 0.28 + Math.sin(time * 3 + j) * .05;
        const g = ctx.createLinearGradient(x, y - 6, x + Math.cos(an) * 60, y - 6 + Math.sin(an) * 60);
        g.addColorStop(0, rc + 'cc'); g.addColorStop(1, rc + '00');
        ctx.globalAlpha = k; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 3, y - 6); ctx.lineTo(x + Math.cos(an - .08) * 60, y - 6 + Math.sin(an - .08) * 60); ctx.lineTo(x + Math.cos(an + .08) * 60, y - 6 + Math.sin(an + .08) * 60); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    if (a.magic) drawMagicChest(x, y, 1.5, lid, time); else drawOldChest(x, y, 1.5, lid);
    if (a.t > 0.4 && t) { // the item rises out, spinning a little
      const k = Math.min(1, (a.t - 0.4) / 0.6), iy = y - 10 - (1 - Math.pow(1 - k, 3)) * 34 + Math.sin(a.t * 4) * 2;
      const g = ctx.createRadialGradient(x, iy, 1, x, iy, 20); g.addColorStop(0, rc + 'ee'); g.addColorStop(1, rc + '00');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, iy, 20, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(x, iy); ctx.rotate(Math.sin(a.t * 5) * .2); ctx.globalAlpha = Math.min(1, k * 2) * Math.max(0, 1 - (a.t - 2.1) / 0.3);
      ctx.font = '20px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t.ico, 0, 0); ctx.restore();
    }
  }
  function invCount() { return Object.keys(owned).filter(id => owned[id] && ITEMS[id]).length; }
  function sellItem(id) { // every common item gives 1 metal ingot (an epic one, 5)
    if (!owned[id] || !ITEMS[id]) return;
    const w = wearer(id); if (w) equip(w, ITEMS[id].slot, null);
    ingots += ITEMS[id].rarity === 'epic' ? 5 : ITEMS[id].rarity === 'rare' ? 3 : 1;
    delete owned[id]; delete custom[id]; delete ITEMS[id];
    if (lastOpened === id) lastOpened = null;
    saveInv();
  }
  function enchanted(m) { const g = gear[m.kind]; return !!g && ['weapon', 'armor', 'special'].some(sl => g[sl] && ITEMS[g[sl]] && ITEMS[g[sl]].enchant); }
  function enchantHit(m) { // every 4th basic attack of a minion with the enchanted sword hits twice as hard
    if (m.noGear || !enchanted(m)) return 1;
    m.encN = (m.encN || 0) + 1;
    if (m.encN % 4) return 1;
    vfx.push({ kind: 'crescent', x: m.x + m.face * 4, y: m.y - 4, face: m.face, t: 0, max: .35, seed: Math.random(), sc: .4 });
    burst(m.x + m.face * 12, m.y - 6, 14, [200, 130, 255]);
    return 2;
  }
  function travel(to) { if (!trans) trans = { t: 0, to, done: false }; }
  const ARENA_LIST = [['boss', 'El Campeón'], ['flecha', 'La Flecha'], ['trident', 'El Señor de las Mareas'], ['sage', 'El Sabio'], ['shaolin', 'El Monje Shaolin'], ['golden', 'Los Caballeros Dorados'], ['royal', 'El Caballero del Rey'], ['darkness', 'La Oscuridad'], ['beast', 'Mordrak'], ['shinobi', 'El Maestro de las Sombras'], ['kraken', 'El Kraken'], ['elder', 'Ignaroth'], ['herc', 'Hércules y Aquiles'], ['ra', 'Ra, el Dios del Sol'], ['athena', 'Atenea'], ['ares', 'Ares y Apolo'], ['maiden', 'La Doncella de las Nieves'], ['zeus', 'Zeus, el Rey de los Dioses']];
  const ARENA_NAME = Object.fromEntries(ARENA_LIST);
  function doTravel(to) {
    if (to === 'gdungeon' || to === 'cdungeon') to = 'dungeon';
    const wasBigD = bigD;
    bigD = to === 'dungeon';
    if (wasBigD && !bigD) rankHpSync(); // (the rank statue's extra life is for the dungeon only) // (the dungeon is the great hall; every other place has its own map)
    for (const it of items) grantItem(it.kind); // nothing left behind on the floor
    dragon.flyH = 0; // (a map that floats or swims you must not leave you hovering in the next place)
    heroes = []; portals = []; spawnQueue = []; arrows = []; kunais = []; rains = []; bombs = []; shocks = []; blasts = []; puddles = []; splashes = []; rays = []; qmeteors = []; items = []; flyingCoins = [];
    goblinRaid = null; waveActive = false; cine = null; camF = null; meteors = []; awake = null;
    rocks = [];
    if (to === 'endless') { startEndless(); return; }
    if (to === 'barena') { baEnter(); return; }
    if (to === 'arena') {
      loadMap('arena');
      calm = false; wave = 10; city = null; citizens = []; minions = [];
      torches = [[3, 1], [10, 1], [17, 1], [24, 1], [31, 1], [3, 13], [10, 13], [17, 13], [24, 13], [31, 13]].map(([tx, ty], i) => ({ x: tx * TILE, y: (ty === 1 ? 1.4 : 12.6) * TILE, lit: true, t: i }));
      dragon.x = 17 * TILE; dragon.y = 12 * TILE; dragon.vx = dragon.vy = 0;
      arena = { picks: arenaPick.slice(0, 2), idx: 0, phase: 'intro', me: dragon, wait: 0.8, endT: 0 };
      for (const el of [fireBtn, clawBtn, flyBtn, awakeBtn]) el.style.visibility = 'hidden';
      quickSumEl.style.display = 'none'; upBtnEl.hidden = true; minBtnEl.hidden = true; document.getElementById('almBtn').hidden = true;
      say('¡Arena de jefes!', '#ffcf6b', true);
      return;
    }
    bushes = []; lashes = []; wisps = [];
    if (TRAVEL[to]) { // a travel map: everything about it comes from its registered definition (01b_maps.js)
      const TD = TRAVEL[to];
      loadMap(to);
      calm = false; wave = TD.wave;
      if (cfg.realistic && PROFILE === 'test') { // a realistic dragon: the upgrades a normal player could have bought by this map's wave
        if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
        const L = REC_LV[to] || Math.min(LV_MAX, 6 + wave); setLevel(L); dragon.hp = dragon.maxHp; // the recommended level of this map
        setTimeout(() => say(`🧪 Dragón realista · nivel recomendado ${L} · ${dragon.maxHp} de vida · ⚔️ +${Math.round(20 * up.dmg)}% · 🔥 Stamina ${(0.9 + 0.45 * up.stamina).toFixed(1)} s`, '#9ad8ff'), 1600); }
      dragon.x = ((TD.start && TD.start.x) || 2.6) * TILE; dragon.y = ((TD.start && TD.start.y) || 5.5) * TILE;
      dragon.hidden = !!TD.hideDragon; dragon.fadeIn = undefined;
      city = { map: to, golemSpots: GOLEM_SPOTS.map(([col, n]) => ({ col, n, done: false })), fights: (TD.fights || []).map(([col, list]) => ({ col, list, done: false })), castle: false, won: false, backT: 0 };
      torches = typeof TD.torches === 'function' ? TD.torches() : (TD.torches || []);
      citizens = [];
      if (cfg.skipMobs && PROFILE === 'test') { // test game: no minions on the way, start right before the boss
        for (const f of city.fights) f.done = true;
        const ts = TD.testStart || { x: (city.fights.length ? city.fights[city.fights.length - 1].col : 6) + 4, y: 5.5 };
        dragon.x = ts.x * TILE; dragon.y = ts.y * TILE; if (solidAt(dragon.x, dragon.y)) freeDragon(dragon); }
      if (TD.onEnter) TD.onEnter();
      const ca = TD.citizenArea || [4, COLS - 12];
      for (let i = 0; i < (TD.citizens || 0); i++) {
        let x, y, k = 0;
        do { x = (ca[0] + Math.random() * ca[1]) * TILE; y = (3.5 + Math.random() * 4.5) * TILE; } while (solidAt(x, y) && ++k < 20);
        citizens.push({ x, y, vx: 0, vy: 0, t: Math.random() * 5, face: 1, scared: 0, look: Math.floor(Math.random() * 6), say: 0, wT: 0, down: 0, burnT: 0, charred: false, student: TD.citizenKind === 'student', monk: TD.citizenKind === 'monk', villager: TD.citizenKind === 'villager', roman: TD.citizenKind === 'roman', summons: 0, cast: 0 });
      }
      say(TD.greeting || TD.name, '#ffcf6b', true);
      nextDest = to === 'island' ? 'city' : 'island';
    } else {
      loadMap('dungeon'); dragon.hidden = false;
      if (realBackup) { Object.assign(up, realBackup.up); dragon.maxHp = realBackup.maxHp; dragon.hp = Math.min(dragon.hp, dragon.maxHp); realBackup = null; } // your own upgrades come back
      if (arena) { dragon = arena.me; arena = null; cheerOn = false; cheerEl.hidden = true; minBtnEl.hidden = false; document.getElementById('almBtn').hidden = false; }
      rankHpSync(); // (after the arena's dragon, if any, is back: the rank statue's extra life)
      calm = true; city = null; citizens = [];
      brazier = { heat: 0, lit: false, t: 0 };
      setDungeonLayout();
      runSkipped = true; wave = BR.wave; savedWave = wave; torches = []; dragon.x = BIG_CX; dragon.y = (BIG_HALL.y1 - 2) * TILE; // the dungeon: its own waves, all lit
      minions = []; goblinUnlocked = false;
      for (const k in minionLevel) { minionLevel[k] = mlv[k] || 1; minionXp[k] = 0; minionCd[k] = 0; }
      for (const k in minionStore) { minionStore[k] = 0; minionProg[k] = 0; }
      updateBadge();
      if (endless) endEndless();
    }
    minions.forEach((m, i) => { m.x = dragon.x + (i % 2 ? 22 : -22); m.y = dragon.y + (i < 2 ? -14 : 14); m.vx = m.vy = 0; m.state = m.state === 'dead' ? 'dead' : 'walk'; });
  }
  function updateCity(dt) {
    if (city.won && !city.marked) { city.marked = true; beatMap(city.map); miniGrant(city.map); }
    const d = dragon;
    // groups of heroes jump out ahead of you as you walk down the street
    for (const f of city.fights) if (!f.done && d.x > (f.col - 3) * TILE) {
      f.done = true;
      f.list.forEach((type, i) => {
        let x, y, k = 0;
        do { x = (f.col + 3 + Math.random() * 3) * TILE; y = (3.6 + Math.random() * 4 + (city.map === 'desert' ? 3 : 0)) * TILE; } while (solidAt(x, y) && ++k < 20);
        spawnHero(type, x, y);
        for (let j = 0; j < 4; j++) smoke.push({ x, y, vx: (Math.random() - .5) * 20, vy: -15, life: 0, max: .6, size: 4 });
      });
    }
    if (city.map === 'forest') {
      if (!city.castle && d.x > 54 * TILE) { // the shadows of the clearing gather into the Darkness
        city.castle = true;
        cine = { t: 0, x: 63.5 * TILE, y: 5.8 * TILE, len: 3, dark: true };
        say('La oscuridad despierta...', '#c08aff', true);
      }
      if (city.castle && city.spawned && !city.won && !cine && !heroes.some(h => h.state !== 'dead')) {
        city.won = true; city.backT = 4; gold += 60;
        say('¡Venciste a La Oscuridad! +60 oro', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    { const TD = TRAVEL[city.map]; if (TD && TD.update) TD.update(dt); } // each map's own mechanics (see 01b_maps.js)
    olyBtnUpdate();
    if (city.map === 'pirate' || city.map === 'v2pirata') { // (v2pirata: the copy in Viajes 2.0, see 33ah_v2pirata.js)
      const C = city.captain; if (C) { C.t += dt; C.say = Math.max(0, C.say - dt); }
      if (C && C.state === 'held') { C.t0 += dt; C.y += (20 + C.t0 * 40) * dt; if (C.t0 > 3) { C.state = 'gone'; splashes.push({ x: C.x, y: C.y, t: 0, big: true }); } }
      if (!city.castle && city.map === 'pirate' && d.x > 55 * TILE) { city.castle = true; cine = { t: 0, x: 62 * TILE, y: 6 * TILE, len: 13, kraken: true }; }
      // the storm it brings with it: dark sky, rain and lightning
      const wantStorm = city.kraken && city.kraken.state !== 'dead' ? 1 : 0;
      city.storm = (city.storm || 0) + (wantStorm - (city.storm || 0)) * Math.min(1, dt * .8);
      city.flash = Math.max(0, (city.flash || 0) - dt * 2.5);
      if (city.storm > .3) { city.boltT = (city.boltT === undefined ? 2 : city.boltT) - dt; if (city.boltT <= 0) { city.boltT = 2.5 + Math.random() * 4.5; city.flash = 1; shake = Math.max(shake, .25); sfx('brazier'); city.bolt = { x: (view ? view.x + Math.random() * view.w : 60 * TILE), t: 0 }; } }
      if (city.bolt) { city.bolt.t += dt; if (city.bolt.t > .35) city.bolt = null; }
      if (city.kraken && !city.won && city.kraken.state === 'dead') {
        city.won = true; city.backT = 7; gold += 60; city.flood = 0;
        const K = city.kraken; if (C) { C.state = 'held'; C.x = (K.ox || K.x) + 95; C.y = (K.oy || K.y) - 90; C.face = -1; C.say = 2.6; C.line = '¡¡Que alguien me ayudeee!!'; C.t0 = 0; } // the captain was still in one of its tentacles
        say('¡Venciste al Kraken! El barco es tuyo. +60 oro', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    if (city.map === 'ninja') {
      const W = city.watch; if (W) { W.t += dt; W.say = Math.max(0, W.say - dt); }
      if (!city.castle && d.x > 54 * TILE) { // out of nowhere, in a puff of smoke...
        city.castle = true;
        cine = { t: 0, x: 62 * TILE, y: 5.6 * TILE, len: 2.6, ninjaA: true };
      }
      if (city.real && !city.won && city.real.state === 'dead') {
        city.won = true; city.backT = 5; gold += 60;
        for (const h of heroes) if (h.state !== 'dead' && NINJAS.has(h.type)) { ninjaPuff(h.x, h.y); h.state = 'dead'; h.deadT = 9; }
        say('¡Conquistaste la aldea ninja! +60 oro', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    if (city.map === 'temple') {
      if (!city.castle && d.x > 52 * TILE) { // the master leaps into the circle
        city.castle = true; city.spawned = true;
        spawnHero('shaolin', 61.4 * TILE, 5.5 * TILE);
        Object.assign(heroes[heroes.length - 1], { state: 'perch', st: 0, jumpH: 50, px0: 61.4 * TILE, py0: 5.5 * TILE, landX: 58 * TILE, landY: 5.5 * TILE, face: -1 });
        cine = { t: 0, x: 59.8 * TILE, y: 5.5 * TILE, len: 2.6 };
        say('Un monje medita sobre la roca...', '#ffb04a', true);
      }
      if (city.castle && !city.won && !heroes.some(h => h.state !== 'dead')) {
        city.won = true; city.backT = 4; gold += 60;
        say('¡Conquistaste el templo! +60 oro', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    if (city.map === 'school') {
      // at certain places, a student nearby summons one or two golems (never endless)
      for (const sp of city.golemSpots) if (!sp.done && d.x > (sp.col - 4) * TILE) {
        sp.done = true;
        const near = citizens.filter(c => c.down <= 0 && c.burnT <= 0).sort((a, b) => Math.abs(a.x - sp.col * TILE) - Math.abs(b.x - sp.col * TILE))[0];
        for (let i = 0; i < sp.n; i++) {
          let gx = (sp.col + (Math.random() - .3) * 3) * TILE, gy = (3.8 + Math.random() * 3.6) * TILE;
          if (solidAt(gx, gy)) { gx = sp.col * TILE; gy = 5.5 * TILE; }
          summonGolem(gx, gy, false);
          if (near) { near.cast = 1; near.say = 1; fx.push({ x1: near.x, y1: near.y - 10, x2: gx, y2: gy, col: '190,140,255', t: .35 }); }
        }
      }
      if (!city.castle && d.x > 63 * TILE) { // the Prodigy Mage comes down onto the dais
        city.castle = true; city.spawned = true; city.vk.ph = 1; city.vk.it = 0;
        cine = { t: 0, x: 66 * TILE, y: 5.5 * TILE, len: 9999 };
        say('Las velas se apagan una a una...', '#d8c0ff', true);
      }
      if (city.castle && city.spawned && !city.won && !cine && !heroes.some(h => h.state !== 'dead')) {
        city.won = true; city.backT = 4; gold += 60;
        say('¡Conquistaste el castillo de magia! +60 oro', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    if (city.map === 'island') {
      if (!city.castle && d.x > 46.5 * TILE) {
        city.castle = true;
        cine = { t: 0, x: 51 * TILE, y: 5.5 * TILE, tide: true };
        say('Algo se mueve en el lago...', '#9ad8ff', true);
      }
      if (city.castle && city.spawned && !city.won && !cine && !heroes.some(h => h.state !== 'dead')) {
        city.won = true; city.backT = 4;
        if (!atkOwn.bite) items.push({ x: city.lastTide ? city.lastTide.x : d.x + 30, y: city.lastTide ? city.lastTide.y : d.y, t: 0, kind: 'biteorb' });
        gold += 60;
        say(atkOwn.bite ? '¡Conquistaste la isla! +60 oro' : '¡Conquistaste la isla! +60 oro. Recoge el orbe', '#ffd34a', true);
      }
      if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
    }
    // the castle: the three Golden Knights come out
    if (city.map === 'city' && !city.castle && d.x > 51 * TILE) {
      city.castle = true;
      cine = { t: 0, x: 57 * TILE, y: 5.5 * TILE, gold: true };
      say('¡Los Hermanos Cazadragones!', '#ffd34a', true);
    }
    if (city.map === 'city' && city.castle && !city.won && cine === null) {
      const alive = heroes.some(h => h.type === 'golden' && h.state !== 'dead');
      if (city.spawned && !alive) {
        city.won = true; city.backT = 5;
        if (!atkOwn.banner) items.push({ x: (city.lastGold ? city.lastGold.x : d.x + 30) - 22, y: (city.lastGold ? city.lastGold.y : d.y) + 4, t: 0, kind: 'bannerorb' });
        say(atkOwn.banner ? '¡Conquistaste el castillo!' : '¡Conquistaste el castillo! Recoge el orbe', '#ffd34a', true);
      }
    }
    if (city.map === 'city' && city.won) { city.backT -= dt; if (city.backT <= 0 && !items.some(it => it.kind === 'crystal' || it.kind === 'bannerorb')) travel('dungeon'); if (city.backT < -6) travel('dungeon'); }
    // going back left returns you to the dungeon
    for (const p of palms) if (p.burn > 0) {
      p.burn -= dt;
      if (Math.random() < .25) smoke.push({ x: p.x + (Math.random() - .5) * 14, y: p.y - 26, vx: 0, vy: -25, life: 0, max: 1.2, size: 5 });
    }
    // burning houses: smoke and flames; burnt enough, they collapse into ruins
    for (const r of houseRects) if (r.burn > 0) {
      r.burn -= dt;
      const x = (r.x0 + Math.random() * (r.x1 - r.x0 + 1)) * TILE, y = r.y0 * TILE + Math.random() * 10;
      if (Math.random() < .5) fire.push({ x, y, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 30, life: 0, max: .5, size: 3, hot: false });
      if (Math.random() < .15) smoke.push({ x, y: y - 6, vx: (Math.random() - .5) * 10, vy: -25, life: 0, max: 1.4, size: 6 });
    }
    // citizens run for their lives
    for (const c of citizens) {
      c.t += dt; c.say = Math.max(0, c.say - dt);
      if (c.down > 0) { c.down -= dt; c.vx *= 0.85; c.vy *= 0.85; moveBody(c, dt, 6); if (c.down <= 0) { c.scared = 2; c.say = 1; } continue; }
      if (c.villager && villagerHide(c, dt, d)) continue;
      if (c.burnT > 0) { // on fire: runs around wildly until it goes out, then stays a bit singed
        c.burnT -= dt; c.say = Math.max(c.say, .2);
        c.wT -= dt;
        if (c.wT <= 0) { const a = Math.random() * Math.PI * 2; c.fx = Math.cos(a); c.fy = Math.sin(a); c.wT = .4; }
        if (Math.random() < .6) fire.push({ x: c.x + (Math.random() - .5) * 8, y: c.y - 6 - Math.random() * 8, vx: 0, vy: -30, life: 0, max: .3, size: 2.5, hot: false });
        c.vx += (c.fx * 140 - c.vx) * Math.min(1, dt * 8); c.vy += (c.fy * 140 - c.vy) * Math.min(1, dt * 8);
        if (Math.abs(c.vx) > 2) c.face = c.vx > 0 ? 1 : -1;
        moveBody(c, dt, 6);
        if (c.burnT <= 0) { c.charred = true; c.scared = 2; }
        continue;
      }
      let fx = 0, fy = 0, danger = false;
      for (const o of [d, ...minions.filter(m => m.state !== 'dead')]) {
        const ax = c.x - o.x, ay = c.y - o.y, al = Math.hypot(ax, ay) || 1;
        if (al < (o === d ? 150 : 90)) { fx += ax / al; fy += ay / al; danger = true; }
      }
      if (danger) { c.scared = 1.5; if (c.say <= 0 && Math.random() < .01) c.say = 1.2; }
      c.scared = Math.max(0, c.scared - dt);
      let tvx, tvy;
      if (c.scared > 0 && (fx || fy)) { const fl = Math.hypot(fx, fy) || 1; tvx = fx / fl * 120; tvy = fy / fl * 120; c.wx = undefined; }
      else if (c.monk) { tvx = 0; tvy = 0; } // monks sit and meditate
      else {
        c.wT -= dt;
        if (c.wT <= 0 || c.wx === undefined) { c.wx = c.x + (Math.random() - .5) * 120; c.wy = c.y + (Math.random() - .5) * 60; c.wT = 2 + Math.random() * 3; }
        const ax = c.wx - c.x, ay = c.wy - c.y, al = Math.hypot(ax, ay);
        tvx = al > 4 ? ax / al * 22 : 0; tvy = al > 4 ? ay / al * 22 : 0;
      }
      if (Math.abs(tvx) > 2) c.face = tvx > 0 ? 1 : -1;
      c.vx += (tvx - c.vx) * Math.min(1, dt * 6); c.vy += (tvy - c.vy) * Math.min(1, dt * 6);
      moveBody(c, dt, 6);
    }
  }
  function villagerHide(c, dt, d) { // ninja villagers run home when they see you; if you destroy the house they run like everyone else
    if (c.inside) {
      const r = c.inside;
      if (r.ruined) { c.inside = null; c.homeless = true; c.x = c.doorX; c.y = c.doorY; c.scared = 2.5; c.say = 1.4; c.line = '¡Mi casa!'; burst(c.x, c.y - 6, 8, [220, 200, 160]); return false; }
      c.x = -9999; c.y = -9999; c.vx = c.vy = 0; return true;
    }
    if (c.homeless) return false;
    if (!c.goHome && (Math.hypot(d.x - c.x, d.y - c.y) < 230 || heroes.some(h => NINJAS.has(h.type) && h.state !== 'dead' && Math.hypot(h.x - c.x, h.y - c.y) < 60 && h.st < 0.3))) { c.goHome = true; c.say = 1.2; c.line = ['¡Escóndanse!', '¡A casa!', '¡Un dragón!'][c.look % 3]; }
    if (!c.goHome) return false;
    if (!c.home || c.home.ruined) {
      const door = r => ({ x: (r.x0 + r.x1 + 1) / 2 * TILE, y: r.y0 > ROWS / 2 ? r.y0 * TILE - 6 : (r.y1 + 1) * TILE + 6 });
      const live = houseRects.filter(r => !r.ruined);
      if (!live.length) { c.homeless = true; return false; }
      c.home = live.sort((a, b) => { const da = door(a), db = door(b); return Math.hypot(da.x - c.x, da.y - c.y) - Math.hypot(db.x - c.x, db.y - c.y); })[0];
      const dr = door(c.home); c.doorX = dr.x; c.doorY = dr.y;
    }
    const ax = c.doorX - c.x, ay = c.doorY - c.y, al = Math.hypot(ax, ay);
    if (al < 9) { c.inside = c.home; smoke.push({ x: c.doorX, y: c.doorY, vx: 0, vy: -10, life: 0, max: .5, size: 4 }); return true; }
    c.vx += (ax / al * 115 - c.vx) * Math.min(1, dt * 8); c.vy += (ay / al * 115 - c.vy) * Math.min(1, dt * 8);
    if (Math.abs(c.vx) > 2) c.face = c.vx > 0 ? 1 : -1;
    moveBody(c, dt, 6);
    return true;
  }
  const LOOKS = [['#c0392b', '#5a3a1a'], ['#2f7ab8', '#e8c060'], ['#7a4ab0', '#2a1a10'], ['#3d9a5a', '#a0522d'], ['#d48a20', '#3a2a1a'], ['#b0446a', '#f0d8a0']];
  function drawCitizen(c) {
    let [cloth, hair] = LOOKS[c.look];
    if (c.couple === 'girl') { cloth = '#e86aa0'; hair = '#9a4a24'; }
    if (c.student) cloth = ['#3a4a9a', '#6a3a9a', '#2a6a8a'][c.look % 3];
    if (c.monk && !c.charred) { cloth = '#e07a20'; hair = '#f2c8a0'; }
    if (c.roman && !c.charred) cloth = c.look % 2 ? ['#b5502f', '#3d6f9a', '#7a4a8a'][c.look % 3] : ['#f4efe2', '#efe3c8', '#e8d9b8'][c.look % 3]; // togas and stolas
    c.cast = Math.max(0, (c.cast || 0) - 1 / 60);
    if (c.charred) { cloth = '#4a3a30'; hair = '#2a2018'; }
    const run = c.mdRun || Math.hypot(c.vx, c.vy) > 40, step = Math.hypot(c.vx, c.vy) > 5 ? Math.sin(c.t * (run ? 18 : 8)) * 2 : 0;
    ctx.save(); ctx.translate(c.x, c.y);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 6, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(c.face, 1);
    if (c.down > 0) { ctx.translate(0, 6); ctx.rotate(-Math.PI / 2 * Math.min(1, (1.2 - c.down) * 6, c.down * 4)); ctx.translate(0, -6); }
    ctx.translate(0, run ? -Math.abs(Math.sin(c.t * 18)) * 1.5 : 0);
    if (c.monk && !run && !(c.down > 0)) { ctx.fillStyle = cloth; ctx.beginPath(); ctx.ellipse(0, 6, 7, 3, 0, 0, Math.PI * 2); ctx.fill(); } // crossed legs
    else { ctx.fillStyle = '#4a3a2a'; ctx.fillRect(-3 + step, 4, 2.4, 5); ctx.fillRect(0.6 - step, 4, 2.4, 5); }
    if (c.couple === 'girl') { ctx.fillStyle = hair; ctx.beginPath(); ctx.roundRect(-5.8, -10, 8.5, 12, 3.5); ctx.fill(); } // long hair down her back
    ctx.fillStyle = cloth; ctx.beginPath(); ctx.roundRect(-4.5, -4, 9, 10, 3); ctx.fill();
    if (c.couple === 'girl') { ctx.beginPath(); ctx.moveTo(-4.5, 0); ctx.lineTo(4.5, 0); ctx.lineTo(7, 7.5); ctx.lineTo(-7, 7.5); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-7, 6.6, 14, 1.1); ctx.fillRect(-4.5, -1, 9, 1); } // a dress
    ctx.fillStyle = '#f2c8a0';
    if (run) { ctx.fillRect(-6, -10, 2, 6); ctx.fillRect(4, -10, 2, 6); } // arms up, panicking
    ctx.beginPath(); ctx.arc(0, -8, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -9, 4.4, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -8.5, 1, 1.4);
    if (c.couple === 'girl') { // a pink bow, lashes and a little blush
      ctx.fillStyle = '#ff4a8a'; ctx.beginPath(); ctx.moveTo(-1.5, -13); ctx.lineTo(-4.8, -15.2); ctx.lineTo(-4.8, -10.8); ctx.closePath(); ctx.moveTo(-1.5, -13); ctx.lineTo(1.8, -15.2); ctx.lineTo(1.8, -10.8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.2, -9.7, 2, .6); ctx.fillStyle = 'rgba(255,110,150,.65)'; ctx.fillRect(1.6, -6.9, 2, 1);
    }
    if (c.roman && !c.charred) {
      if (c.look % 2) { ctx.beginPath(); ctx.moveTo(-4.5, 0); ctx.lineTo(4.5, 0); ctx.lineTo(6.5, 7.5); ctx.lineTo(-6.5, 7.5); ctx.closePath(); ctx.fillStyle = cloth; ctx.fill(); ctx.fillStyle = '#d9a82a'; ctx.fillRect(-4.5, -.6, 9, 1.4); ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(-2.6, -11.6, 2.4, 0, 6.3); ctx.fill(); } // a stola with a belt, and a hair bun
      else { ctx.strokeStyle = '#8a2a6a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(4, 5); ctx.stroke(); ctx.fillStyle = '#4a8a3a'; for (let k = 0; k < 6; k++) { const a = Math.PI + k * .52; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 4.4, -9 + Math.sin(a) * 4.2, 1.5, .8, a, 0, 6.3); ctx.fill(); } } // a toga with a purple stripe, and a laurel wreath
    }
    if (c.villager && c.look % 2 === 0) { ctx.fillStyle = '#d8b878'; ctx.beginPath(); ctx.moveTo(-7, -10); ctx.lineTo(0, -15.5); ctx.lineTo(7, -10); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#a88a50'; ctx.fillRect(-7, -10.6, 14, 1); }
    if (c.student) { ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(-5, -11); ctx.lineTo(5, -11); ctx.lineTo(-2, -20); ctx.closePath(); ctx.fill(); }
    if (c.cast > 0) { ctx.fillStyle = '#f2c8a0'; ctx.fillRect(-6, -12, 2, 6); ctx.fillRect(4, -12, 2, 6); ctx.fillStyle = 'rgba(200,140,255,.8)'; ctx.beginPath(); ctx.arc(5, -14, 2.5, 0, Math.PI * 2); ctx.fill(); }
    if (c.charred) { ctx.fillStyle = 'rgba(20,14,10,.6)'; ctx.fillRect(-3, -6, 2, 2); ctx.fillRect(1, 0, 2, 2); ctx.fillRect(-2, 3, 2, 1.5); ctx.fillStyle = '#5a5048'; ctx.fillRect(-1, -14, 1, 2); ctx.fillRect(1.5, -14.5, 1, 2.5); } // soot and smoking hair
    if (run) { ctx.beginPath(); ctx.arc(2, -5.6, .9, 0, Math.PI * 2); ctx.fill(); } // open mouth
    ctx.restore();
    if (c.say > 0) {
      const txt = c.cast > 0 ? '¡Golem!' : c.burnT > 0 ? '¡Me quemo!' : c.charred && c.look % 2 ? '¡Mi ropa!' : (c.line || (c.roman ? ['¡Mehercule!', '¡Auxilium!', '¡Draco!'] : ['¡Ahh!', '¡Socorro!', '¡Un dragón!'])[c.look % 3]), lift = c.couple === 'girl' ? 12 : 0;
      ctx.font = 'bold 7px system-ui'; const bw = Math.max(32, ctx.measureText(txt).width + 8);
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.roundRect(c.x - bw / 2, c.y - 26 - lift, bw, 10, 4); ctx.fill();
      ctx.fillStyle = '#1b1b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, c.x, c.y - 21 - lift); if (false) ctx.fillText(c.cast > 0 ? '¡Golem!' : c.burnT > 0 ? '¡Me quemo!' : c.charred && c.look % 2 ? '¡Mi ropa!' : (c.line || ['¡Ahh!', '¡Socorro!', '¡Un dragón!'][c.look % 3]), c.x, c.y - 21);
    }
  }
  function drawWarp(x, y, time, sc, label, col) { // black swirl with a bright rim (green unless told otherwise)
    const C = col || '80,255,140';
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 30); g.addColorStop(0, `rgba(${C},.35)`); g.addColorStop(1, `rgba(${C},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    const g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, 16); g2.addColorStop(0, '#000'); g2.addColorStop(.75, '#04140a'); g2.addColorStop(1, '#0a3a1c');
    ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(0, 0, 11, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 16, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${C},.35)`; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = `rgb(${C})`; ctx.lineWidth = 2; ctx.stroke();
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; ctx.strokeStyle = `rgba(${C},${.7 - i * .15})`; ctx.beginPath(); ctx.ellipse(0, 0, 8 - i * 2.4, 13 - i * 3.5, 0, a, a + 2.2); ctx.stroke(); }
    ctx.restore();
    if (label) {
      const bob = Math.sin(time * 3) * 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 8px system-ui';
      ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillText(label, x + .5, y - 24 * sc + bob + .5);
      ctx.fillStyle = `rgb(${C})`; ctx.fillText(label, x, y - 24 * sc + bob);
    }
  }
  function drawRock(r) { // tall meditation rock
    const x = r.x, y = r.y;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 10, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a7468'; ctx.beginPath();
    ctx.moveTo(x - 19, y + 10); ctx.lineTo(x - 15, y - 38); ctx.lineTo(x - 6, y - 50); ctx.lineTo(x + 9, y - 50); ctx.lineTo(x + 17, y - 38); ctx.lineTo(x + 20, y + 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#948e80'; ctx.beginPath(); ctx.moveTo(x - 19, y + 10); ctx.lineTo(x - 15, y - 38); ctx.lineTo(x - 6, y - 50); ctx.lineTo(x - 2, y + 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a8a294'; ctx.beginPath(); ctx.ellipse(x + 1, y - 49, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a7a3a'; ctx.fillRect(x - 12, y - 20, 5, 3); ctx.fillRect(x + 8, y - 6, 6, 3); ctx.fillRect(x - 4, y + 4, 4, 2);
  }
  function heatAt(p) {
    if (p.hot && mode !== 'dungeon') for (const c of citizens) if (c.burnT <= 0 && c.down <= 0 && Math.hypot(c.x - p.x, c.y - 4 - p.y) < 10) { c.burnT = 3; c.wT = 0; }
    if (calm && p.hot && !brazier.lit && Math.hypot(p.x - BRAZ_X, p.y - (BRAZ_Y - 10)) < 20) {
      brazier.heat = Math.min(1, brazier.heat + 0.005);
      if (brazier.heat >= 1) lightBrazier();
    }
    for (const t of torches) if (!t.lit && Math.hypot(t.x - p.x, t.y - p.y) < 18) {
      t.lit = true; burst(t.x, t.y, 14);
      if (t.boss) { const b = heroes.find(o => o.type === 'darkness' && o.state !== 'dead'); if (b) { b.hurtFlash = .3; burst(b.x, b.y - 24, 20, [200, 140, 255]); fx.push({ x1: t.x, y1: t.y - 8, x2: b.x, y2: b.y - 20, col: '255,180,80', t: .35 }); } }
    }
    if (p.hot) for (const b of bushes) if (!b.done && Math.hypot(b.x - p.x, b.y - 6 - p.y) < 16) { b.burn = .6; b.heat += .025; if (b.heat >= 1) burnBush(b); }
    for (const b of barrels) if (!b.dead && Math.hypot(b.x - p.x, b.y - p.y) < 15) { b.hp -= 1; b.burning = 2.5; if (b.hp <= 0) breakBarrel(b); }
    if (p.hot && !p.elec) for (const h of heroes) if (h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && (h.type === 'kraken' || h.type === 'olyGate' || h.bodyHit ? (([hx, hy]) => Math.hypot(hx - p.x, hy - p.y) < (h.type === 'olyGate' ? 34 : 14))(hitXY(h, p.x, p.y)) : Math.abs(h.x - p.x) < Math.max(12, h.r || 0) && Math.abs(h.y - 4 - p.y) < Math.max(16, h.r || 0))) {
      if (h.type === 'olyGate') { const fd = taken(h, 3 * dmgMul(), true); if (fd > 0) { h.hp -= fd; h.hurtFlash = .15; if (h.hp <= 0) killHero(h); } continue; } // fixed things (like the gate) burn straight away
      if (h.burn <= 0) { addHit(); h.fireTick = 0; }
      h.burn = 0.35; h.fireSrc = 'dragon'; if (h.type === 'apollo') apolloMock(h);
      if (p.elec) { h.elec = .4; h.slowE = .5; } else if (!dsAny()) flameShove(h, p); /* flames push them back a little (hardly at all in Olympus), but not bosses that have been burning for a while */
    }
  }
  function breakBarrel(b) {
    b.dead = true; burst(b.x, b.y, 30);
    for (let i = 0; i < 10; i++) smoke.push({ x: b.x + (Math.random() - .5) * 16, y: b.y, vx: (Math.random() - .5) * 20, vy: -20 - Math.random() * 30, life: 0, max: 1.5 + Math.random(), size: 6 });
  }

