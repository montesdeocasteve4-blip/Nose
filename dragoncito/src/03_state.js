  // ---------- Game state ----------
  let GOLD_X = 1.6 * TILE, GOLD_Y = 4 * TILE; // (they move with the dungeon's layout: see setDungeonLayout)
  let up, fuel, overheat, view = null;
  let minionCd = { sword: 0, bow: 0, heal: 0, gob: 0, shield: 0 }, awake = null, meteors = [], goblinRaid = null, goblinUnlocked = false, lastGoblin = null;
  // Items you own and what each kind of minion wears: 1 weapon, 1 armor, 1 special object
  // which game is being played: 'normal' (your real save), 'slot2' (a second save, apart), 'fresh' (a normal game from zero, saved apart) or 'test' (with cheats)
  const CHEATS = true; // the Test game and its cheats: hidden while the game is shared (true brings them back)
  const PROFILE = (() => { try { const p = localStorage.getItem('dragon-profile') || 'normal'; return p === 'test' && !CHEATS ? 'normal' : p; } catch (e) { return 'normal'; } })();
  const SAVE_PREFIX = PROFILE === 'fresh' ? 'dragonF-' : PROFILE === 'slot2' ? 'dragonB-' : PROFILE === 'test' ? 'dragonT-' : 'dragon-';
  if (PROFILE === 'fresh') { try { for (const k of Object.keys(localStorage)) if (k.startsWith('dragonF-') && k !== 'dragonF-cfg') localStorage.removeItem(k); } catch (e) {} } // a brand-new game every time you open it
  const SK = name => SAVE_PREFIX + name;
  const ITEMS = {}; // filled with the items that come out of old chests (each one has its own random stats)
  function gearSum(kind, key) { return 0; } // the equipment is gone
  function gearSumOld(kind, key) { const g = gear[kind]; if (!g) return 0; let t = 0; for (const sl of ['weapon', 'armor', 'special']) if (g[sl] && ITEMS[g[sl]]) t += ITEMS[g[sl]][key] || 0; return t; }
  const SLOTS = [['weapon', '⚔️ Arma'], ['armor', '🛡️ Armadura'], ['special', '✨ Especial']];
  const RARITY = { common: ['Común', '#b8b0a0'], rare: ['Raro', '#4aa8ff'], epic: ['Épico', '#b86aff'], super: ['Súper raro', '#ffc93a'] };
  const RARITY_ORDER = ['super', 'epic', 'rare', 'common'];
  const GEAR_KINDS = ['sword', 'bow', 'heal', 'shield', 'gob'];
  let owned = {}, gear = {}, chests = 0, mchests = 0, custom = {}, lastOpened = null, ingots = 0;
  // magic crystals (bosses drop them) and the permanent level of each kind of minion
  const MLV_MAX = 10;
  let crystals = 0, mlv = { sword: 1, bow: 1, heal: 1, gob: 1, shield: 1 };
  function saveCrys() { try { localStorage.setItem(SK('crys'), JSON.stringify({ crystals, lv: mlv })); } catch (e) {} }
  const INV_MAX = 40;
  function fitsKind(id, kind) { return !ITEMS[id].kinds || ITEMS[id].kinds.includes(kind); }
  function wearing(kind, id) { const g = gear[kind]; return !!g && (g.weapon === id || g.armor === id || g.special === id); }
  function wearer(id) { return GEAR_KINDS.find(k => wearing(k, id)) || null; }
  function equip(kind, slot, id) {
    if (id) for (const k of GEAR_KINDS) if (gear[k] && gear[k][slot] === id) gear[k][slot] = null; // an item is only in one place
    gear[kind] = gear[kind] || {}; gear[kind][slot] = id || null;
    saveInv(); for (const m of minions || []) applyGear(m);
  }
  let citizens = [], city = null, trans = null, rocks = [], arena = null, arenaPick = [], hubLock = 'none';
  function loadInv() {
    try {
      localStorage.removeItem('dragon-inv'); // the old inventory (with the old items) is gone: start from zero
      const v = JSON.parse(localStorage.getItem(SK('inv2')) || '{}');
      owned = v.owned || {}; gear = v.gear || {}; chests = 0; mchests = 0; custom = v.custom || {}; ingots = v.ingots || 0; // no more chests
      for (const id in custom) if (custom[id].name === 'Escudo viejo' && custom[id].slot === 'armor') { // shields now count as weapons
        custom[id].slot = 'weapon';
        for (const k in gear) if (gear[k] && gear[k].armor === id) gear[k].armor = null;
      }
      Object.assign(ITEMS, custom);
      for (const id in owned) if (!ITEMS[id]) delete owned[id];
      for (const k in gear) for (const sl in gear[k]) if (gear[k][sl] && !ITEMS[gear[k][sl]]) gear[k][sl] = null;
    } catch (e) {}
  }
  function saveInv() {
    try { localStorage.setItem(SK('inv2'), JSON.stringify({ owned, gear, chests, mchests, custom, ingots })); } catch (e) {}
  }
  let minions, minionStore, minionProg, fx = [], minionLevel, minionXp, items = [], wave3Chest = false;
  loadInv();
  let cine = null, camF = null, camWH = { h: 0, mode: '' };
  let dragon, heroes, portals, spawnQueue, arrows, kills, waveActive, gold, wave, nextHeroIn, state, banner, bannerT, flyingCoins, shake;
  const fire = [], smoke = [], sparks = [];

  function reset() {
    bigD = true; loadMap('dungeon');
    setDungeonLayout();
    citizens = []; city = null; trans = null;
    dragon = {
      x: BIG_CX, y: (BIG_HALL.y1 - 2) * TILE, vx: 0, vy: 0,
      dirX: 1, dirY: 0, face: 1,
      r: 11, t: 0, firing: false, hp: 100, maxHp: 100, inv: 0, dead: false, claw: 0, clawCd: 0, lunge: 0, hits: 0,
    };
    torches = []; // (the dungeon is lit all over)
    barrels = [];
    up = { hp: 0, stamina: 0, dmg: 0, regen: 0, lv: 1, xp: 0 }; topWave = 0;
    fuel = 1; overheat = 0;
    heroes = []; portals = []; spawnQueue = []; arrows = []; kills = 0; waveActive = false;
    minions = []; minionStore = { sword: 0, bow: 0, heal: 0, shield: 0 }; minionProg = { sword: 0, bow: 0, heal: 0, shield: 0 }; fx = [];
    minionCd = { sword: 0, bow: 0, heal: 0, gob: 0, shield: 0 }; awake = null; meteors = []; goblinRaid = null; goblinUnlocked = false; lastGoblin = null;
    wave3Chest = false;
    minionLevel = Object.assign({}, mlv); minionXp = { sword: 0, bow: 0, heal: 0, gob: 0, shield: 0 };
    items = []; kunais = []; rains = []; bombs = []; shocks = []; blasts = []; puddles = []; splashes = []; rays = []; qmeteors = []; cine = null; camF = null; updateBadge();
    gold = loadGold(); dBan = null;
    wave = BR.wave;
    nextHeroIn = 3;
    calm = true; brazier = { heat: 0, lit: false, t: 0 }; savedWave = BR.wave; restAsk = false; if (typeof restEl !== 'undefined') restEl.hidden = true;
    state = 'play';
    banner = '';
    bannerT = 0;
    flyingCoins = [];
    shake = 0;
    fire.length = smoke.length = sparks.length = 0;
    over.style.display = 'none'; runSkipped = true; // (the dungeon keeps its own rest points: see 17z_bigrank.js)
    closeShop();
    if (typeof cfg !== 'undefined' && cfg.bigHp) applyBigHp(true);
    realBackup = null; // (dying inside a mode with a borrowed dragon: your real level is read back from the save)
    applySavedXp();
  }

  // Which heroes come in each wave
  function waveList(n) {
    if (n === 1) return ['knight'];
    if (n === 2) return ['knight', 'knight'];
    if (n === 3) return ['knight', 'archer'];
    if (n === 4) return ['knight', 'knight', 'healer'];
    const total = Math.min(2 + Math.floor((n - 2) / 2), 6);
    const archers = Math.min(Math.floor(n / 3), total - 1);
    const healers = Math.min(Math.floor((n - 1) / 3), 2, total - archers - 1);
    const list = [];
    const squires = n >= 12 ? 2 : n >= 6 ? 1 : 0; // squires join on top of the usual group
    const axes = bigD && n >= 31 ? (n >= 38 ? 2 : 1) : 0; // the Axeman joins after wave 30 (dungeon only)
    for (let i = 0; i < total - archers - healers - axes; i++) list.push('knight');
    for (let i = 0; i < axes; i++) list.push('axeman');
    for (let i = 0; i < squires; i++) list.push('squire');
    for (let i = 0; i < archers; i++) list.push('archer');
    for (let i = 0; i < healers; i++) list.push('healer');
    if (n === 15) return ['mage', ...list.slice(0, 5)]; // the mage counts as one of the heroes
    return list;
  }
  function startWave() {
    wave++;
    waveActive = true;
    if (bigD && wave === 10) { startHorsemanWave('horseman'); return; } // El Caballero
    if (bigD && wave === 20) { startHorsemanWave('lancer'); return; } // El Soldado
    if (bigD && wave === 30) { startHorsemanWave('huntress'); return; } // La Arquera
    if (bigD && wave === 40) { startHorsemanWave('boss'); return; } // El Campeón
    if (!bigD && wave === 10) { startBossCinematic('boss'); return; } // (the great dungeon has no scripted bosses or raids yet)
    if (!bigD && wave === 20) { startBossCinematic('flecha'); return; }
    if (!bigD && wave === 30) { startBossCinematic('royal'); return; }
    if (!bigD && (wave === 5 || wave === 25)) {
      goblinRaid = { left: wave === 25 ? 9999 : 22, t: 0, time: 0, elite: wave === 25 };
      if (wave === 25) spawnHero('goblinElite', (COLS - 1.8) * TILE, 4 * TILE);
      say('¡Ataque duende!', '#7dff6a', true); return;
    }
    const list = waveList(wave);
    list.forEach((type, i) => spawnQueue.push({ type, t: i * 1.4 }));
    const names = { mage: ['Mago', 'Magos'], knight: ['caballero', 'caballeros'], squire: ['escudero', 'escuderos'], axeman: ['leñador', 'leñadores'], archer: ['arquero', 'arqueros'], healer: ['sanador', 'sanadores'] };
    const parts = Object.keys(names).map(t => [t, list.filter(x => x === t).length]).filter(([, n]) => n)
      .map(([t, n]) => `${n} ${names[t][n === 1 ? 0 : 1]}`);
    say(`¡Oleada ${wave}!`);
  }
  function bossLeech(h, dmg) { h.hp = Math.min(h.maxHp, h.hp + dmg * 0.03); }
  function startBossCinematic(type) {
    const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    let x = dragon.x + (dragon.x < COLS * TILE / 2 ? 1 : -1) * 150;
    x = Math.max(2.5 * TILE, Math.min((COLS - 2.5) * TILE, x));
    const y = 4.2 * TILE;
    portals.push({ x, y, t: 0, type, spawned: false, big: true });
    cine = { t: 0, x, y };
    say(`¡Oleada ${wave}!`);
  }
  function openPortal(type) {
    // somewhere the player can see, but never on top of the dragon
    const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    const x0 = Math.max(1.6 * TILE, v.x + 24), x1 = Math.min((COLS - 1.6) * TILE, v.x + v.w - 24);
    const y0 = Math.max(1.9 * TILE, v.y + 30), y1 = Math.min((FLOOR_ROWS() - 1.5) * TILE, v.y + v.h - 20);
    let best = null, bestD = -1;
    for (let i = 0; i < 30; i++) {
      const x = x0 + Math.random() * Math.max(0, x1 - x0), y = y0 + Math.random() * Math.max(0, y1 - y0);
      if (solidAt(x, y) || solidAt(x + 14, y) || solidAt(x - 14, y) || solidAt(x, y + 14)) continue;
      let d = Math.hypot(x - dragon.x, y - dragon.y);
      for (const p of portals) d = Math.min(d, Math.hypot(x - p.x, y - p.y) + 40);
      if (d >= 80) { best = { x, y }; break; }
      if (d > bestD) { bestD = d; best = { x, y }; }
    }
    if (!best) best = { x: EC.x * TILE, y: EC.y * TILE };
    portals.push({ x: best.x, y: best.y, t: 0, type, spawned: false });
  }
  function spawnHero(type, x, y) {
    const w = wave;
    const h = {
      type, x, y, vx: 0, vy: 0, face: x > dragon.x ? -1 : 1, r: 9,
      state: 'walk', st: 0, t: 0, burn: 0, hurtFlash: 0, deadT: 0, cd: 1,
    };
    if (type === 'axeman') { // El Leñador: more damage, less life than the knight
      Object.assign(h, { hp: Math.round((70 + (w - 1) * 12) * .7), maxHp: Math.round((70 + (w - 1) * 12) * .7), speed: 52 + Math.min(w * 2, 24), dmg: (12 + Math.floor(w * 1.5)) * 1.5, cdSpin: 3, drawFn: drawAxeman });
    } else if (type === 'squire') {
      Object.assign(h, { hp: 120 + (w - 1) * 18, maxHp: 120 + (w - 1) * 18, speed: 42, dmg: 8 + w, cdTaunt: 2, tauntT: 0 });
    } else if (type === 'flecha') {
      Object.assign(h, { boss: true, r: 11, hp: 2000, maxHp: 2000, speed: 62, dmg: 20, cdShot: 1, cdSuper: 4, cdRain: 6, cdTp: 0, cornerT: 0, cloak: false });
    } else if (type === 'trident') {
      Object.assign(h, { boss: true, r: 11, hp: 2200, maxHp: 2200, speed: 46, dmg: 18, cdOrb: 3, cdShark: 5, cdSurf: 2, cdTide: 10, face: -1 });
    } else if (type === 'apprentice') {
      Object.assign(h, { hp: 40 + (w - 1) * 6, maxHp: 40 + (w - 1) * 6, speed: 46, dmg: 9 + w });
    } else if (type === 'monkAir') {
      Object.assign(h, { hp: 45 + (w - 1) * 6, maxHp: 45 + (w - 1) * 6, speed: 0, dmg: 8 + w, cd: 1 + Math.random(), state: 'sit' });
    } else if (type === 'monkFist') {
      Object.assign(h, { hp: 75 + (w - 1) * 12, maxHp: 75 + (w - 1) * 12, speed: 50, dmg: 11 + w, state: 'sit', pumpT: 0 });
    } else if (type === 'shaolin') {
      Object.assign(h, { boss: true, r: 11, hp: 2090, maxHp: 2090, speed: 60, dmg: 19.8, cdJump: 4, cdMed: 7, statueT: 0, statueA: 0, statueFade: 0, statueDone: false, jumpH: 0 });
    } else if (type === 'sage') {
      Object.assign(h, { boss: true, r: 11, hp: 500, maxHp: 500, speed: 30, dmg: 18, orbs: 0, orbT: 0, firing: false, cdG: 3, golemDone: false, descend: 2.4, face: -1 });
    } else if (type === 'golem') {
      Object.assign(h, { r: 11, hp: 150, maxHp: 150, speed: 32, dmg: 16, rise: 0.8 });
    } else if (type === 'golden') {
      Object.assign(h, { mini: true, r: 10, hp: 900, maxHp: 900, speed: 50, dmg: 20, cdA: 2 + Math.random() * 2, boostDmg: 0, fastT: 0 });
    } else if (type === 'goblinElite') {
      Object.assign(h, { mini: true, r: 13, hp: 3000, maxHp: 3000, speed: 29, dmg: 35, cdSlam: 4, cdPunch: 1, cdRoar: 8, carryGold: 0, looted: false });
    } else if (type === 'goblin') {
      Object.assign(h, { r: 7, hp: 20 + Math.max(0, w - 5) * 1.5, maxHp: 20 + Math.max(0, w - 5) * 1.5, speed: 88, dmg: 5, carry: false, stealT: 0, roamT: 0 });
    } else if (type === 'mage') {
      Object.assign(h, { mini: true, r: 10, hp: 1300, maxHp: 1300, speed: 38, dmg: 34, cdBall: 1.5, cdBuff: 3 });
    } else if (type === 'rabbit') { // tiny, evil, and it leaps at you
      Object.assign(h, { r: 7, hp: 2, maxHp: 2, speed: 50, dmg: 1.5, hopT: Math.random() * .8, jumpH: 0 });
    } else if (type === 'bear') { // the forest's angry bear
      Object.assign(h, { mini: true, title: '✦ Oso furioso ✦', r: 14, hp: 18, maxHp: 18, speed: 34, dmg: 3, cdRear: 3, jumpH: 0 });
    } else if (type === 'yeti') { // a yeti: big fists
      Object.assign(h, { r: 11, hp: (70 + (w - 1) * 12) * 1.5, maxHp: (70 + (w - 1) * 12) * 1.5, speed: 48, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'polar') { // a polar bear
      Object.assign(h, { r: 14, hp: (70 + (w - 1) * 12) * 2.4, maxHp: (70 + (w - 1) * 12) * 2.4, speed: 40, dmg: (12 + Math.floor(w * 1.5)) * 1.2, cdRear: 3, jumpH: 0 });
    } else if (type === 'herc') { // Hercules: brutal strength, slow blows
      Object.assign(h, { r: 14, hp: (70 + (w - 1) * 12) * 6, maxHp: (70 + (w - 1) * 12) * 6, speed: 34, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'achil') { // Achilles: quick, a small shield, he shoves you toward Hercules
      Object.assign(h, { r: 10, hp: (70 + (w - 1) * 12) * 4.4, maxHp: (70 + (w - 1) * 12) * 4.4, speed: 95, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'zeus' || type === 'aphro') { // the king of the gods and the goddess of love: only for the show
      Object.assign(h, { r: 12, hp: 99999, maxHp: 99999, speed: 0, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'athena') { // Athena: not much life, but great skill
      Object.assign(h, { r: 10, hp: (70 + (w - 1) * 12) * 14, maxHp: (70 + (w - 1) * 12) * 14, speed: 70, dmg: 12 + Math.floor(w * 1.5), ph: 0, ev: 0 });
    } else if (type === 'ares') { // Ares: the god of war, huge life, brutal blows
      Object.assign(h, { r: 14, hp: (70 + (w - 1) * 12) * 9, maxHp: (70 + (w - 1) * 12) * 9, speed: 62, dmg: 12 + Math.floor(w * 1.5), cdA: .6 });
    } else if (type === 'apollo') { // Apollo: a little less life, an archer of the sun
      Object.assign(h, { r: 10, hp: (70 + (w - 1) * 12) * 6.8, maxHp: (70 + (w - 1) * 12) * 6.8, speed: 70, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'hoplite') { // a guard of the gods' gate: three times tougher than a common soldier
      Object.assign(h, { r: 10, hp: (70 + (w - 1) * 12) * 3.4, maxHp: (70 + (w - 1) * 12) * 3.4, speed: 32, dmg: 12 + Math.floor(w * 1.5), cd: 0 });
    } else if (type === 'olyGate') { // the great gate: it can't be hurt... until its guards fall
      Object.assign(h, { static: true, r: 4, hp: 60, maxHp: 60, speed: 0, dmg: 0, state: 'idle' });
    } else if (type === 'mummy') { // a mummy: slow, tough, and it grabs
      Object.assign(h, { r: 9, hp: (70 + (w - 1) * 12) * 1.3, maxHp: (70 + (w - 1) * 12) * 1.3, speed: 40, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'mummyPsy') { // a mummy priest: it moves stones with its mind
      Object.assign(h, { r: 10, hp: (70 + (w - 1) * 12) * 2.6, maxHp: (70 + (w - 1) * 12) * 2.6, speed: 34, dmg: 13 + Math.floor(w * 1.5), cdTk: 2, cdPull: 4 });
    } else if (type === 'jiedi' || type === 'jiediS') { // the Guardians of the Five Directions, Wukong's jailers
      Object.assign(h, { r: 9, hp: (70 + (w - 1) * 12) * (type === 'jiedi' ? 1.35 : 1.1), maxHp: (70 + (w - 1) * 12) * (type === 'jiedi' ? 1.35 : 1.1), speed: type === 'jiedi' ? 46 : 40, dmg: 12 + Math.floor(w * 1.5) });
    } else if (type === 'tudi') { // Tudi, the Earth God
      Object.assign(h, { mini: true, title: '✦ Tudi, el Dios de la Tierra ✦', r: 10, hp: 900, maxHp: 900, speed: 38, dmg: 12, face: -1 });
    } else if (type === 'wukong') { // Sun Wukong, the Monkey King
      Object.assign(h, { boss: true, r: 11, hp: 3600, maxHp: 3600, speed: 62, dmg: 20, face: -1, flyH: 0, giantK: 0, ws: 'rest', wt: 0, restT: 1, cdThrust: 2, cdCloud: 6, cdSky: 11, cdClone: 0, cdWhirl: 3, top: 62 });
    } else if (type === 'jester') { // the jester, a boss of the Jester's Dungeon (17c_jester.js)
      Object.assign(h, { boss: true, r: 16, hp: 3000, maxHp: 3000, speed: 60, dmg: 20, face: -1, ws: 'walk', wt: 0, cdKnife: 2.5, cdBlink: 9, cdPounce: 6, top: 150 });
    } else if (type === 'budaAv') { // the avatar of Buddha: a golden luohan
      Object.assign(h, { boss: true, r: 14, hp: 4200, maxHp: 4200, speed: 40, dmg: 22, face: -1, flyH: 0, ws: 'rest', wt: 0, restT: 1.4, cdPalm: 2.5, cdWheel: 7, cdSeal: 10, cdSweep: 13, cdMill: 99, top: 86 });
    } else if (type === 'wkClone') { // one of his hairs, turned into a little copy
      Object.assign(h, { clone: true, r: 9, hp: 60, maxHp: 60, speed: 74, dmg: 10, face: 1 });
    } else if (type === 'ra') { // Ra, the god of the sun
      Object.assign(h, { boss: true, r: 11, hp: 3600, maxHp: 3600, speed: 52, dmg: 24, cdVolley: 2.5, cdDash: 5, cdBolt: 1.5, face: -1, pose: 'cross', flyH: 0 });
    } else if (type === 'maiden') { // the maiden of the snows
      Object.assign(h, { boss: true, r: 10, hp: 3400, maxHp: 3400, speed: 46, dmg: 10, phase: 0, form: 0, cdGust: 2, cdBall: 1.5, cdRay: 5, cdAval: 6, cdRain: 3, cdCharge: 5, face: -1 });
    } else if (type === 'kobold') { // a kobold spearman: quick and fierce
      Object.assign(h, { r: 8, hp: 60 + (w - 1) * 10, maxHp: 60 + (w - 1) * 10, speed: 62 + Math.min(w * 2, 24), dmg: 11 + Math.floor(w * 1.4) });
    } else if (type === 'drake') { // a dragonkin: big, armoured, and it sweeps its tail around
      Object.assign(h, { r: 12, hp: (70 + (w - 1) * 12) * 2.6, maxHp: (70 + (w - 1) * 12) * 2.6, speed: 40, dmg: (12 + Math.floor(w * 1.5)) * 1.6, cdTail: 2.5 });
    } else if (type === 'elder') { // Ignaroth, the ancestral dragon
      Object.assign(h, { boss: true, r: 30, hp: 3000, maxHp: 3000, speed: 46, dmg: 26, cdRoar: 6, cdFlap: 4, cdDivine: 10, cdBite: 1, cdBreath: 3, face: -1, flyH: 0 });
    } else if (type === 'pirate') { // cutlass in hand
      Object.assign(h, { hp: 70 + (w - 1) * 12, maxHp: 70 + (w - 1) * 12, speed: 56 + Math.min(w * 2, 24), dmg: 12 + Math.floor(w * 1.5), look: Math.floor(Math.random() * 3) });
    } else if (type === 'brute') { // big and fat: slow, tough, and his blows really hurt
      Object.assign(h, { r: 13, hp: (70 + (w - 1) * 12) * 3, maxHp: (70 + (w - 1) * 12) * 3, speed: 34, dmg: (12 + Math.floor(w * 1.5)) * 1.8, cdCleave: 2 });
    } else if (type === 'cannon') { // never moves, but fires cannonballs
      Object.assign(h, { r: 12, hp: 60 + (w - 1) * 8, maxHp: 60 + (w - 1) * 8, speed: 0, dmg: 10 + w, cd: 1 + Math.random() * 2, anchored: true });
    } else if (type === 'kraken') {
      Object.assign(h, { boss: true, r: 24, hp: 1800, maxHp: 1800, speed: 0, dmg: 24, cdSlam: 4, cdUlt: 10, anchored: true, arms: [], state: 'idle', face: -1 });
    } else if (type === 'krakenArm') {
      Object.assign(h, { r: 14, hp: 600, maxHp: 600, speed: 0, dmg: 22, cdA: 1 + Math.random() * 2, anchored: true, state: 'idle' });
    } else if (type === 'ninja') { // daggers up close, or kunai from a distance
      Object.assign(h, { hp: 55 + (w - 1) * 9, maxHp: 55 + (w - 1) * 9, speed: 72, dmg: 8 + w * 1.1, ranged: Math.random() < .4, cdKunai: 1 + Math.random() });
    } else if (type === 'ninjaElite') { // the village's best: smoke bombs and exploding kunai
      Object.assign(h, { r: 10, hp: Math.round((55 + (w - 1) * 9) * 1.4), maxHp: Math.round((55 + (w - 1) * 9) * 1.4), speed: 80, dmg: (8 + w * 1.1) * 1.3, cdSmoke: 2 + Math.random() * 2, cdKunai: 2 });
    } else if (type === 'shinobi') {
      Object.assign(h, { boss: true, r: 12, hp: 2160, maxHp: 2160, speed: 78, dmg: 20, cdKunai: 2, cdSmoke: 2, cdClone: 6, cdUlt: 12, kn: 0, katana: false, trail: [] });
    } else if (type === 'royalGuard') { // the King's soldiers: his knight's armour, none of his tricks, just tougher
      Object.assign(h, { r: 10, hp: 230, maxHp: 230, speed: 48, dmg: 26 });
    } else if (type === 'spawnling') {
      Object.assign(h, { r: 7, hp: 45, maxHp: 45, speed: 80, dmg: 6 });
    } else if (type === 'beast') {
      Object.assign(h, { boss: true, r: 18, hp: 2200, maxHp: 2200, speed: 44, dmg: 40, cdChain: 6, cdPounce: 4, cdRoar: 9, cdSummon: 4, enraged: false, jumpH: 0 });
    } else if (type === 'wolf') {
      Object.assign(h, { r: 9, hp: 55 + (w - 1) * 10, maxHp: 55 + (w - 1) * 10, speed: 76, dmg: 9 + w * 1.3 });
    } else if (type === 'shadow') {
      Object.assign(h, { hp: 45 + (w - 1) * 8, maxHp: 45 + (w - 1) * 8, speed: 46, dmg: 8 + w * 1.2, cd: 1 + Math.random() });
    } else if (type === 'darkness') {
      Object.assign(h, { boss: true, r: 13, hp: 2800, maxHp: 2800, speed: 42, dmg: 22, cdRay: 2, cdPull: 5, cdLash: 8, cdEclipse: 15, cdSnuff: 7, fadeIn: 0 });
    } else if (type === 'royal') {
      Object.assign(h, { boss: true, r: 12, hp: 2600, maxHp: 2600, speed: 52, dmg: 22, cdBash: 3, cdTornado: 8, cdKing: 12, kingT: 0, lastStand: false });
    } else if (type === 'lancer') { // El Soldado: a spear that reaches far
      Object.assign(h, { boss: true, r: 11, hp: 1250, maxHp: 1250, speed: 50, dmg: 17, cdCombo: 3, cdSweep: 2, combo: 0, enraged: false, bossName: 'El Soldado', bossIcon: '🔱', barCol: '#c4622a', xpAmt: 1900, gold: 700, drawFn: drawLancer }); // (tuned for a level 21 dragon: about 20 s of fire; his hits take 5-7% of its life)
    } else if (type === 'huntress') { // La Arquera
      Object.assign(h, { boss: true, r: 10, hp: 1500, maxHp: 1500, speed: 58, dmg: 22, cdShot: 1.5, cdUlt: 6, cdRain: 11, cdTp: 4, enraged: false, bossName: 'La Arquera', bossIcon: '🏹', barCol: '#a86ae8', xpAmt: 3400, gold: 1100, drawFn: drawHuntress }); // (tuned for a level 31 dragon: about 20 s of fire; her arrows take 5-12% of its life)
    } else if (type === 'horseman') { // El Caballero
      Object.assign(h, { boss: true, r: 13, hp: 850, maxHp: 850, speed: 66, dmg: 11, xpAmt: 750, gold: 350, dropDeco: 'horse', // (tuned for a level 11 dragon: about 20 s of fire; his hits take 7-10% of its life; he pays 750 XP and 350 gold)
         cdCharge: 4, cdSlash: 1, cdStomp: 2, enraged: false, bossName: 'El Caballero', bossIcon: '🐎', enrageTag: ' 🐎 furioso', barCol: '#c8323a', drawFn: drawHorseman });
    } else if (type === 'boss') {
      Object.assign(h, { boss: true, r: 12, hp: 800, maxHp: 800, speed: 50, dmg: 18, cdDash: 2, cdLethal: 5, cdSummon: 6, cdBless: 7, enraged: false, immortal: 0 });
      if (bigD) Object.assign(h, { hp: 1750, maxHp: 1750, dmg: 27, dk: 1.5, xpAmt: 5000, gold: 1500, bossName: 'El Campeón', bossIcon: '⚔️', barCol: '#3f86e8', barColE: '#ff3b3b', drawFn: drawChampion }); // (in the dungeon, wave 40: tuned for a level 41 dragon, about 20 s of fire, and drawn like the other bosses)
    } else if (type === 'healer') {
      h.hp = h.maxHp = 50 + (w - 1) * 8; h.speed = 26; h.dmg = 0; h.tp = 7; h.healTarget = null;
    } else if (type === 'archer') {
      h.hp = h.maxHp = 45 + (w - 1) * 8; h.speed = 44 + Math.min(w * 2, 20); h.dmg = 8 + w; if (mode === 'rival') h.kob = true; if (mode === 'ice') { h.snow = true; h.hp = h.maxHp = h.maxHp * 1.5; h.r = 11; h.cdPunch = 0; } // in the rival's dungeon: a kobold slinger; in the snow: a yeti that throws snowballs
    } else {
      h.hp = h.maxHp = 70 + (w - 1) * 12; h.speed = 48 + Math.min(w * 3, 30); h.dmg = 12 + Math.floor(w * 1.5);
    }
    if (bigD && !h.boss && !h.mini) { // in the dungeon the heroes grow 25% slower per wave
      const b1 = { axeman: [49, 19.5], knight: [70, 13], squire: [120, 9], archer: [45, 9], healer: [50, 0] }[type];
      if (b1) { h.hp = h.maxHp = Math.round(b1[0] + (h.maxHp - b1[0]) * .75); if (h.dmg) h.dmg = b1[1] + (h.dmg - b1[1]) * .75; }
    }
    if (mode === 'dungeon' && w < 10 && !h.boss && !h.mini && !arena && !endless) { // an easier start, to reach the first boss
      const k = .6 + w * .04; h.hp = h.maxHp = Math.round(h.maxHp * k); h.dmg *= k;
    }
    if (type === 'flecha' && mode === 'dungeon' && !arena && !endless) { h.hp = h.maxHp = Math.round(h.maxHp * .75); h.dmg *= .9; } // the wave 20 boss is a bit gentler
    if (!arena && !endless && city && REC_LV[city.map]) travelTune(h);
    if (bigD && wave <= 10 && !h.boss && h.dmg) h.dmg *= .9; // the first waves hit 10% softer
    heroes.push(h);
  }
  let bannerCol = '#ffcf6b', bannerBig = false;
  function say(text, col, big) { if (typeof arena !== 'undefined' && arena && arena.phase === 'fight') return; banner = text; bannerT = big ? 3 : 2.2; bannerCol = col || '#ffcf6b'; bannerBig = !!big; }

