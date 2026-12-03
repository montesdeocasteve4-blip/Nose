  // ===== BOSS ARENA: the new arena (portal in the room of portals). Two fighters, each with a short entrance (nobody can attack), in a village where everything can be destroyed. =====
  // It reuses the team engine of 12_arena.js (arena.v2 = true marks this one), but has its own map, props, entrances and words.
  const BA_ROSTER = [ // every fighter: id, name, icon, one line for the panel
    { id: 'brothers', name: 'Los Hermanos Cazadragones', ico: '🗡️🛡️', desc: 'Valdo ataca y Doro lo cubre con su escudo. Si uno cae, el otro se enfurece.' },
    { id: 'caesar', name: 'Julio César', ico: '🏛️', desc: 'Estocadas de gladius, pilum y muro de escudos.' },
    { id: 'shaolin', name: 'El Monje Shaolin', ico: '🧘', desc: 'Saltos, meditación y una estatua de piedra.' },
    { id: 'horseman', name: 'El Caballero', ico: '🐎', desc: 'El primer jefe de las oleadas: embestida a caballo, tajo y pisotón.' },
    { id: 'champion', name: 'El Campeón', ico: '⚔️', desc: 'El campeón de las oleadas: embestida, golpe letal, refuerzos y bendición.' },
    { id: 'kraken', name: 'El Kraken', ico: '🦑', desc: 'Surge de un charco con sus brazos: tentáculos, golpe gigante y remolino.' },
  ];
  const BA_LINES = { // what each one says when he arrives, by who he faces: BA_LINES[speaker][opponent] (no entry = he says nothing)
    brothers: { caesar: 'Reconocemos a un guerrero cuando lo vemos.', shaolin: 'La luz del sol se refleja en tu calvicie.', horseman: 'Hermano, creo que necesitamos caballos como él.', champion: 'Nunca creímos que lucharíamos contra uno de los mejores guerreros de Valdoria.' },
    caesar: { brothers: 'Roma podría usar a 2 guerreros como ustedes.', shaolin: 'Puedo ver que has meditado demasiado.', champion: 'Únete a las líneas de Roma, con tu fuerza serías general pronto.', kraken: 'Cuando los marinos me hablaron de bestias como tú, nunca creí que fuera posible...' },
    shaolin: { brothers: 'Estoy impresionado de su coordinación.', caesar: 'Necesitas más paz mental.', champion: 'Te mostraré el poder de la mente.', kraken: 'No eres más que una criatura de destrucción y caos...' },
    champion: { brothers: '¿Ustedes aún defienden la entrada de Valdoria?', shaolin: 'Dame lo mejor que tengas.', caesar: '¿Roma? Nunca había oído hablar de ese imperio.', horseman: 'Así que aquí terminaste, caballero. Eras de los mejores guerreros de Valdoria...' },
    horseman: { champion: '¿Te haces llamar a ti mismo campeón?' },
  };
  const BA_SPEAKER = { brothers: 'Valdo y Doro', caesar: 'Julio César', shaolin: 'El Monje Shaolin', champion: 'El Campeón', horseman: 'El Caballero', kraken: 'El Kraken' };
  for (const f of BA_ROSTER) ARENA_NAME[f.id] = f.name; // (the bars and the winner banner read the names from here)
  Object.assign(ARENA_CDS, { caesar: [['🗡️', 'cdStab'], ['🏛️', 'cdPilum'], ['🛡️', 'cdBrace']] });
  const baPick = ['brothers', 'caesar'], baOpt = { map: 'village' }; // (the two fighters, and which map)
  const BA_MAPS = [{ id: 'village', name: 'Aldea', ico: '🏘️', desc: 'Un pueblo donde todo se puede destruir.' }, { id: 'city', name: 'Ciudad', ico: '🏙️', desc: 'Calles, coches y edificios: todo se puede destruir.' }, { id: 'forest', name: 'Bosque', ico: '🌲', desc: 'Árboles, troncos y rocas: todo se puede destruir.' }];

  // ---------- the village: 34 x 14 tiles, walls around, a gate (open road) in the middle of each short side ----------
  const BA_C = 34, BA_R = 14;
  const BARENA = (() => {
    const g = [];
    for (let y = 0; y < BA_R; y++) g.push(new Array(BA_C).fill('.'));
    for (let x = 0; x < BA_C; x++) { g[0][x] = '#'; g[BA_R - 1][x] = '#'; }
    for (let y = 0; y < BA_R; y++) if (y < 6 || y > 8) { g[y][0] = '#'; g[y][BA_C - 1] = '#'; }
    return g.map(r => r.join(''));
  })();
  const BA_KINDS = { // size in tiles and hits it takes (what you can break; houses take the most)
    crate: { w: 1, h: 1, hp: 1 }, barrel: { w: 1, h: 1, hp: 2 }, hay: { w: 1, h: 1, hp: 2 }, fence: { w: 1, h: 1, hp: 1 }, lamp: { w: 1, h: 1, hp: 2 },
    well: { w: 1, h: 1, hp: 6 }, cart: { w: 2, h: 1, hp: 4 }, stall: { w: 2, h: 1, hp: 3 }, house: { w: 3, h: 2, hp: 9 },
    car: { w: 2, h: 1, hp: 5 }, bench: { w: 1, h: 1, hp: 2 }, trash: { w: 1, h: 1, hp: 1 }, hydrant: { w: 1, h: 1, hp: 2 }, tree: { w: 1, h: 1, hp: 3 }, kiosk: { w: 2, h: 1, hp: 3 }, shop: { w: 3, h: 2, hp: 8 }, block: { w: 4, h: 3, hp: 14 },
    bigtree: { w: 2, h: 2, hp: 8 }, pine: { w: 1, h: 1, hp: 3 }, log: { w: 2, h: 1, hp: 4 }, bush: { w: 1, h: 1, hp: 1 }, stump: { w: 1, h: 1, hp: 2 }, rock: { w: 1, h: 1, hp: 6 },
  };
  const BA_BIG = new Set(['house', 'well', 'cart', 'stall', 'car', 'kiosk', 'shop', 'block', 'bigtree', 'log', 'rock']);
  const BA_LAYOUT = [ // [kind, column, row]: the middle of the village (and the road between the gates) stays open for the fight
    ['house', 3, 1], ['house', 9, 1], ['house', 21, 1], ['house', 27, 1], ['house', 5, 11], ['house', 14, 11], ['house', 26, 11],
    ['stall', 15, 2], ['stall', 18, 2], ['well', 17, 4],
    ['cart', 7, 4], ['cart', 24, 9], ['cart', 11, 9],
    ['crate', 2, 4], ['crate', 2, 5], ['crate', 3, 5], ['crate', 31, 9], ['crate', 30, 9], ['crate', 31, 10], ['crate', 12, 3], ['crate', 20, 10], ['crate', 9, 10],
    ['barrel', 2, 9], ['barrel', 3, 10], ['barrel', 30, 4], ['barrel', 31, 4], ['barrel', 22, 10], ['barrel', 9, 4], ['barrel', 24, 4],
    ['hay', 28, 5], ['hay', 5, 9], ['hay', 19, 4], ['hay', 29, 4],
    ['fence', 14, 9], ['fence', 15, 9], ['fence', 20, 5], ['fence', 21, 5], ['fence', 4, 3], ['fence', 29, 10],
    ['lamp', 8, 3], ['lamp', 25, 3], ['lamp', 8, 10], ['lamp', 25, 10],
    ['barrel', 16, 6, 1], ['crate', 22, 8, 1], ['hay', 12, 7, 1], // on the road: break them, no collision
  ];
  const BA_CITY = [ // the city: buildings along both sides, cars and street furniture; the road between the gates stays open
    ['block', 2, 1], ['shop', 7, 1], ['block', 11, 1], ['shop', 16, 1], ['block', 20, 1], ['shop', 25, 1], ['block', 29, 1],
    ['shop', 3, 11], ['block', 8, 10], ['shop', 14, 11], ['block', 19, 10], ['shop', 25, 11], ['block', 29, 10],
    ['car', 6, 5], ['car', 13, 9], ['car', 22, 5], ['car', 27, 9], ['kiosk', 30, 5], ['kiosk', 2, 9],
    ['bench', 9, 4], ['bench', 23, 4], ['bench', 12, 10], ['bench', 23, 10],
    ['trash', 6, 4], ['trash', 17, 4], ['hydrant', 4, 4], ['hydrant', 26, 4], ['hydrant', 7, 10], ['hydrant', 28, 10],
    ['tree', 15, 4], ['tree', 19, 4], ['tree', 15, 10], ['tree', 18, 10], ['lamp', 13, 4], ['lamp', 20, 4], ['lamp', 24, 10], ['lamp', 10, 10],
    ['trash', 11, 7, 1], ['hydrant', 21, 6, 1], ['bench', 16, 8, 1], // on the road: break them, no collision
  ];
  const BA_FOREST = [ // the forest: big trees at the edges, logs, stumps, bushes and rocks; the dirt road in the middle stays open
    ['bigtree', 2, 1], ['bigtree', 6, 1], ['bigtree', 12, 1], ['bigtree', 19, 1], ['bigtree', 25, 1], ['bigtree', 30, 1],
    ['bigtree', 3, 11], ['bigtree', 9, 11], ['bigtree', 15, 11], ['bigtree', 22, 11], ['bigtree', 28, 11],
    ['pine', 9, 3], ['pine', 16, 3], ['pine', 24, 3], ['pine', 4, 4], ['pine', 29, 4], ['pine', 12, 4], ['pine', 21, 4],
    ['pine', 6, 10], ['pine', 13, 9], ['pine', 19, 9], ['pine', 25, 9], ['pine', 31, 9], ['pine', 11, 10],
    ['log', 8, 4], ['log', 26, 4], ['log', 17, 10], ['log', 4, 9],
    ['stump', 15, 5], ['stump', 18, 5], ['stump', 10, 9], ['stump', 23, 9], ['stump', 2, 5], ['stump', 31, 5],
    ['bush', 7, 3], ['bush', 14, 3], ['bush', 20, 3], ['bush', 27, 3], ['bush', 5, 9], ['bush', 21, 10], ['bush', 30, 10], ['bush', 8, 10], ['bush', 3, 4], ['bush', 28, 4],
    ['rock', 13, 5], ['rock', 20, 4], ['rock', 14, 10], ['rock', 24, 5], ['rock', 7, 9], ['rock', 27, 9],
    ['bush', 10, 7, 1], ['bush', 22, 6, 1], ['stump', 16, 8, 1], // on the path: break them, no collision
  ];
  function baBuildProps() {
    const list = [];
    for (const [kind, tx, ty, soft] of (arena.map === 'forest' ? BA_FOREST : arena.map === 'city' ? BA_CITY : BA_LAYOUT)) {
      const K = BA_KINDS[kind], p = { kind, tx, ty, soft: !!soft, w: K.w, h: K.h, hp: K.hp, maxHp: K.hp, shk: 0, cd: 0, dead: false, seed: hash(tx * 7, ty * 13) };
      p.x = tx * TILE; p.y = ty * TILE; p.pw = K.w * TILE; p.ph = K.h * TILE;
      if (!soft) for (let y = ty; y < ty + K.h; y++) for (let x = tx; x < tx + K.w; x++) if (grid[y] && grid[y][x] === 0) grid[y][x] = 1;
      list.push(p);
    }
    return list;
  }
  function baHitProp(p, n) { // something hit it: it shakes, and breaks when it runs out of hits
    if (p.dead) return;
    p.hp -= n; p.shk = .3; p.cd = .3;
    const cx = p.x + p.pw / 2, cy = p.y + p.ph / 2, col = p.kind === 'house' || p.kind === 'well' || p.kind === 'shop' || p.kind === 'block' ? [190, 175, 150] : p.kind === 'car' ? [150, 160, 175] : p.kind === 'bigtree' || p.kind === 'pine' || p.kind === 'bush' ? [80, 140, 60] : p.kind === 'rock' ? [140, 140, 135] : [190, 140, 80];
    burst(cx, cy, 6 + p.w * 2, col); sfx('hit');
    if (p.hp > 0) return;
    p.dead = true; const big = BA_BIG.has(p.kind);
    if (!p.soft) for (let y = p.ty; y < p.ty + p.h; y++) for (let x = p.tx; x < p.tx + p.w; x++) if (grid[y]) grid[y][x] = 0;
    arena.rubble.push({ x: p.x, y: p.y, w: p.pw, h: p.ph, kind: p.kind, seed: p.seed });
    burst(cx, cy, 14 + p.w * p.h * 8, col); shake = Math.max(shake, big ? .4 : .12); sfx(big ? 'brazier' : 'kill');
    for (let k = 0; k < 4 + p.w * p.h * 2; k++) smoke.push({ x: cx + (Math.random() - .5) * p.pw * .8, y: cy + (Math.random() - .5) * p.ph * .6, vx: (Math.random() - .5) * 40, vy: -20 - Math.random() * 20, life: 0, max: .7 + Math.random() * .4, size: 4 + Math.random() * 5 });
  }
  const baNear = (p, x, y) => Math.hypot(Math.max(p.x - x, 0, x - (p.x + p.pw)), Math.max(p.y - y, 0, y - (p.y + p.ph))); // distance from a point to the box of a prop
  function baProps(dt) { // what breaks them: blows in front of a fighter, javelins and arrows, and a fighter crashing into them at speed
    const A = arena, fighters = heroes.filter(o => o.main && o.state !== 'dead' && !o.hold);
    for (const p of A.props) {
      if (p.dead) continue; p.shk = Math.max(0, p.shk - dt); p.cd = Math.max(0, p.cd - dt); if (p.cd > 0) continue;
      let hit = false;
      for (const o of fighters) {
        const striking = o.state === 'swing' || o.ws === 'stab' || o.ws === 'brace' || o.state === 'bash' || o.state === 'slam', fast = Math.hypot(o.vx || 0, o.vy || 0) > 150;
        if (striking && baNear(p, o.x + (o.face || 1) * 16, o.y) < 14) { hit = true; break; }
        if (fast && baNear(p, o.x, o.y) < 14) { hit = true; break; }
      }
      if (!hit) for (const a of arrows) if (baNear(p, a.x, a.y) < 6) { hit = true; break; }
      if (hit) baHitProp(p, 1);
    }
  }

  // ---------- the entrances: each fighter walks in through a gate, stops, and (if he has something to say about who he faces) says it. Nobody can attack until both are in. ----------
  function baSpawn(id, team, side) { // returns the units that came in, each with where it walks to
    const xT = (side < 0 ? 10.5 : 23.5) * TILE, x0 = xT + side * 4 * TILE, out = []; // (they appear only a normal walk away: about 4 tiles in 2.6 s)
    if (id === 'brothers') {
      [['bsword', 6.3, 0], ['bshield', 7.7, side * -1.2]].forEach(([gv, ty, dx]) => {
        spawnHero('golden', x0, ty * TILE); const h = heroes[heroes.length - 1]; brSetup(h, gv, null);
        Object.assign(h, { team, main: true, inv: 0, face: -side, enterTo: null, hp: gv === 'bsword' ? 1094 : 1499, maxHp: gv === 'bsword' ? 1094 : 1499, dmg: gv === 'bsword' ? 17.9 : 10.3 });
        out.push({ h, x0, y: ty * TILE, x1: xT + dx * TILE });
      });
    } else if (id === 'caesar') {
      spawnHero('knight', x0, 7 * TILE); const h = heroes[heroes.length - 1];
      Object.assign(h, { team, main: true, inv: 0, cs: true, mini: true, title: ' ', r: 11, speed: 52, face: -side, lock: false, cdStab: 2, cdPilum: 3, cdBrace: 8, rallies: 0, rallyAt: .5, ws: 'walk', wt: 0, vx: 0, vy: 0, hp: 3000, maxHp: 3000, dmg: 24 });
      out.push({ h, x0, y: 7 * TILE, x1: xT });
    } else if (id === 'horseman') { // the first boss of the waves, on his horse
      spawnHero('horseman', x0, 7 * TILE); const h = heroes[heroes.length - 1];
      Object.assign(h, { team, main: true, inv: 0, face: -side, hp: 2800, maxHp: 2800, dmg: 24, ws: 'walk', wt: 0, vx: 0, vy: 0 });
      out.push({ h, x0, y: 7 * TILE, x1: xT });
    } else if (id === 'champion') { // the champion of the waves (the one from the dungeon's wave 40)
      spawnHero('boss', x0, 7 * TILE); const h = heroes[heroes.length - 1];
      Object.assign(h, { team, main: true, inv: 0, face: -side, hp: 2900, maxHp: 2900, dmg: 26, dk: 1.5, sc: 1.12, bossName: 'El Campeón', bossIcon: '⚔️', barCol: '#3f86e8', barColE: '#ff3b3b', drawFn: drawChampion, ws: 'walk', wt: 0, vx: 0, vy: 0 });
      out.push({ h, x0, y: 7 * TILE, x1: xT });
    }
    return out;
  }
  function baBegin(i) { // the next fighter starts walking in
    const A = arena, S = A.bs, id = A.picks[i], team = i ? 'B' : 'A', side = i ? 1 : -1;
    S.i = i; S.t = 0; S.dur = 2.6;
    if (id === 'kraken') { // his own entrance from the old arena: a pool opens, thunder strikes and he rises with his arms (same weight as the others: 2800 life, 25 damage)
      const x = (side < 0 ? 10.5 : 23.5) * TILE; S.st = 'cine'; S.units = [];
      introBoss(id, x, 7 * TILE, side, team, h => { h.team = team; h.inv = 0; h.main = true; h.face = -side; h.hp = h.maxHp = 2800; h.dmg = 25; });
      return;
    }
    if (id === 'shaolin') { // his own entrance from the old arena: he meditates on a rock and leaps down (a short scene)
      const x = (side < 0 ? 10.5 : 23.5) * TILE; S.st = 'cine'; S.units = [];
      introBoss(id, x, 7 * TILE, side, team, h => { h.team = team; h.inv = 0; h.main = true; h.face = -side; h.hp = h.maxHp = 3200; h.dmg = 25; }); return; // (same weight as the others: about 3000 life and 25 damage, a bit more or less by character)
    }
    S.st = 'walk'; S.units = baSpawn(id, team, side); for (const u of S.units) burst(u.x0, u.y - 10, 18, [230, 220, 190]);
    say(`¡${ARENA_NAME[id]}!`, i ? '#8ab8ff' : '#ff8a7a', true); if (id === 'caesar') romeSnd('horn'); else sfx('portal');
  }
  function baTalk(S) { // he has arrived: if he has something to say about who he faces, he says it
    const A = arena; bannerT = 0; S.st = 'talk'; S.t = 0; for (const u of S.units) { u.h.vx = 0; u.h.wvx = 0; u.h.walk = false; } shake = Math.max(shake, .2);
    const me = A.picks[S.i], foe = A.picks[1 - S.i], line = BA_LINES[me] && BA_LINES[me][foe] || (me === 'horseman' ? '¡Por Valdoria!!!' : ''); // (the horseman has no words for most, but he always has this one)
    S.dur = line ? 3.4 : 1; if (line) A.says = [{ units: S.units.map(u => u.h), who: BA_SPEAKER[me], txt: line, t: 0, life: 3.2 }];
  }
  function baIntro(dt) {
    const A = arena; for (const o of heroes) o.hold = true;
    if (!A.bs) { A.wait -= dt; if (A.wait > 0) return; A.bs = {}; A.order = A.picks[0] === 'horseman' && A.picks[1] === 'champion' ? [1, 0] : [0, 1]; baBegin(A.order[0]); return; } // (only this pair has an order: the champion speaks first and the horseman answers)
    const S = A.bs; S.t += dt;
    if (S.st === 'cine') { // (the monk's scene runs on its own: when it ends, he talks)
      if (!cine) { S.units = heroes.filter(o => o.main && (o.type === 'shaolin' || o.type === 'kraken') && o.team === (S.i ? 'B' : 'A')).map(h => ({ h })); A.focus = null; baTalk(S); }
      return;
    }
    const mx = S.units.reduce((t, u) => t + u.h.x, 0) / S.units.length, my = S.units.reduce((t, u) => t + u.h.y, 0) / S.units.length; A.focus = { x: mx, y: my };
    if (S.st === 'walk') {
      const k = Math.min(1, S.t / S.dur), e = 1 - (1 - k) * (1 - k);
      for (const u of S.units) { const nx = u.x0 + (u.x1 - u.x0) * e; u.h.wvx = (nx - u.h.x) / Math.max(dt, .001); u.h.x = nx; u.h.y = u.y; u.h.walk = k < 1; u.h.face = u.x1 > u.x0 ? 1 : -1; } // (wvx: the walking pace, put on vx when drawing so the legs move)
      if (k >= 1) baTalk(S);
    } else if (S.st === 'talk') {
      if (S.t >= S.dur) {
        A.says = [];
        if (S.i === A.order[0]) { A.bs = {}; baBegin(A.order[1]); }
        else { A.focus = null; A.idx = 2; say('¡A pelear!', '#ff6a3a', true); A.phase = 'fight'; for (const o of heroes) o.hold = false; }
      }
    }
  }
  function baKrakenSweep() { // everything the Kraken touches visually (its pool, its arms and where they lash, the whirlpool) is destroyed
    const A = arena, zones = [];
    for (const k of heroes) {
      if (k.type !== 'kraken' || !k.small || k.state === 'dead') continue;
      const sc = .42, pk = (k.poolK === undefined ? 1 : k.poolK) * (k.rise > 0 || k.poolK > 0 ? 1 : 0);
      if (pk > .05) zones.push([k.x, k.y + 6 * sc, 175 * sc * pk, 68 * sc * pk]); // the pool it rises from
      if (k.pool) zones.push([k.pool.x, k.pool.y + 4, 62 * Math.min(1, k.pool.t * 3), 26 * Math.min(1, k.pool.t * 3)]); // the whirlpool under its rival
      if (k.state === 'gSlam' && k.gx !== undefined) zones.push([k.gx, k.gy, 44, 44]); // the giant tentacle lashing down
      for (const a of k.arms || []) {
        if (a.hidden || a.state === 'dead') continue;
        zones.push([a.bx, a.by + 4, 12 * 1.8, 12 * .8]); // the churning water where an arm comes out
        for (let i = 0; i <= 5; i++) zones.push([a.bx + (a.tipX - a.bx) * i / 5, a.by + (a.tipY - a.by) * i / 5, 13, 13]); // the arm itself
      }
    }
    if (!zones.length) return;
    for (const p of A.props) {
      if (p.dead) continue;
      for (const [zx, zy, rx, ry] of zones) {
        const dx = Math.max(p.x - zx, 0, zx - (p.x + p.pw)), dy = Math.max(p.y - zy, 0, zy - (p.y + p.ph));
        if (rx > 0 && ry > 0 && (dx / rx) * (dx / rx) + (dy / ry) * (dy / ry) < 1) { baHitProp(p, p.maxHp + 99); break; }
      }
    }
  }
  function baUpdate(dt) { // every frame of the Boss Arena (after updateFan): the entrances, then the village that breaks
    const A = arena;
    for (const s of A.says || []) s.t += dt;
    if (A.phase === 'intro' || A.phase === 'fight') baKrakenSweep();
    if (A.phase === 'intro') baIntro(dt); else if (A.phase === 'fight') baProps(dt);
    else for (const p of A.props) p.shk = Math.max(0, p.shk - dt);
  }

  // ---------- the panel of the portal ----------
  function renderBossArenaPick() {
    shopGold.textContent = '⚔️'; shopItems.innerHTML = '';
    const grid = document.createElement('div'); grid.className = 'alm-grid';
    for (const f of BA_ROSTER) {
      const b = document.createElement('button'); b.className = 'alm-tile arena-tile';
      const i = baPick.indexOf(f.id), j = baPick.lastIndexOf(f.id);
      const tag = i < 0 ? '' : i !== j ? '<b style="background:#7a3aa0">Ambos</b>' : `<b style="background:${i ? '#3f8cff' : '#e8402e'}">${i ? 'Azul' : 'Rojo'}</b>`;
      if (i >= 0) b.style.borderColor = i !== j ? '#b86aff' : i ? '#3f8cff' : '#e8402e';
      b.innerHTML = `<span style="font-size:34px;line-height:1.2">${f.ico}</span><span>${f.name}</span>${tag}`; b.title = f.desc;
      b.addEventListener('click', () => { baPick.push(f.id); if (baPick.length > 2) baPick.shift(); renderBossArenaPick(); });
      grid.appendChild(b);
    }
    shopItems.appendChild(grid);
    const mp = document.createElement('div'); mp.style.cssText = 'display:flex;gap:8px;margin:10px 0 4px'; // the map
    for (const M of BA_MAPS) { const b = document.createElement('button'), on = baOpt.map === M.id; b.textContent = `${M.ico} ${M.name}`; b.title = M.desc; b.style.cssText = `flex:1;padding:10px 6px;border-radius:12px;font:inherit;font-weight:bold;border:2px solid ${on ? '#ffd34a' : '#6a5a4a'};background:${on ? '#5a4210' : '#2a2018'};color:#fff2d0`; b.addEventListener('click', () => { baOpt.map = M.id; renderBossArenaPick(); }); mp.appendChild(b); }
    shopItems.appendChild(mp);
    const vs = document.createElement('div'); vs.className = 'arena-vs';
    vs.textContent = `${baPick[0] ? ARENA_NAME[baPick[0]] : '?'}  ⚔️  ${baPick[1] ? ARENA_NAME[baPick[1]] : '?'}`; shopItems.appendChild(vs);
    const sc = document.createElement('div'); sc.className = 'desc'; sc.style.cssText = 'text-align:center;opacity:.85;padding:4px 0 8px'; sc.textContent = BA_MAPS.find(M => M.id === baOpt.map).desc; shopItems.appendChild(sc);
    const go = document.createElement('button'); go.className = 'arena-btn'; go.textContent = '⚔️ ¡A la Boss Arena!'; go.disabled = baPick.length < 2;
    go.addEventListener('click', () => { closeShop(); travel('barena'); }); shopItems.appendChild(go);
  }
  function baEnter() { // (called by doTravel)
    loadMap('barena'); calm = false; wave = 10; city = null; citizens = []; minions = []; torches = [];
    dragon.x = 17 * TILE; dragon.y = 12 * TILE; dragon.vx = dragon.vy = 0;
    arena = { picks: baPick.slice(0, 2), map: baOpt.map, v2: true, idx: 0, phase: 'intro', me: dragon, wait: 0.8, endT: 0, says: [], rubble: [], focus: null, props: [] };
    arena.props = baBuildProps();
    for (const el of [fireBtn, clawBtn, flyBtn, awakeBtn]) el.style.visibility = 'hidden';
    quickSumEl.style.display = 'none'; upBtnEl.hidden = true; minBtnEl.hidden = true; document.getElementById('almBtn').hidden = true;
    say('¡Boss Arena!', '#ffcf6b', true);
  }

  // ---------- drawing: the ground (once), then rubble, props and words ----------
  function drawBarenaTiles(m) {
    if (baOpt.map === 'city') { drawBaCityTiles(m); return; }
    if (baOpt.map === 'forest') { drawBaForestTiles(m); return; }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 91, y + 17), ch = MAP[y][x];
      if (ch === '#') { // the village wall: stone blocks with a mossy top
        const b = 96 + Math.floor(r * 22); m.fillStyle = `rgb(${b},${b - 6},${b - 16})`; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = 'rgba(0,0,0,.22)'; m.fillRect(px, py + 15, TILE, 2); m.fillRect(px + (y % 2 ? 8 : 20), py, 2, 15); m.fillRect(px + (y % 2 ? 24 : 10), py + 17, 2, 15);
        if (y === 0 || x === 0 || x === COLS - 1) { m.fillStyle = 'rgba(80,130,60,.5)'; m.fillRect(px, py, TILE, 4); }
        continue;
      }
      const road = y >= 6 && y <= 8, plaza = Math.hypot((x + .5 - 17) / 7.5, (y + .5 - 7) / 4.2) < 1;
      if (plaza) { const b = 150 + Math.floor(r * 26); m.fillStyle = `rgb(${b},${b - 8},${b - 26})`; m.fillRect(px, py, TILE, TILE); m.strokeStyle = 'rgba(70,55,40,.35)'; m.lineWidth = 1; m.strokeRect(px + .5 + (y % 2 ? 6 : 0), py + .5, 14, 14); m.strokeRect(px + 15.5 + (y % 2 ? 6 : 0), py + 15.5, 14, 14); }
      else if (road) { const b = 138 + Math.floor(r * 22); m.fillStyle = `rgb(${b},${b - 36},${b - 74})`; m.fillRect(px, py, TILE, TILE); m.fillStyle = 'rgba(70,45,20,.18)'; m.fillRect(px + r * 20, py + 8 + r * 14, 6, 2); }
      else { m.fillStyle = `rgb(${86 + Math.floor(r * 18)},${142 + Math.floor(r * 22)},${66 + Math.floor(r * 14)})`; m.fillRect(px, py, TILE, TILE); if (r > .72) { m.fillStyle = 'rgba(40,100,40,.45)'; m.fillRect(px + r * 22, py + 6 + r * 14, 2, 4); m.fillRect(px + r * 22 + 3, py + 8 + r * 14, 2, 3); } if (r < .05) { m.fillStyle = '#f2e060'; m.fillRect(px + 10, py + 12, 3, 3); } }
    }
    for (let y = 6; y <= 8; y++) for (const gx of [0, COLS - 1]) { m.fillStyle = '#7a5530'; m.fillRect(gx * TILE + (gx ? 0 : 24), y === 6 ? y * TILE : y * TILE, 8, TILE); }
  }
  function drawBaForestTiles(m) { // the forest: deep green grass, a dirt road between the gates, and a wall of dense trees around
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 55, y + 29), ch = MAP[y][x];
      if (ch === '#') { m.fillStyle = `rgb(${24 + Math.floor(r * 10)},${64 + Math.floor(r * 20)},${34 + Math.floor(r * 10)})`; m.fillRect(px, py, TILE, TILE); m.fillStyle = '#4a3220'; m.fillRect(px + 13, py + 18, 6, 14); m.fillStyle = `rgb(${34 + Math.floor(r * 14)},${100 + Math.floor(r * 26)},${48 + Math.floor(r * 12)})`; m.beginPath(); m.arc(px + 16, py + 14, 13, 0, 6.3); m.fill(); m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.arc(px + 20, py + 18, 8, 0, 6.3); m.fill(); continue; }
      const road = y >= 6 && y <= 8;
      if (road) { const b = 118 + Math.floor(r * 20); m.fillStyle = `rgb(${b},${b - 30},${b - 66})`; m.fillRect(px, py, TILE, TILE); m.fillStyle = 'rgba(60,40,20,.2)'; m.fillRect(px + r * 20, py + 8 + r * 14, 6, 2); }
      else { m.fillStyle = `rgb(${50 + Math.floor(r * 16)},${108 + Math.floor(r * 24)},${50 + Math.floor(r * 12)})`; m.fillRect(px, py, TILE, TILE); if (r > .6) { m.fillStyle = 'rgba(20,70,30,.5)'; m.fillRect(px + r * 22, py + 6 + r * 14, 2, 5); m.fillRect(px + 4 + r * 14, py + 14 + r * 10, 2, 4); } if (r > .93) { m.fillStyle = ['#ffe070', '#ff8a9a', '#fff'][Math.floor(r * 1000) % 3]; m.beginPath(); m.arc(px + 8 + r * 12, py + 10 + r * 10, 2, 0, 6.3); m.fill(); } }
    }
  }
  function drawBaCityTiles(m) { // the city: concrete walls, pavement behind the buildings, sidewalks, and a road with its lane marks and a crossing
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 33, y + 71), ch = MAP[y][x];
      if (ch === '#') { const b = 62 + Math.floor(r * 18); m.fillStyle = `rgb(${b},${b + 2},${b + 10})`; m.fillRect(px, py, TILE, TILE); m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(px, py + 15, TILE, 2); m.fillRect(px + (y % 2 ? 6 : 18), py, 2, 15); if (r > .85) { m.fillStyle = 'rgba(230,90,120,.5)'; m.fillRect(px + 6, py + 20, 14, 3); } continue; }
      const road = y >= 5 && y <= 9, walk = y === 4 || y === 10;
      if (road) { const b = 70 + Math.floor(r * 10); m.fillStyle = `rgb(${b},${b},${b + 6})`; m.fillRect(px, py, TILE, TILE); if (y === 7 && x % 3 !== 2 && !(x >= 15 && x <= 18)) { m.fillStyle = '#e8d060'; m.fillRect(px + 2, py + 14, 22, 3); } if (x >= 15 && x <= 18) { m.fillStyle = 'rgba(240,240,240,.8)'; for (let k = 0; k < 4; k++) m.fillRect(px + 3 + k * 7, py + 2, 4, 28); } }
      else if (walk) { const b = 176 + Math.floor(r * 16); m.fillStyle = `rgb(${b},${b},${b - 6})`; m.fillRect(px, py, TILE, TILE); m.strokeStyle = 'rgba(60,60,70,.3)'; m.strokeRect(px + .5, py + .5, TILE - 1, TILE - 1); m.fillStyle = 'rgba(120,120,130,.6)'; m.fillRect(px, y === 4 ? py + 28 : py, TILE, 4); }
      else { const b = 128 + Math.floor(r * 14); m.fillStyle = `rgb(${b},${b},${b + 4})`; m.fillRect(px, py, TILE, TILE); m.strokeStyle = 'rgba(50,50,60,.25)'; m.strokeRect(px + .5, py + .5, TILE - 1, TILE - 1); }
    }
  }
  function baDrawRubble(R) { // what is left of something that broke
    const col = R.kind === 'house' || R.kind === 'well' || R.kind === 'shop' || R.kind === 'block' ? ['#8a8478', '#6a655a', '#4a4036'] : R.kind === 'car' ? ['#5a5e68', '#3a3a44', '#2a2a30'] : R.kind === 'bigtree' || R.kind === 'pine' || R.kind === 'bush' ? ['#3a8a48', '#2a6a36', '#6a4a2a'] : R.kind === 'rock' ? ['#8a8a86', '#6a6a66', '#4a4a48'] : ['#8a5a2a', '#6a4220', '#3a2a1a'];
    ctx.save(); ctx.fillStyle = 'rgba(30,20,10,.28)'; ctx.beginPath(); ctx.ellipse(R.x + R.w / 2, R.y + R.h * .6, R.w * .46, R.h * .34, 0, 0, 6.3); ctx.fill();
    const n = 4 + R.w / 8; for (let k = 0; k < n; k++) { const a = hash(k + R.seed * 99, 3), b = hash(k, R.seed * 77 + 5); ctx.fillStyle = col[k % 3]; ctx.save(); ctx.translate(R.x + 4 + a * (R.w - 8), R.y + R.h * .3 + b * R.h * .55); ctx.rotate(a * 6); ctx.fillRect(-4, -1.5, 8 + b * 6, 3); ctx.restore(); }
    ctx.restore();
  }
  function baDrawProp(p, time) {
    const x = p.x + (p.shk > 0 ? Math.sin(time * 60) * 2 * p.shk / .3 : 0), y = p.y, w = p.pw, h = p.ph, cx = x + w / 2, bot = y + h;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(cx, bot - 2, w * .46, 5, 0, 0, 6.3); ctx.fill();
    switch (p.kind) {
      case 'crate': ctx.fillStyle = '#a8763a'; ctx.fillRect(x + 4, y + 6, 24, 22); ctx.strokeStyle = '#6a4420'; ctx.lineWidth = 2; ctx.strokeRect(x + 5, y + 7, 22, 20); ctx.beginPath(); ctx.moveTo(x + 5, y + 7); ctx.lineTo(x + 27, y + 27); ctx.moveTo(x + 27, y + 7); ctx.lineTo(x + 5, y + 27); ctx.stroke(); break;
      case 'barrel': ctx.fillStyle = '#8a5a2c'; ctx.beginPath(); ctx.ellipse(cx, y + 17, 11, 13, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#6a4220'; ctx.fillRect(x + 5, y + 10, 22, 2.5); ctx.fillRect(x + 5, y + 21, 22, 2.5); ctx.fillStyle = '#b07a40'; ctx.beginPath(); ctx.ellipse(cx, y + 6, 9, 3.5, 0, 0, 6.3); ctx.fill(); break;
      case 'hay': ctx.fillStyle = '#d8b84a'; ctx.beginPath(); ctx.moveTo(x + 3, y + 28); ctx.quadraticCurveTo(x + 4, y + 6, cx, y + 5); ctx.quadraticCurveTo(x + 28, y + 6, x + 29, y + 28); ctx.fill(); ctx.strokeStyle = '#a88a28'; ctx.lineWidth = 1.2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 8 + k * 5, y + 26); ctx.lineTo(x + 10 + k * 4, y + 12); ctx.stroke(); } break;
      case 'fence': ctx.fillStyle = '#8a6030'; ctx.fillRect(x + 3, y + 8, 4, 20); ctx.fillRect(x + 25, y + 8, 4, 20); ctx.fillRect(x, y + 12, 32, 3.5); ctx.fillRect(x, y + 20, 32, 3.5); break;
      case 'lamp': ctx.fillStyle = '#4a3a2a'; ctx.fillRect(cx - 2, y + 8, 4, 22); ctx.fillStyle = '#ffd86a'; ctx.fillRect(cx - 5, y + 2, 10, 10); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.5; ctx.strokeRect(cx - 5, y + 2, 10, 10); ctx.fillStyle = 'rgba(255,220,120,.25)'; ctx.beginPath(); ctx.arc(cx, y + 7, 13, 0, 6.3); ctx.fill(); break;
      case 'well': ctx.fillStyle = '#8a8478'; ctx.beginPath(); ctx.ellipse(cx, y + 20, 14, 9, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1a2a3a'; ctx.beginPath(); ctx.ellipse(cx, y + 18, 9, 5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#6a4a28'; ctx.fillRect(x + 3, y - 4, 3, 24); ctx.fillRect(x + 26, y - 4, 3, 24); ctx.fillStyle = '#a03a2a'; ctx.beginPath(); ctx.moveTo(x - 2, y - 2); ctx.lineTo(cx, y - 12); ctx.lineTo(x + 34, y - 2); ctx.fill(); break;
      case 'cart': ctx.fillStyle = '#8a5a2c'; ctx.fillRect(x + 4, y + 8, w - 8, 14); ctx.fillStyle = '#6a4220'; ctx.fillRect(x + 4, y + 8, w - 8, 3); ctx.fillStyle = '#d8b84a'; for (let k = 0; k < 4; k++) ctx.fillRect(x + 8 + k * 12, y + 3, 9, 6); for (const wx of [x + 14, x + w - 14]) { ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.arc(wx, y + 26, 7, 0, 6.3); ctx.fill(); ctx.fillStyle = '#a87a40'; ctx.beginPath(); ctx.arc(wx, y + 26, 3.5, 0, 6.3); ctx.fill(); } ctx.fillStyle = '#6a4220'; ctx.fillRect(x - 6, y + 14, 12, 2.5); break;
      case 'stall': ctx.fillStyle = '#7a5a30'; ctx.fillRect(x + 4, y + 8, 3, 22); ctx.fillRect(x + w - 7, y + 8, 3, 22); ctx.fillStyle = '#a87a40'; ctx.fillRect(x + 4, y + 18, w - 8, 10); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#f4f0e6' : '#c8382a'; ctx.fillRect(x + 2 + k * ((w - 4) / 6), y + 2, (w - 4) / 6 + .5, 12); } ctx.fillStyle = '#e8a030'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x + 12 + k * 12, y + 17, 3.5, 0, 6.3); ctx.fill(); } break;
      case 'car': { const col = ['#c8382a', '#2f6ad8', '#e8c030', '#3a9a5a', '#7a4ab8', '#dde2e8'][Math.floor(p.seed * 6)]; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 3, y + 10, w - 6, 18, 5); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.roundRect(x + 16, y + 3, w - 32, 12, 4); ctx.fill(); ctx.fillStyle = '#9ad8ee'; ctx.fillRect(x + 19, y + 5, w - 38, 8); ctx.fillStyle = '#1a1a22'; for (const wx of [x + 14, x + w - 14]) { ctx.beginPath(); ctx.arc(wx, y + 28, 5, 0, 6.3); ctx.fill(); } ctx.fillStyle = '#ffe8a0'; ctx.fillRect(x + w - 6, y + 16, 3, 4); ctx.fillStyle = '#e04040'; ctx.fillRect(x + 3, y + 16, 3, 4); break; }
      case 'bench': ctx.fillStyle = '#7a5a30'; ctx.fillRect(x + 4, y + 14, 24, 5); ctx.fillRect(x + 4, y + 8, 24, 4); ctx.fillStyle = '#3a3a44'; ctx.fillRect(x + 6, y + 19, 3, 9); ctx.fillRect(x + 23, y + 19, 3, 9); break;
      case 'trash': ctx.fillStyle = '#4a6a58'; ctx.beginPath(); ctx.roundRect(x + 8, y + 10, 16, 18, 3); ctx.fill(); ctx.fillStyle = '#34493e'; ctx.fillRect(x + 6, y + 8, 20, 4); ctx.fillStyle = '#6a8a78'; ctx.fillRect(x + 11, y + 14, 2, 10); ctx.fillRect(x + 19, y + 14, 2, 10); break;
      case 'hydrant': ctx.fillStyle = '#d03a2a'; ctx.beginPath(); ctx.roundRect(x + 11, y + 10, 10, 18, 3); ctx.fill(); ctx.beginPath(); ctx.arc(cx, y + 10, 6, Math.PI, 0); ctx.fill(); ctx.fillRect(x + 6, y + 16, 20, 4); ctx.fillStyle = '#f2c8a0'; ctx.fillRect(x + 13, y + 6, 6, 2); break;
      case 'tree': ctx.fillStyle = '#6a4a2a'; ctx.fillRect(cx - 2, y + 16, 4, 12); ctx.fillStyle = '#3a8a48'; ctx.beginPath(); ctx.arc(cx, y + 11, 11, 0, 6.3); ctx.fill(); ctx.fillStyle = '#4aa858'; ctx.beginPath(); ctx.arc(cx - 3, y + 8, 6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#8a8a96'; ctx.fillRect(x + 8, y + 26, 16, 4); break;
      case 'bigtree': ctx.fillStyle = '#5a3a20'; ctx.fillRect(cx - 5, y + 36, 10, 26); for (const [ox, oy, r, c] of [[-14, 30, 16, '#2a6a38'], [14, 30, 16, '#2a6a38'], [0, 20, 20, '#3a8a46'], [-8, 10, 14, '#4aa858'], [9, 12, 13, '#4aa858']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + ox, y + oy, r, 0, 6.3); ctx.fill(); } break;
      case 'pine': ctx.fillStyle = '#5a3a20'; ctx.fillRect(cx - 2, y + 22, 4, 8); for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#2a6a38', '#348844', '#44a054'][k]; ctx.beginPath(); ctx.moveTo(cx, y + 2 + k * 6); ctx.lineTo(cx + 12 - k * 1.5, y + 14 + k * 6); ctx.lineTo(cx - 12 + k * 1.5, y + 14 + k * 6); ctx.closePath(); ctx.fill(); } break;
      case 'log': ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.roundRect(x + 3, y + 12, w - 6, 16, 7); ctx.fill(); ctx.fillStyle = 'rgba(40,20,5,.3)'; for (let k = 0; k < 4; k++) ctx.fillRect(x + 12 + k * 12, y + 14, 2, 12); ctx.fillStyle = '#d2a468'; ctx.beginPath(); ctx.ellipse(x + w - 7, y + 20, 5, 8, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#6a4220'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x + w - 7, y + 20, 2.5, 4, 0, 0, 6.3); ctx.stroke(); break;
      case 'bush': ctx.fillStyle = '#2f7a3a'; ctx.beginPath(); ctx.arc(cx - 6, y + 20, 9, 0, 6.3); ctx.arc(cx + 6, y + 20, 9, 0, 6.3); ctx.arc(cx, y + 14, 9, 0, 6.3); ctx.fill(); ctx.fillStyle = '#4aa858'; ctx.beginPath(); ctx.arc(cx - 3, y + 13, 5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#d83a4a'; ctx.fillRect(cx + 4, y + 18, 3, 3); ctx.fillRect(cx - 8, y + 21, 3, 3); break;
      case 'stump': ctx.fillStyle = '#6a4424'; ctx.fillRect(x + 8, y + 14, 16, 14); ctx.fillStyle = '#d2a468'; ctx.beginPath(); ctx.ellipse(cx, y + 14, 8, 4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#8a6030'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, y + 14, 4, 2, 0, 0, 6.3); ctx.stroke(); break;
      case 'rock': ctx.fillStyle = '#7e8082'; ctx.beginPath(); ctx.moveTo(x + 4, y + 28); ctx.lineTo(x + 7, y + 14); ctx.lineTo(x + 15, y + 8); ctx.lineTo(x + 25, y + 12); ctx.lineTo(x + 29, y + 28); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#a4a6a8'; ctx.beginPath(); ctx.moveTo(x + 7, y + 14); ctx.lineTo(x + 15, y + 8); ctx.lineTo(x + 18, y + 16); ctx.lineTo(x + 10, y + 20); ctx.closePath(); ctx.fill(); break;
      case 'kiosk': ctx.fillStyle = '#d8d0c0'; ctx.fillRect(x + 4, y + 10, w - 8, 20); ctx.fillStyle = '#2a8ab8'; for (let k = 0; k < 5; k++) ctx.fillRect(x + 2 + k * ((w - 4) / 5), y + 3, (w - 4) / 5 + .5, 9); ctx.fillStyle = '#f4d060'; ctx.fillRect(x + 10, y + 16, w - 20, 8); ctx.fillStyle = '#c8382a'; ctx.fillRect(x + 14, y + 18, 8, 4); ctx.fillStyle = '#3a8a48'; ctx.fillRect(x + 28, y + 18, 8, 4); break;
      case 'shop': {
        ctx.fillStyle = ['#c8a888', '#a8b8c8', '#c8c0a0'][Math.floor(p.seed * 3)]; ctx.fillRect(x + 2, y + 8, w - 4, h - 8); ctx.fillStyle = '#4a4a56'; ctx.fillRect(x, y + 2, w, 8);
        ctx.fillStyle = '#7ac0e0'; ctx.fillRect(x + 8, y + 34, w - 40, 22); ctx.strokeStyle = '#3a3a46'; ctx.lineWidth = 1.5; ctx.strokeRect(x + 8, y + 34, w - 40, 22);
        ctx.fillStyle = '#5a3a28'; ctx.fillRect(x + w - 26, y + 32, 16, h - 32); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#f4f0e6' : '#d8402e'; ctx.fillRect(x + 6 + k * ((w - 12) / 6), y + 22, (w - 12) / 6 + .5, 9); } ctx.fillStyle = '#ffe8a0'; ctx.fillRect(x + 12, y + 12, w - 24, 7); break;
      }
      case 'block': {
        ctx.fillStyle = ['#8a8fa0', '#a0856f', '#7f9a98'][Math.floor(p.seed * 3)]; ctx.fillRect(x + 1, y + 4, w - 2, h - 4); ctx.fillStyle = '#4a4a58'; ctx.fillRect(x - 1, y, w + 2, 6);
        for (let r2 = 0; r2 < 2; r2++) for (let c2 = 0; c2 < 4; c2++) { const lit = hash(c2 + p.tx, r2 + p.ty * 3) > .5; ctx.fillStyle = lit ? '#ffe8a0' : '#6aa8c8'; ctx.fillRect(x + 8 + c2 * 29, y + 12 + r2 * 26, 18, 16); ctx.strokeStyle = '#3a3a48'; ctx.lineWidth = 1.2; ctx.strokeRect(x + 8 + c2 * 29, y + 12 + r2 * 26, 18, 16); }
        ctx.fillStyle = '#3a3a46'; ctx.fillRect(cx - 8, y + h - 20, 16, 20); ctx.fillStyle = '#7ac0e0'; ctx.fillRect(cx - 6, y + h - 18, 12, 14); break;
      }
      case 'house': {
        ctx.fillStyle = '#d8c8a8'; ctx.fillRect(x + 2, y + 26, w - 4, h - 28); ctx.fillStyle = '#8a6a48'; ctx.fillRect(x + 2, y + 26, w - 4, 3);
        ctx.fillStyle = '#6a4220'; ctx.fillRect(cx - 8, y + h - 26, 16, 26); ctx.fillStyle = '#d4a020'; ctx.fillRect(cx + 4, y + h - 14, 2.5, 2.5);
        for (const wx of [x + 12, x + w - 28]) { ctx.fillStyle = '#7ac0e0'; ctx.fillRect(wx, y + 36, 16, 14); ctx.strokeStyle = '#6a4220'; ctx.lineWidth = 1.5; ctx.strokeRect(wx, y + 36, 16, 14); ctx.beginPath(); ctx.moveTo(wx + 8, y + 36); ctx.lineTo(wx + 8, y + 50); ctx.stroke(); }
        ctx.fillStyle = '#b8402e'; ctx.beginPath(); ctx.moveTo(x - 4, y + 28); ctx.lineTo(x + 10, y + 2); ctx.lineTo(x + w - 10, y + 2); ctx.lineTo(x + w + 4, y + 28); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 3; k++) ctx.fillRect(x + 8 - k * 2, y + 8 + k * 7, w - 16 + k * 4, 1.5);
        break;
      }
    }
    if (p.hp < p.maxHp && p.hp > 0) { // cracks: the more it is hurt, the more it has
      ctx.strokeStyle = 'rgba(20,10,0,.75)'; ctx.lineWidth = 1.2; const n = Math.min(5, 1 + Math.floor((1 - p.hp / p.maxHp) * 5));
      for (let k = 0; k < n; k++) { const a = hash(k * 5 + p.tx, p.ty * 3), b = hash(p.tx * 2, k * 7 + p.ty); ctx.beginPath(); ctx.moveTo(x + 4 + a * (w - 8), y + h * .35); ctx.lineTo(x + 4 + a * (w - 8) + (b - .5) * 10, y + h * .55); ctx.lineTo(x + 4 + a * (w - 8) + (a - .5) * 8, y + h * .8); ctx.stroke(); }
    }
    ctx.restore();
  }
  function baDrawSay(s) { // a speech bubble over the one (or the two) who speak
    const us = s.units.filter(u => u.state !== 'dead'); if (!us.length) return;
    const x = us.reduce((t, u) => t + u.x, 0) / us.length, y = Math.min(...us.map(u => u.y)) - 44, k = Math.max(0, Math.min(1, (s.life - s.t) / .4));
    const txt = s.txt.slice(0, Math.max(1, Math.floor(s.t * 38)));
    ctx.save(); ctx.globalAlpha = k; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const words = s.txt.split(' '), lines = []; let cur = ''; for (const w of words) { if (ctx.measureText(cur + ' ' + w).width > 150 && cur) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur);
    const bw = Math.max(...lines.map(l => ctx.measureText(l).width), ctx.measureText(s.who).width) + 16, bh = lines.length * 11 + 18, bx = x, by = y - bh / 2;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.roundRect(bx - bw / 2 + 2, by - bh / 2 + 3, bw, bh, 6); ctx.fill();
    ctx.fillStyle = '#f6efdc'; ctx.strokeStyle = '#5a3a14'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - 5, by + bh / 2 - 1); ctx.lineTo(bx, by + bh / 2 + 7); ctx.lineTo(bx + 5, by + bh / 2 - 1); ctx.fillStyle = '#f6efdc'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9a5a14'; ctx.font = 'bold 8px system-ui'; ctx.fillText(s.who, bx, by - bh / 2 + 8);
    ctx.fillStyle = '#2a1a08'; ctx.font = 'bold 9px system-ui'; let shown = 0; lines.forEach((l, i) => { const part = txt.slice(shown, shown + l.length + 1).trim(); shown += l.length + 1; ctx.fillText(part, bx, by - bh / 2 + 19 + i * 11); });
    ctx.restore();
  }
  function baPushObjs(objs, time) { // (called by the drawing of the world)
    const A = arena; if (!A || !A.v2) return;
    for (const h of heroes) if (h.wvx) h.vx = h.wvx; // (the walk-in: the legs move)
    objs.push({ y: -1e7 + 5, draw: () => { for (const R of A.rubble) baDrawRubble(R); } });
    for (const p of A.props) if (!p.dead) objs.push({ y: p.y + p.ph - 1, draw: () => baDrawProp(p, time) });
    objs.push({ y: 2e9 + 5, draw: () => { for (const s of A.says || []) baDrawSay(s); } });
  }
