  // ===== Job of the board (rank C): rescue the princess. A bridge with simple enemies, the castle and its tower; the princess follows you. Then something huge breaks the roof and the road back to Valdoria becomes a chase with barricades and falling rocks. At the gates the army waits. The team loses only when everyone is down =====
  const RS_COLS = 84, RS_UP = 12, RS_ROWS = 9 + RS_UP, RS_HP = 600, RS_ROCK_T = 6;
  Object.assign(DG_K, { rd: { hp: RS_HP, dmg: 1, sp: 44, r: 26, sc: 3.2 } });
  const RS_BARS = [54, 36, 26], RS_LAND_X = 68.8 * 32, RS_LAND_Y = (RS_UP + 4.6) * 32; // (the columns of the barricades on the way back, in the order you meet them)
  Object.assign(DQ_TALK, {
    r_start: [['bold', 'Ya estamos en el puente. Ojo con los que salgan de debajo.'], ['careful', 'Vamos despacio: si nos separamos, nos cuesta el doble.'], ['curious', '¿Quién habrá dejado a esta gente aquí en medio?']],
    r_bridge: [['kind', 'El río baja muy crecido... menos mal que hay puente.'], ['greedy', 'Si rescatamos a la princesa, la corte paga bien.'], ['careful', 'Cruzad en fila. Así no nos empujan al agua.']],
    r_castle: [['careful', 'Ese castillo tiene muchas torres. Mirad las ventanas.'], ['bold', '¡Ahí está! Nuestro estandarte la ha hecho gritar.'], ['kind', 'Pobrecilla. Llevará días encerrada.']],
    r_guards: [['bold', '¡Guardias! ¡Atrás, que pasamos!'], ['careful', 'Son muchos. No os separéis de la princesa.']],
    r_tower: [['careful', 'La escalera es estrecha. Id de uno en uno si hace falta.'], ['curious', '¿Ese ruido del techo... qué será?'], ['kind', '¡Señora, ya estamos aquí!']],
    r_princess: [['kind', 'Pisad fuerte, que no se caiga. Nos sigue.'], ['bold', 'Vámonos ya, Majestad. Sin mirar atrás.'], ['greedy', 'La recompensa nos la hemos ganado con creces.']],
    r_roar: [['careful', '¡Ese rugido! ¡Corred por el camino!'], ['bold', 'Algo ha reventado el techo. ¡No os paréis!'], ['kind', '¡Que la princesa no se separe de nosotros!']],
    r_rumble: [['careful', '¡La torre se sacude! ¡Salgamos ya!'], ['bold', '¿Qué fue eso? ¡Algo golpea el techo!'], ['kind', '¡Princesa, agarraos a mí!']],
    r_run: [['curious', '¿Qué es esa cosa? Nunca había visto nada igual.'], ['careful', 'Mantened el paso. Si frenamos, nos alcanza.']],
    r_bars: [['careful', '¡Un muro de troncos! No pasamos sin romperlo.'], ['bold', 'Todos a una: ¡golpead la madera!'], ['kind', 'Princesa, quedaos detrás de nosotros.']],
    r_rocks: [['careful', '¡Cuidado con las rocas que caen!'], ['bold', 'Las esquivo. ¡No paro!']],
    r_gate: [['kind', '¡Ya se ven las puertas de Valdoria!'], ['bold', '¡Hay un ejército en la entrada!'], ['curious', 'Nunca vi tantos arqueros juntos.']],
    r_army: [['bold', '¡Arqueros, disparad! Hay que detener a esa cosa.'], ['careful', 'Los de las lanzas, delante. Que no pase.'], ['kind', 'Lo conseguiremos, juntos.']],
    r_final: [['bold', 'Esta vez no huye. ¡Todos a por ella!'], ['careful', 'Protegedla a ella y al ejército.'], ['greedy', '¡Por la gloria de Valdoria!']],
    r_end: [['any', '¡Lo hemos conseguido!'], ['kind', 'La princesa está a salvo.']],
  });
  const RS_BAR = 1.6, RS_BEAT = .4; // (150 bpm: one bar = four beats)
  const RS_CH = [[62, 65, 69], [58, 62, 65], [58, 62, 67], [61, 64, 69], [62, 65, 69], [58, 62, 65], [60, 64, 67], [61, 64, 69]]; // (D minor: Dm, Bb, Gm, A, Dm, Bb, C, A)
  const RS_BASS = [38, 34, 31, 33, 38, 34, 36, 33];
  const RS_MEL = [[[0, 74, 1], [1, 77, 1], [2, 81, 2]], [[0, 79, 1], [1, 77, 1], [2, 74, 2]], [[0, 77, 1], [1, 79, 1], [2, 82, 2]], [[0, 81, 1.5], [1.5, 80, .5], [2, 81, 1], [3, 85, 1]],
    [[0, 74, .5], [.5, 77, .5], [1, 81, 1], [2, 86, 2]], [[0, 84, 1], [1, 81, 1], [2, 79, 2]], [[0, 84, 1], [1, 79, 1], [2, 76, 2]], [[0, 81, 1], [1, 85, 1], [2, 86, 1], [3, 85, 1]]];
  function rsBar(n, t) { // the music of the mission: a calm heroic pad on the way there, and a dramatic, epic theme (war drums, driving strings, a brass fanfare and a choir) while the beast chases you and in the final battle
    const R = city && city.gb && city.gb.rs, epic = !!R && (R.ph === 'run' || R.ph === 'final'), k = n % 8, ch = RS_CH[k], B = RS_BEAT, rise = Math.min(1, .78 + Math.floor(n / 8) * .08);
    if (!epic) { for (const m of ch) jmTone('triangle', MF(m - 12), t, RS_BAR + .2, .04, { a: .4 }); for (let i = 0; i < 4; i++) jmTone('triangle', MF(ch[i % 3] + 12), t + i * B, B * .9, .03, { a: .01 }); if (k % 2 === 0) jmTone('sine', MF(RS_BASS[k] + 12), t, RS_BAR, .06, { a: .2 }); return; }
    for (const m of ch) { for (const det of [-7, 7]) jmTone('sawtooth', MF(m), t, RS_BAR + .25, .04 * rise, { det, lp: 700, lpTo: 1500, a: .35 }); jmTone('triangle', MF(m + 12), t, RS_BAR + .2, .03 * rise, { a: .5 }); } // (swelling strings and a choir)
    jmTone('sawtooth', MF(RS_BASS[k]), t, B * 1.9, .15 * rise, { lp: 320 }); jmTone('sawtooth', MF(RS_BASS[k]), t + B * 2, B * 1.9, .13 * rise, { lp: 320 }); // (the low brass)
    jmTimpani(t, .55 * rise); jmTimpani(t + B * 2, .45 * rise); jmTimpani(t + B * 3.5, .3 * rise); romSnare(t + B, .2 * rise); romSnare(t + B * 3, .2 * rise); // (war drums)
    for (let i = 0; i < 8; i++) jmTone('sawtooth', MF(ch[(i * 2) % 3]), t + i * B / 2, B * .42, .05 * rise, { lp: 1100, a: .005 }); // (driving staccato strings)
    if (n >= 1) for (const [b, m, len] of RS_MEL[k]) { jmTone('sawtooth', MF(m), t + b * B, len * B * .95, .1 * rise, { lp: 1800, lpTo: 2600, vib: 6, a: .04 }); jmTone('sawtooth', MF(m - 12), t + b * B, len * B * .95, .06 * rise, { lp: 900, a: .04 }); } // (the brass fanfare)
    if (k === 7) { for (let i = 0; i < 6; i++) romSnare(t + B * (2.5 + i * .25), .1 + i * .03); jmTimpani(t + B * 3.75, .5); } // (a roll that leads into the next phrase)
  }
  const RS_MAP = (() => {
    const g = []; for (let y = 0; y < RS_ROWS; y++) g.push(new Array(RS_COLS).fill('#'));
    const put = (x0, y0, x1, y1) => { for (let y = y0 + RS_UP; y <= y1 + RS_UP; y++) for (let x = x0; x <= x1; x++) g[y][x] = '.'; };
    put(0, 3, 0, 5); put(1, 2, 19, 6); put(34, 2, 47, 6); put(20, 3, 33, 5); put(48, 3, 74, 5); put(75, 2, 83, 6); // (the gate, the fields, the bridge, the castle road, the plain)
    for (const [r, a, b] of [[14, 62, 63], [13, 63, 64], [12, 64, 65], [11, 65, 66], [10, 64, 66], [9, 65, 66], [8, 64, 65], [7, 63, 64], [6, 62, 63], [5, 62, 64], [4, 62, 63], [3, 63, 64], [2, 64, 65], [1, 62, 66], [0, 62, 66]]) for (let x = a; x <= b; x++) g[r][x] = '.'; // (the staircase of the tower: flights two tiles wide that zig-zag up between landings, from the door at the bottom to the chamber at the top)
    return g.map(r => r.join(''));
  })();
  const RS_STAGES = [
    { x: 7, f: () => { dqSay('r_start'); rsFront(2); } },
    { x: 14, f: () => { dqSay('r_bridge'); rsFront(2); } },
    { x: 22, f: () => rsFront(3) },
    { x: 32, f: () => dqSay('r_castle') },
    { x: 45, f: () => { dqSay('r_guards'); rsFront(3); } },
  ];
  const rsLead = () => (!dragon.dead || !city.gb.al.some(a => !a.dead) ? dragon.x : city.gb.al.find(a => !a.dead).x);
  const rsTeam = () => { const T = []; if (!dragon.dead) T.push(dragon); for (const a of city.gb.al) if (!a.dead) T.push(a); return T; };
  const rsTargets = () => { const T = rsTeam(); for (const u of city.gb.rs.army) if (!u.dead && !(u.wait > 0)) T.push(u); return T; };
  function rsHitTeam(x, y, r, dmg) { const P = city.gb.rs.pr; if (P && P.free && !P.inside && P.hp > 0 && Math.hypot(P.x - x, P.y - y) < r) rsPrHurt(P, dmg); if (!dragon.dead && Math.hypot(dragon.x - x, dragon.y - y) < r) hurtDragon({ x, y, dmg }); for (const a of city.gb.al) if (!a.dead && Math.hypot(a.x - x, a.y - y) < r) dgHurtAlly(a, dmg, null); }
  function rsHitArmy(x, y, r, dmg) { for (const u of city.gb.rs.army) if (!u.dead && !(u.wait > 0) && Math.hypot(u.x - x, u.y - y) < r) rsArmyHit(u, dmg); }
  function rsHitAll(x, y, r, dmg) { rsHitTeam(x, y, r, dmg); rsHitArmy(x, y, r, dmg); }
  function rsFront(n) { const L = rsLead(); for (let i = 0; i < n; i++) dgSpawn('g', Math.min(RS_COLS - 3, L / 32 + 8) * 32 + i * 22, (3.2 + Math.random() * 2.4 + RS_UP) * 32, false); }
  function rsPrSay(txt) { const p = city.gb.rs.pr; if (p) { p.say = txt; p.sayT = 0; } }

  function rsEnter() { // the rescue: the party starts at the gates of Valdoria
    dgEnter(); cine = null; const G = city.gb;
    G.dq = { path: null, q: [], t: 0, next: 0, chest: null, trav: null };
    G.rs = { ph: 'road', si: 0, nb: 0, pr: null, roof: true, bars: [], rock: null, rockT: RS_ROCK_T, army: [], arrows: [], beast: null, vuln: false, roarT: -1, t: 0, debris: [], rings: [], flash: 0, cine: 0, cineK: 0 };
    dragon.x = 2.6 * 32; dragon.y = (4.5 + RS_UP) * 32; dragon.vx = dragon.vy = 0;
    for (const a of G.al) { a.x = 3 * 32 + Math.random() * 20; a.y = (4 + Math.random() * 1.2 + RS_UP) * 32; }
    setTimeout(() => say('👑 Encargo: rescatad a la princesa del castillo del este y llevadla a Valdoria', '#ffe9b0', true), 500);
  }
  function rsTowerIn() { const R = city.gb.rs; R.ph = 'tower'; R.pr = { x: 64.5 * 32, y: 1.25 * 32, hp: 40 * (city.gb.dsc.fh || 1), maxHp: 40 * (city.gb.dsc.fh || 1), isPrincess: true, hurt: 0, free: false, face: -1, walk: false, say: null, sayT: 0, st: 0 }; say('🏰 La torre: la princesa está arriba', '#ffe9b0', true); dqSay('r_tower'); rsPrSay('¡Socorro! ¡Aquí arriba!'); for (const [gx, gy] of [[65.2, 10.5], [63.2, 5.5]]) dgSpawn('bd', gx * 32, gy * 32, false); }
  function rsPrHurt(p, dmg) { if (p.hp <= 0) return; p.hp = Math.max(0, p.hp - dmg); p.hurt = .25; dsSnd('bonk'); if (p.hp <= 0) { say('💔 ¡La princesa ha caído! La misión fracasa', '#ff9a8a', true); dgTeamLost(); } }
  function rsRescue() { const R = city.gb.rs; R.pr.free = true; R.roarT = 3.8; R.cine = 9; dsSnd('chirp'); say('👑 ¡La princesa está libre! Bajad por la escalera', '#ffe9b0', true); rsPrSay('Gracias... pensé que nadie vendría.'); dqSay('r_princess');
    setTimeout(() => { if (city.gb && city.gb.rs === R && R.ph === 'tower') { say('🏰 ¡La torre empieza a temblar!', '#ffd09a', true); dqSay('r_rumble'); rsPrSay('¿Qué está pasando?'); } }, 1500); }
  function rsRoar() { // the roof blows up: a flash, flying stones, a shock ring and a huge winged shape rises out of the tower, roars and dives to land on the courtyard
    const G = city.gb, R = G.rs; if (R.ph !== 'tower') return; R.ph = 'run'; R.roof = false; R.flash = 1; R.cine = 7; shake = 1.8; dsSnd('crack'); dsSnd('warn');
    burst(64.5 * 32, 10, 34, [220, 190, 140]); burst(64.5 * 32, 40, 20, [160, 150, 140]); R.rings.push({ x: 64.5 * 32, y: 28, t: 0, max: 1.1 });
    for (let i = 0; i < 14; i++) R.debris.push({ x: (61.8 + Math.random() * 5.4) * 32, y: -8 + Math.random() * 14, vx: (Math.random() - .5) * 150, vy: -140 - Math.random() * 120, r: Math.random() * 6, vr: (Math.random() - .5) * 9, s: 4 + Math.random() * 6, t: 0 });
    if (music && music.ac) { jmTimpani(music.ac.currentTime + .02, .9); romSnare(music.ac.currentTime + .1, .3); }
    const h = dgSpawn('rd', 64.5 * 32, 1.25 * 32, false); Object.assign(h, { ws: 'rise', wt: 0, z: 0, intro: true, untouchable: true, face: -1, hit: false, cd: 2 });
    h.ai = rsBeastAI; h.drawFn = rsBeastDraw; h.takenFn = (hh, a) => (R.vuln && !hh.intro ? a : 0); R.beast = h;
    say('🔥 ¡Algo enorme revienta el techo de la torre!', '#ff9a6a', true); dqSay('r_roar'); R.rockT = 12;
    setTimeout(() => { if (city.gb && city.gb.rs === R) dqSay('r_run'); }, 7000);
  }
  function rsBarPlace(col) { const R = city.gb.rs, rows = []; for (let y = 0; y < RS_ROWS; y++) if (grid[y][col] === 0) { grid[y][col] = 1; rows.push(y); } R.bars.push({ col, rows, hp: 40, cleared: false }); say('🪵 ¡Un muro de troncos cierra el camino! Acercaos y despejadlo', '#ffd09a', true); dqSay('r_bars'); }
  function rsBarsUpdate(dt) { const R = city.gb.rs, T = rsTeam(); for (const b of R.bars) { if (b.cleared) continue; const cx = b.col * 32 + 16, cy = (4 + RS_UP) * 32, near = T.filter(t => Math.hypot(t.x - cx, t.y - cy) < 90).length; if (near) { b.hp -= dt * near * 4; if (Math.random() < dt * 6) burst(cx + (Math.random() - .5) * 20, cy, 2, [200, 160, 110]); for (const a of city.gb.al) if (!a.dead && a.ws !== 'swing' && !(a.cd > 0) && Math.hypot(a.x - cx, a.y - cy) < 90) { a.ws = 'swing'; a.wt = 0; a.hit = true; a.tg = null; a.vx = a.vy = 0; a.face = cx < a.x ? -1 : 1; dsSnd('swish'); } } // (the companions near the log wall really swing at it: their blows show)
    if (b.hp <= 0) { b.cleared = true; for (const y of b.rows) grid[y][b.col] = 0; burst(cx, cy, 20, [200, 160, 110]); dsSnd('crack'); say('✔ Paso libre: ¡seguid!', '#bff0c8', true); } } }
  function rsRocks(dt) { // a boulder falls on the road: whoever is under it when it lands takes the blow
    const R = city.gb.rs;
    if (!R.rock) { R.rockT -= dt; if (R.rockT <= 0) { R.rockT = RS_ROCK_T + Math.random() * 2; R.rock = { x: rsLead() - 30 - Math.random() * 40, y: (3.3 + Math.random() * 2.4 + RS_UP) * 32, t: 0, hit: false }; if (Math.random() < .5) dqSay('r_rocks'); } return; }
    const K = R.rock; K.t += dt; if (!K.hit && K.t > 1.3) { K.hit = true; dsSnd('crack'); burst(K.x, K.y, 16, [160, 150, 140]); rsHitTeam(K.x, K.y, 30, 6); }
    if (K.t > 2) R.rock = null;
  }
  function rsFinal() { // the gates of Valdoria: the army marches out to defend the princess, who goes in
    const G = city.gb, R = G.rs; R.ph = 'final'; R.vuln = true; rsArmySpawn(); if (R.pr && !R.pr.inside) { R.pr.enter = true; rsPrSay('¡Corro a Valdoria! ¡Gracias!'); }
    say('📯 ¡Defiendan a la princesa!', '#ffe9b0', true); dsSnd('warn'); dqSay('r_gate');
    setTimeout(() => { if (city.gb && city.gb.rs === R) { const c = R.army.find(u => u.k === 'c'); if (c) { c.say = '¡Defiendan a la princesa!'; c.sayT = 0; } } }, 700);
    setTimeout(() => { if (city.gb && city.gb.rs === R) dqSay('r_army'); }, 3200); setTimeout(() => { if (city.gb && city.gb.rs === R) dqSay('r_final'); }, 7500);
  }
  function rsArmySpawn() { // the royal guard, in ranks: a captain, a standard bearer, six spearmen in the front line and four archers behind
    const R = city.gb.rs, kd = DG_K.rd.dmg || 1; let n = 0;
    const add = (k, tx, ty, hp) => { const i = n++; R.army.push({ k, x: (.7 + (i % 3) * .35) * 32, y: (3.3 + (i % 3) * .7 + RS_UP) * 32, tx: tx * 32, ty: (ty + RS_UP) * 32, hp: hp * kd * .8, maxHp: hp * kd * .8, cd: .6 + Math.random(), face: 1, t: Math.random() * 5, sw: 0, hurt: 0, dead: false, dt: 0, wait: i * .22, arrived: false, moving: false, say: null, sayT: 0 }); };
    add('c', 6.4, 4.5, 110); add('b', 5.6, 3.6, 50);
    for (let i = 0; i < 6; i++) add('w', 8.4, 2.5 + i * .68, 60);
    for (let i = 0; i < 4; i++) add('a', 4.4, 2.6 + i * 1.1, 36);
  }
  function rsArmyHit(u, dmg) { if (u.dead || u.wait > 0) return; u.hp -= dmg; u.hurt = .2; if (u.hp <= 0) { u.dead = true; u.dt = 0; burst(u.x, u.y - 6, 10, [200, 180, 160]); } }
  function rsArmyUpdate(dt) { const R = city.gb.rs, b = R.beast, live = b && b.state !== 'dead' && !b.intro, af = Math.max(1, DG_K.rd.hp / RS_HP) * .75;
    for (const u of R.army) { if (u.dead) { u.dt += dt; continue; } if (u.wait > 0) { u.wait -= dt; continue; } u.t += dt; u.cd -= dt; u.sw = Math.max(0, u.sw - dt); u.hurt = Math.max(0, u.hurt - dt); if (u.say) { u.sayT += dt; if (u.sayT > 3) u.say = null; }
      u.moving = false;
      if (!u.arrived) { const dx = u.tx - u.x, dy = u.ty - u.y, d = Math.hypot(dx, dy); if (d < 4) u.arrived = true; else { dsMove(u, dx / d * 88 * dt, dy / d * 88 * dt); u.moving = true; u.face = 1; } continue; }
      if (!live) { u.face = 1; continue; }
      const dx = b.x - u.x, dy = b.y - u.y, d = Math.hypot(dx, dy) || 1; u.face = dx < 0 ? -1 : 1;
      if (u.k === 'w' || u.k === 'c') { if (d > 40) { dsMove(u, dx / d * 40 * dt, dy / d * 40 * dt); u.moving = true; } else if (u.cd <= 0) { u.cd = 1.3; u.sw = .25; dgDamageGob(b, 7 * af * (u.k === 'c' ? 1.4 : 1)); } }
      else if (u.k === 'a' && d < 330 && u.cd <= 0) { u.cd = 1.9; if (R.arrows.length < 12) R.arrows.push({ x: u.x, y: u.y - 14, tx: b.x, ty: b.y - 10, t: 0, dur: .6, dmg: 6 * af }); } }
    R.army = R.army.filter(u => !u.dead || u.dt < 1.2);
    R.arrows = R.arrows.filter(a => { a.t += dt; if (a.t < a.dur) return true; if (live && Math.hypot(b.x - a.tx, b.y - a.ty) < 70) dgDamageGob(b, a.dmg); return false; });
  }
  function rsPrUpdate(dt) { const p = city.gb.rs.pr; if (!p || p.inside) return; p.st += dt; if (p.say) { p.sayT += dt; if (p.sayT > 3.2) p.say = null; } if (p.hurt > 0) p.hurt -= dt; if (!p.free) return;
    if (p.enter) { const dx = 14 - p.x, dy = (4.5 + RS_UP) * 32 - p.y, d = Math.hypot(dx, dy) || 1; p.face = -1; p.walk = true; dsMove(p, dx / d * 92 * dt, dy / d * 92 * dt); if (p.x < 20) { p.inside = true; p.say = null; dsSnd('chirp'); burst(14, (4.5 + RS_UP) * 32 - 14, 10, [255, 230, 160]); say('🏰 La princesa ha entrado en Valdoria: ¡a salvo!', '#bff0c8', true); } return; }
    const tg = !dragon.dead ? dragon : city.gb.al.find(a => !a.dead); if (!tg) return; const dx = tg.x - p.x, dy = tg.y - p.y, d = Math.hypot(dx, dy) || 1; p.face = dx < 0 ? -1 : 1;
    if (d > 180) { p.x = tg.x - 36; p.y = tg.y; p.walk = false; } else if (d > 46) { dsMove(p, dx / d * 64 * dt, dy / d * 64 * dt); p.walk = true; } else p.walk = false; }
  function rsBeastAI(h, dt) { // it chases the team, swipes at whoever is close and, in the battle, breathes fire from a distance
    const R = city.gb.rs, kd = DG_K.rd.dmg || 1; h.t += dt;
    if (h.ws === 'rise') { h.wt += dt; const k = Math.min(1, h.wt / 1.7); h.z = 100 * (1 - Math.pow(1 - k, 2)); shake = Math.max(shake, .35); if (h.wt >= 1.7) { h.ws = 'hover'; h.wt = 0; shake = 1.5; R.flash = Math.max(R.flash, .55); dsSnd('warn'); say('🔊 ¡RUUUGHHH!', '#ff9a6a', true); } return; }
    if (h.ws === 'hover') { h.wt += dt; shake = Math.max(shake, .4); if (h.wt >= 1.2) { h.ws = 'dive'; h.wt = 0; h.sx = h.x; h.sy = h.y; dsSnd('swish'); } return; }
    if (h.ws === 'dive') { h.wt += dt; const k = Math.min(1, h.wt / 1.1); h.x = h.sx + (RS_LAND_X - h.sx) * k; h.y = h.sy + (RS_LAND_Y - h.sy) * k; h.z = 100 * (1 - k * k); h.face = -1;
      if (k >= 1) { h.z = 0; h.ws = 'land'; h.wt = 0; shake = 2; dsSnd('crack'); dsSnd('bonk'); burst(h.x, h.y, 30, [200, 180, 140]); R.rings.push({ x: h.x, y: h.y + 14, t: 0, max: .9 }); rsHitTeam(h.x, h.y, 90, 7 * kd); } return; }
    if (h.ws === 'land') { h.wt += dt; shake = Math.max(shake, .3); if (h.wt >= .9) { h.ws = 'walk'; h.wt = 0; h.intro = false; h.untouchable = false; h.cd = 2.5; } return; }
    if (h.ws === 'swing' || h.ws === 'breath') { h.wt += dt; if (!h.hit && h.wt > (h.ws === 'swing' ? .5 : .9)) { h.hit = true; if (h.ws === 'swing') rsHitAll(h.x + h.face * 40, h.y, 70, 6 * kd); else rsHitAll(h.x + h.face * 120, h.y, 110, 5 * kd); dsSnd('bonk'); }
      if (h.wt > (h.ws === 'swing' ? 1 : 1.4)) { h.ws = 'walk'; h.wt = 0; h.cd = R.ph === 'final' ? 2.4 : 2.2; } return; }
    h.cd -= dt; const T = rsTargets(); if (!T.length) return; let t = T[0], bd = 1e9; for (const o of T) { const dd = Math.hypot(o.x - h.x, o.y - h.y); if (dd < bd) { bd = dd; t = o; } }
    h.face = t.x < h.x ? -1 : 1; h.walk = true;
    if (bd <= 60 && h.cd <= 0) { h.ws = 'swing'; h.wt = 0; h.hit = false; dsSnd('swish'); return; }
    if (R.ph === 'final' && bd > 100 && bd < 240 && h.cd <= 0) { h.ws = 'breath'; h.wt = 0; h.hit = false; dsSnd('warn'); return; }
    if (bd > 56) { const sp = (R.ph === 'final' ? 30 : 44) * dt, dx = t.x - h.x, dy = t.y - h.y, L = Math.hypot(dx, dy) || 1; dsMove(h, dx / L * sp, dy / L * sp); }
  }
  function rsBeastDraw(h, time) { // a cinema-style western dragon: shaded scaly body, plated belly, leathery scalloped wings, thick short neck, horned head with cheek plates and a snout, dorsal spikes, clawed legs and a spade-tipped tail
    const k = h.face < 0 ? -1 : 1, rise = h.z || 0, fl = Math.sin(time * (rise > 2 ? 7 : 3.2)) * (rise > 2 ? 1.7 : 1), hurt = h.hurtFlash > 0;
    const hi = hurt ? '#fff' : '#58924f', body = hurt ? '#fff' : '#3c6b3a', dark = '#14261a', belly = '#e0c880', plate = '#b89a52', mem = '#7a2c28', bone = '#2a1410', horn = '#efe4bc', glow = '#ffb030';
    const grad = ctx.createLinearGradient(0, -24, 0, 24); grad.addColorStop(0, hi); grad.addColorStop(.55, body); grad.addColorStop(1, dark);
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,' + (.35 * Math.max(.1, 1 - rise / 260)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(h.x, h.y + 26, 62 * Math.max(.5, 1 - rise / 380), 11, 0, 0, 6.3); ctx.fill(); ctx.translate(h.x, h.y - rise); ctx.scale(k, 1); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // far wing (behind the body), scalloped edge
    ctx.fillStyle = '#4a1e1c'; ctx.strokeStyle = bone; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(6, -14); ctx.lineTo(44, -86 - fl * 8); ctx.quadraticCurveTo(56, -70, 66, -64 - fl * 4); ctx.quadraticCurveTo(60, -52, 70, -44 - fl * 2); ctx.lineTo(54, -40); ctx.lineTo(30, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
    // tail: thick, tapering, ending in a spade
    ctx.strokeStyle = dark; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(-26, 6); ctx.quadraticCurveTo(-66, 4, -92, 18 + fl * 4); ctx.stroke(); ctx.strokeStyle = body; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-26, 6); ctx.quadraticCurveTo(-66, 4, -90, 16 + fl * 4); ctx.stroke();
    ctx.fillStyle = plate; ctx.strokeStyle = dark; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-94, 9 + fl * 4); ctx.lineTo(-112, 18 + fl * 4); ctx.lineTo(-96, 28 + fl * 4); ctx.lineTo(-88, 18 + fl * 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    // far legs
    ctx.fillStyle = dark; ctx.beginPath(); ctx.roundRect(-30, 14, 13, 18, 5); ctx.fill(); ctx.beginPath(); ctx.roundRect(14, 12, 11, 16 + fl * 1.5, 5); ctx.fill();
    // dorsal spikes, from the neck down to the tail, with light tips
    ctx.strokeStyle = dark; ctx.lineWidth = 1.5; for (let i = 0; i < 7; i++) { const sx = 22 - i * 9, sh = 14 - i * 1.3; ctx.fillStyle = plate; ctx.beginPath(); ctx.moveTo(sx - 5, -18 + i * .5); ctx.lineTo(sx, -18 - sh); ctx.lineTo(sx + 5, -17 + i * .5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // torso with shading
    ctx.fillStyle = grad; ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-2, 2, 38, 23, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    // belly plates, in bands, and a lighter chest
    ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(6, 12, 26, 10, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = plate; ctx.lineWidth = 1; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-14 + i * 9, 6 + (i % 2)); ctx.lineTo(-12 + i * 9, 18); ctx.stroke(); }
    // scales: overlapping arcs over the flank
    ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 1.2; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const sx = -26 + i * 8 + (r % 2) * 4, sy = -10 + r * 8; ctx.beginPath(); ctx.arc(sx, sy, 4.2, .2, 2.9); ctx.stroke(); }
    // near wing: leathery membrane between three finger bones, scalloped edge
    const t1x = -54, t1y = -98 - fl * 10, t2x = -84, t2y = -66 - fl * 6, t3x = -74, t3y = -36 - fl * 2;
    ctx.fillStyle = mem; ctx.strokeStyle = bone; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(t1x, t1y); ctx.quadraticCurveTo(-62, -80, t2x, t2y); ctx.quadraticCurveTo(-82, -52, t3x, t3y); ctx.quadraticCurveTo(-64, -30, -58, -24); ctx.quadraticCurveTo(-44, -30, -26, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 1.6; for (const [tx, ty] of [[t1x, t1y], [t2x, t2y], [t3x, t3y]]) { ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(tx, ty); ctx.stroke(); }
    // neck: thick and short, rising to the head
    ctx.strokeStyle = dark; ctx.lineWidth = 25; ctx.beginPath(); ctx.moveTo(22, -8); ctx.quadraticCurveTo(38, -30, 46, -44); ctx.stroke(); ctx.strokeStyle = body; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(22, -8); ctx.quadraticCurveTo(38, -30, 46, -44); ctx.stroke();
    // horns sweeping back from the skull, with a second pair above
    ctx.fillStyle = horn; ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(46, -62); ctx.quadraticCurveTo(32, -76, 20, -76); ctx.quadraticCurveTo(34, -70, 42, -55); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(56, -63); ctx.quadraticCurveTo(50, -82, 37, -88); ctx.quadraticCurveTo(52, -77, 63, -57); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(40, -58); ctx.lineTo(30, -66); ctx.lineTo(42, -64); ctx.closePath(); ctx.fill(); ctx.stroke();
    // head: wedge skull with a brow ridge, cheek plates, long snout, open jaw with fangs
    ctx.fillStyle = grad; ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(34, -50); ctx.quadraticCurveTo(46, -67, 62, -63); ctx.lineTo(92, -53); ctx.quadraticCurveTo(101, -48, 95, -41); ctx.lineTo(64, -35); ctx.quadraticCurveTo(44, -33, 34, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = plate; ctx.beginPath(); ctx.moveTo(34, -44); ctx.lineTo(44, -40); ctx.lineTo(36, -36); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.moveTo(42, -38); ctx.lineTo(90, -42); ctx.quadraticCurveTo(84, -31, 62, -31); ctx.quadraticCurveTo(46, -29, 42, -38); ctx.closePath(); ctx.fill();
    ctx.fillStyle = horn; for (let i = 0; i < 5; i++) { const tx = 50 + i * 9; ctx.beginPath(); ctx.moveTo(tx, -38); ctx.lineTo(tx + 2.5, -31); ctx.lineTo(tx + 5, -38); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = dark; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(36, -55); ctx.lineTo(66, -52); ctx.stroke();
    // eye: glowing amber with a slit pupil and a brow
    ctx.fillStyle = glow; ctx.shadowColor = '#ff6a10'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.ellipse(57, -54, 5.4, 3.8, .2, 0, 6.3); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#1a0a04'; ctx.beginPath(); ctx.ellipse(58, -54, 1.2, 3.2, .2, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#ffe2a0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(57, -54, 5.4, 3.8, .2, 0, 6.3); ctx.stroke();
    // nostril and a thin wisp of smoke
    ctx.fillStyle = '#1a0a04'; ctx.beginPath(); ctx.arc(90, -48, 1.5, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(200,200,200,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(91, -50); ctx.quadraticCurveTo(96, -58 - fl * 2, 102, -64); ctx.stroke();
    // front leg with a clawed hand
    ctx.fillStyle = grad; ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(20, 8, 12, 22 + fl * 1.5, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = horn; for (const cx of [22, 26, 30]) { ctx.beginPath(); ctx.moveTo(cx - 2, 29 + fl * 1.5); ctx.lineTo(cx, 35 + fl * 1.5); ctx.lineTo(cx + 2, 29 + fl * 1.5); ctx.fill(); }
    // near hind leg: thick thigh, shin and three claws
    ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(-16, 10, 15, 17, .2, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-24, 18, 14, 18 - fl * 1.5, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = horn; for (const cx of [-28, -22, -16]) { ctx.beginPath(); ctx.moveTo(cx - 2, 35 - fl * 1.5); ctx.lineTo(cx, 41 - fl * 1.5); ctx.lineTo(cx + 2, 35 - fl * 1.5); ctx.fill(); }
    ctx.restore();
    if ((h.ws === 'breath' || h.ws === 'hover') && h.wt > .3) { ctx.save(); ctx.translate(h.x, h.y - rise); ctx.scale(k, 1); ctx.fillStyle = 'rgba(255,140,60,.6)'; ctx.beginPath(); ctx.moveTo(98, -46); ctx.lineTo(228, -64); ctx.lineTo(228, -14); ctx.lineTo(98, -38); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (!h.intro && h.hp > 0) { const bw = 70; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - bw / 2, h.y - 92 - rise, bw, 4); ctx.fillStyle = '#e0503a'; ctx.fillRect(h.x - bw / 2, h.y - 92 - rise, bw * Math.max(0, h.hp / h.maxHp), 4); ctx.restore(); }
  }
  function rsPrincessDraw(p, time) { // a storybook princess: a flowing rose gown with gold trim, long golden hair, a small crown and a cape
    const f = p.face < 0 ? -1 : 1, sway = p.walk ? Math.sin(time * 9) : Math.sin(time * 2) * .4, x = p.x, y = p.y;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 10, 10, 2.8, 0, 0, 6.3); ctx.fill();
    // long hair behind
    ctx.fillStyle = p.hurt > 0 ? '#fff' : '#f0bc3c'; ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-5, -34); ctx.quadraticCurveTo(-11 - sway, -22, -8 - sway * 2, -8); ctx.lineTo(-3, -9); ctx.lineTo(3, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
    // cape
    ctx.fillStyle = '#7a2a6a'; ctx.beginPath(); ctx.moveTo(-5, -22); ctx.quadraticCurveTo(-12 - sway * 2, -8, -10 - sway * 3, 6); ctx.lineTo(-2, 4); ctx.lineTo(0, -20); ctx.closePath(); ctx.fill();
    // gown: bodice, a wide skirt with a scalloped hem and a gold waist band
    ctx.fillStyle = p.hurt > 0 ? '#fff' : '#f2a0c8'; ctx.strokeStyle = '#b0507a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(4, -22); ctx.lineTo(5, -13); ctx.lineTo(13 + sway, 8); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(10 - i * 6.5 + sway, 11.5, 6.5 - i * 6.5 + sway, 8); ctx.lineTo(-13 + sway, 8); ctx.lineTo(-5, -13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbd4e6'; ctx.beginPath(); ctx.moveTo(-3.5, -21); ctx.lineTo(3.5, -21); ctx.lineTo(4.5, -14); ctx.lineTo(-4.5, -14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c04a'; ctx.fillRect(-5, -14, 10, 2); ctx.strokeStyle = 'rgba(176,80,122,.45)'; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(1 + sway * .5, 8); ctx.moveTo(-4, -10); ctx.lineTo(-6 + sway * .7, 8); ctx.moveTo(4, -10); ctx.lineTo(7 + sway * .7, 8); ctx.stroke();
    // sleeves and hands
    ctx.fillStyle = '#fbd4e6'; ctx.beginPath(); ctx.ellipse(-5.5, -19, 2.6, 3.2, .2, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.ellipse(5.5, -19, 2.6, 3.2, -.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#f6d2b0'; ctx.beginPath(); ctx.arc(-6, -14, 1.7, 0, 6.3); ctx.arc(6, -14, 1.7, 0, 6.3); ctx.fill();
    // head: face, fringe, eyes, blush
    ctx.fillStyle = '#f8d8b8'; ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -29, 6, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = p.hurt > 0 ? '#fff' : '#f0bc3c'; ctx.beginPath(); ctx.moveTo(-6.2, -29); ctx.quadraticCurveTo(-6, -37, 0, -36.5); ctx.quadraticCurveTo(6, -37, 6.2, -29); ctx.quadraticCurveTo(2, -33, -2, -32); ctx.quadraticCurveTo(-5, -31, -6.2, -29); ctx.fill();
    ctx.fillStyle = '#3a2a4a'; ctx.beginPath(); ctx.arc(-2.2, -28.5, .9, 0, 6.3); ctx.arc(2.2, -28.5, .9, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(240,120,140,.5)'; ctx.beginPath(); ctx.arc(-3.6, -26.4, 1.2, 0, 6.3); ctx.arc(3.6, -26.4, 1.2, 0, 6.3); ctx.fill();
    // crown with three points and gems
    ctx.fillStyle = '#ffd84a'; ctx.strokeStyle = '#8a6a10'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-5, -35); ctx.lineTo(-5, -40); ctx.lineTo(-2.5, -37.5); ctx.lineTo(0, -41.5); ctx.lineTo(2.5, -37.5); ctx.lineTo(5, -40); ctx.lineTo(5, -35); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e03a5a'; ctx.beginPath(); ctx.arc(0, -37, .9, 0, 6.3); ctx.fill(); ctx.fillStyle = '#4ab0ff'; ctx.beginPath(); ctx.arc(-3.4, -36.4, .6, 0, 6.3); ctx.arc(3.4, -36.4, .6, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  function rsSoldierDraw(u, time) { // the royal guard: steel helmet with a plume, a blue tabard with a gold cross, a heater shield and a spear; archers wear a cap and carry a bow; the captain has a red cloak and a golden crest; the bearer holds the standard
    const f = u.face < 0 ? -1 : 1, k = u.k, st = u.moving ? Math.sin(time * 10 + u.t) : 0, x = u.x, y = u.y, hurt = u.hurt > 0;
    ctx.save(); if (u.dead) ctx.globalAlpha = Math.max(0, 1 - u.dt / 1.2); ctx.translate(x, y); ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.lineWidth = 1; ctx.strokeStyle = '#14141c';
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 10, 9, 2.6, 0, 0, 6.3); ctx.fill();
    if (k === 'c') { ctx.fillStyle = '#9a2230'; ctx.beginPath(); ctx.moveTo(-5, -15); ctx.lineTo(-10 - st, 8); ctx.lineTo(-1, 6); ctx.lineTo(0, -14); ctx.closePath(); ctx.fill(); ctx.stroke(); } // (cloak)
    ctx.fillStyle = '#3a3a4a'; ctx.fillRect(-4.5, 1, 3.6, 8 + st * 1.5); ctx.fillRect(.9, 1, 3.6, 8 - st * 1.5); ctx.fillStyle = '#14141c'; ctx.fillRect(-5, 8 + st * 1.5, 4.4, 2); ctx.fillRect(.6, 8 - st * 1.5, 4.4, 2);
    if (k === 'w' || k === 'c' || k === 'b') { ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-8, 9); ctx.lineTo(-8, k === 'b' ? -50 : -34); ctx.stroke(); ctx.lineWidth = 1; ctx.strokeStyle = '#14141c'; if (k !== 'b') { ctx.fillStyle = '#d8dce8'; ctx.beginPath(); ctx.moveTo(-10, -34); ctx.lineTo(-8, -41); ctx.lineTo(-6, -34); ctx.closePath(); ctx.fill(); ctx.stroke(); } } // (spear or standard pole)
    ctx.fillStyle = hurt ? '#fff' : (k === 'c' ? '#2a3a7a' : '#2a4a9a'); ctx.beginPath(); ctx.roundRect(-6, -15, 12, 17, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e6c458'; ctx.fillRect(-6, -4, 12, 1.8); ctx.fillRect(-1, -14, 2, 9); ctx.fillRect(-3.5, -11, 7, 1.8); // (belt and the gold cross)
    ctx.fillStyle = '#9aa0b4'; ctx.beginPath(); ctx.arc(-6.5, -13, 2.6, 0, 6.3); ctx.arc(6.5, -13, 2.6, 0, 6.3); ctx.fill(); // (steel pauldrons)
    if (k !== 'a') { ctx.save(); ctx.translate(7.5, -6); ctx.fillStyle = '#2a4a9a'; ctx.strokeStyle = '#e6c458'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-4.5, -7); ctx.lineTo(4.5, -7); ctx.lineTo(4.5, 1); ctx.quadraticCurveTo(4, 7, 0, 9); ctx.quadraticCurveTo(-4, 7, -4.5, 1); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e6c458'; ctx.fillRect(-.7, -5.5, 1.4, 11); ctx.fillRect(-3, -2.5, 6, 1.4); ctx.restore(); } // (the shield)
    ctx.lineWidth = 1; ctx.strokeStyle = '#14141c';
    ctx.fillStyle = '#f2cca4'; ctx.beginPath(); ctx.arc(0, -19.5, 3.6, 0, 6.3); ctx.fill();
    if (k === 'a') { ctx.fillStyle = '#2e5a3a'; ctx.beginPath(); ctx.moveTo(-4.4, -20); ctx.quadraticCurveTo(0, -27, 4.4, -20); ctx.lineTo(4.4, -22); ctx.quadraticCurveTo(0, -28, -4.4, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8dcb0'; ctx.fillRect(-4, -27, 1, 4); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-8, -14, 3, 10); ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(11, -24); ctx.quadraticCurveTo(18, -14, 11, -4); ctx.stroke(); ctx.lineWidth = .8; ctx.strokeStyle = '#e8dcb0'; ctx.beginPath(); ctx.moveTo(11, -24); ctx.lineTo(11, -4); ctx.stroke(); } // (archer: cap with a feather, quiver, bow)
    else { ctx.fillStyle = '#b4bad0'; ctx.beginPath(); ctx.arc(0, -21, 4.4, Math.PI, 0); ctx.lineTo(4.4, -19); ctx.lineTo(-4.4, -19); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7a8090'; ctx.fillRect(-.7, -21, 1.4, 5); ctx.fillStyle = k === 'c' ? '#ffd84a' : '#d8303a'; ctx.beginPath(); ctx.moveTo(-1, -25); ctx.quadraticCurveTo(-6 - st, -33, -9 - st, -24); ctx.quadraticCurveTo(-4, -26, -1, -22); ctx.closePath(); ctx.fill(); }
    if (k === 'b') { const wv = Math.sin(time * 3 + u.t) * 2.5; ctx.fillStyle = '#2a4a9a'; ctx.strokeStyle = '#e6c458'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-8, -50); ctx.lineTo(-22 + wv, -50); ctx.lineTo(-22 + wv * 1.4, -28); ctx.lineTo(-15, -33); ctx.lineTo(-8, -28); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e6c458'; ctx.beginPath(); ctx.moveTo(-18 + wv * .6, -44); ctx.lineTo(-15, -40); ctx.lineTo(-12, -44); ctx.lineTo(-13, -38); ctx.lineTo(-17, -38); ctx.closePath(); ctx.fill(); }
    if (u.sw > 0) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(8, -8, 12, -1.1, .9); ctx.stroke(); }
    ctx.restore();
    if (!u.dead && u.hp < u.maxHp) { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - 10, y - 34, 20, 3); ctx.fillStyle = '#7ad86a'; ctx.fillRect(x - 10, y - 34, 20 * Math.max(0, u.hp / u.maxHp), 3); }
    if (u.say) dsBubble(x, y - 38, u.say);
  }
  function rsArrowDraw(a) { const k = Math.min(1, a.t / a.dur), x = a.x + (a.tx - a.x) * k, y = a.y + (a.ty - a.y) * k; ctx.save(); ctx.strokeStyle = '#e8dcb0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - (a.tx - a.x) * .08, y - (a.ty - a.y) * .08); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); }
  function rsBarDraw(b) { const x = b.col * 32 + 16; ctx.save(); for (const y of b.rows) for (const oy of [-9, 0, 9]) { ctx.fillStyle = '#6a4a28'; ctx.strokeStyle = '#2a1608'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(x - 13, y * 32 + 16 + oy - 4, 26, 8, 4); ctx.fill(); ctx.stroke(); }
    const y0 = b.rows[0] * 32 + 2; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - 16, y0, 32, 3); ctx.fillStyle = '#ff9a4a'; ctx.fillRect(x - 16, y0, 32 * Math.max(0, b.hp / 40), 3); ctx.restore(); }
  function rsRockDraw(K) { const p = Math.min(1, K.t / 1.3); ctx.save(); ctx.strokeStyle = 'rgba(255,90,60,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(K.x, K.y, 26, 12, 0, 0, 6.3); ctx.stroke();
    if (!K.hit) { const fy = K.y - 120 * (1 - p); ctx.fillStyle = '#7a7a72'; ctx.strokeStyle = '#1e1e1a'; ctx.beginPath(); ctx.arc(K.x, fy - 8, 9, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore(); }
  function rsRoofDraw() { rsCone(ctx, 64.5 * 32, -48, -6, 98, '#2f4f9a', '#7a9af0'); }
  function rsWorld(time) { const G = city && city.gb, R = G && G.rs; if (!R) return;
    if (R.roof) rsRoofDraw();
    for (const b of R.bars) if (!b.cleared) rsBarDraw(b);
    if (R.rock) rsRockDraw(R.rock);
    for (const u of R.army) if (u.wait <= 0) rsSoldierDraw(u, time);
    if (R.pr && !R.pr.inside) { const p = R.pr; rsPrincessDraw(p, time);
      if (p.free && p.hp < p.maxHp) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(p.x - 12, p.y - 48, 24, 3); ctx.fillStyle = '#ff7a8a'; ctx.fillRect(p.x - 12, p.y - 48, 24 * Math.max(0, p.hp / p.maxHp), 3); ctx.restore(); }
      if (p.say) dsBubble(p.x, p.y - 52, p.say); }
    for (const a of R.arrows) rsArrowDraw(a);
    for (const d of R.debris) { ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.r); ctx.globalAlpha = Math.max(0, 1 - d.t / 2.4); ctx.fillStyle = '#7a7480'; ctx.strokeStyle = '#1a1424'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-d.s, -d.s * .6); ctx.lineTo(d.s, -d.s * .4); ctx.lineTo(d.s * .7, d.s * .7); ctx.lineTo(-d.s * .8, d.s * .5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    for (const g of R.rings) { const k = g.t / g.max, rr = 20 + k * 260; ctx.save(); ctx.strokeStyle = 'rgba(255,230,170,' + (1 - k).toFixed(2) + ')'; ctx.lineWidth = 3 + (1 - k) * 4; ctx.beginPath(); ctx.ellipse(g.x, g.y, rr, rr * .45, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
  }
  function rsHud(top) { const G = city && city.gb, R = G && G.rs, b = R && R.beast; if (R) rsCineDraw(R); if (!b || b.state === 'dead' || G.win || b.intro) return; const W2 = W, bw = Math.min(W2 - 70, 230), x = W2 / 2 - bw / 2, y = (top || 0) + 134, k = Math.max(0, b.hp / b.maxHp);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 11px system-ui'; ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.fillStyle = '#ffd0c0'; const t = '🔥 Bestia · ' + Math.ceil(b.hp) + '/' + b.maxHp; ctx.strokeText(t, W2 / 2, y - 6); ctx.fillText(t, W2 / 2, y - 6);
    ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.roundRect(x, y, bw, 9, 5); ctx.fill(); ctx.fillStyle = '#e0503a'; ctx.beginPath(); ctx.roundRect(x + 1.5, y + 1.5, (bw - 3) * k, 6, 3); ctx.fill(); ctx.restore(); }
  function rsCineDraw(R) { // cinema bars while the tower shakes and the beast appears, and a white flash at the explosion
    R.cineK += ((R.cine > 0 ? 1 : 0) - R.cineK) * .08; if (R.cineK > .01) { const hh = 30 * R.cineK; ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, hh); ctx.fillRect(0, H - hh, W, hh); ctx.restore(); }
    if (R.flash > 0) { ctx.save(); ctx.fillStyle = 'rgba(255,244,220,' + (Math.min(1, R.flash) * .75).toFixed(2) + ')'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  function rsWin() { const G = city.gb, R = G.rs; R.ph = 'won'; G.win = true; say('🏆 ¡La princesa está a salvo en Valdoria!', '#bff0c8', true); dqSay('r_end'); rsPrSay('Os debo la vida.'); }
  function rsUpdate(dt) { const G = city && city.gb; if (!G || !G.rs || G.win || G.lost) return; const R = G.rs; R.t += dt; const L = rsLead() / 32;
    if (R.ph === 'road') { while (R.si < RS_STAGES.length && L > RS_STAGES[R.si].x) { const s = RS_STAGES[R.si++]; s.f(); }
      if (!dragon.dead && dragon.x > 61.5 * 32 && dragon.x < 66.8 * 32 && dragon.y < (RS_UP + 2.95) * 32) rsTowerIn(); }
    if (R.pr && !R.pr.free && rsTeam().some(t => Math.hypot(t.x - R.pr.x, t.y - R.pr.y) < 44)) rsRescue();
    if (R.roarT > 0) { R.roarT -= dt; const k = 1 - R.roarT / 3.8; if (k > .25) { shake = Math.max(shake, .12 + k * .6); if (Math.random() < dt * 14) burst(64.5 * 32 + (Math.random() - .5) * 120, 8 + Math.random() * 40, 3, [190, 180, 170]); } if (R.roarT <= 0) rsRoar(); } // (the tower trembles more and more, with dust falling, until the roof blows up)
    if (R.cine > 0) R.cine -= dt; if (R.flash > 0) R.flash = Math.max(0, R.flash - dt * 1.4);
    for (const d of R.debris) { d.t += dt; d.vy += 420 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.r += d.vr * dt; } R.debris = R.debris.filter(d => d.t < 2.4);
    for (const g of R.rings) g.t += dt; R.rings = R.rings.filter(g => g.t < g.max);
    if (!dragon.dead) { const inTw = o => o.x > 61 * 32 && o.x < 67 * 32 && o.y < (RS_UP + 3) * 32, dIn = inTw(dragon); for (const a of G.al) if (!a.dead && (dIn ? Math.hypot(a.x - dragon.x, a.y - dragon.y) > 170 : inTw(a))) { a.x = dragon.x + (Math.random() - .5) * 20; a.y = dragon.y + 8; } } // (on the stairs the team keeps up with you: nobody gets stuck at a turn)
    if (R.ph === 'run') { rsBarsUpdate(dt); while (R.nb < RS_BARS.length && L < RS_BARS[R.nb] + 9) rsBarPlace(RS_BARS[R.nb++]); rsRocks(dt); if (L < 4.5 && R.nb >= RS_BARS.length && R.bars.every(b => b.cleared)) rsFinal(); }
    if (R.ph === 'final') { rsArmyUpdate(dt); rsRocks(dt); }
    rsPrUpdate(dt);
    if (R.beast && R.beast.state === 'dead' && R.ph === 'final') rsWin();
  }
  const RS_CFG = { amb: [], events: [], boss: null, bossName: 'Bestia', title: '👑 Encargo: Rescatar a la princesa', mission: 'rescate', lvl: 9, k: 1.3, front: 'g', reward: 60, endX: 80, sy: () => (3.2 + Math.random() * 2.4 + RS_UP) * 32, lead: () => rsLead(), stage: false, cart: false,
    win: 'La princesa vuelve a Valdoria sana y salva. El ejército celebra la victoria en las puertas, y la corte promete que ese día no se olvidará.' };
  const RS_MAP_FN = () => RS_MAP;
  registerMap({ id: 'drescue', challenge: true, hidden: true, name: 'Rescate de la princesa', label: 'Rescate de la princesa', ico: '👑', boss: 'Bestia', region: 'Desafíos', level: 9, xp: 0, wave: 2,
    grid: RS_MAP_FN, paint: m => rsPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 + RS_UP }, testStart: { x: 2.6, y: 4.5 + RS_UP }, minCamY: -4, greeting: '👑 Rescate de la princesa', bg: '#06100a',
    torches: () => [[1690, 2.9], [1800, 2.9], [1900, 2.9], [2200, 2.9], [2262, 2.9], [1700, 6.2], [1850, 6.2], [2050, 6.2], [2200, 6.2], [1560, 3.1], [1560, 5.9]].map(([x, y], i) => ({ x, y: (y + RS_UP) * 32, lit: true, t: i })).concat([[1992, 12.3], [2136, 9.2], [1992, 6.6], [2136, 3.6], [2012, 1.5], [2116, 1.5]].map(([x, y], i) => ({ x, y: y * 32, lit: true, t: i + .5 }))), light: () => { const R = city && city.gb && city.gb.rs, a = R && R.vuln ? .1 : .03; return `rgba(255,190,120,${a})`; }, theme: { bar: RS_BAR, play: (n, t) => rsBar(n, t), vol: .38 }, onEnter: () => rsEnter(), update: dt => { dgUpdate(dt); dqUpdate(dt); rsUpdate(dt); }, drawWorld: t => { dgWorld(t); rsWorld(t); }, drawHud: top => { dgHud(top); rsHud(top); } });
  function rsForest(m, x, y) { const px = x * 32, py = y * 32, h = hash(x, y); m.fillStyle = '#12301a'; m.fillRect(px, py, 32, 32); for (let k = 0; k < 3; k++) { m.fillStyle = hash(k * 5 + x, y) < .5 ? '#1a4a24' : '#0e2a16'; m.beginPath(); m.arc(px + 6 + hash(k, x + y) * 20, py + 8 + hash(k + 3, y) * 18, 8 + h * 4, 0, 6.3); m.fill(); } }
  function rsPaint(m) { // painted once: the forest above, the river, the bridge, the castle and its tall tower with the staircase, the gates of Valdoria and the plain
    const T = 32;
    for (let y = 0; y < RS_UP; y++) for (let x = 0; x < RS_COLS; x++) rsForest(m, x, y);
    m.save(); m.translate(0, RS_UP * T);
    for (let y = 0; y < RS_ROWS - RS_UP; y++) for (let x = 0; x < RS_COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), ch = RS_MAP[y + RS_UP][x], road = y >= 3 && y <= 5, castle = x >= 48 && x <= 74;
      if (x >= 20 && x <= 33 && (y <= 2 || y >= 6)) { // the river
        m.fillStyle = '#2f6a94'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(210,235,255,.45)'; m.lineWidth = 1; m.beginPath(); m.moveTo(px + 4, py + 10 + h * 8); m.quadraticCurveTo(px + 16, py + 4 + h * 6, px + 28, py + 12); m.stroke(); }
      else if (castle && (y <= 2 || y >= 6)) { m.fillStyle = '#5c5664'; m.fillRect(px, py, T, T); m.strokeStyle = '#1a1420'; m.lineWidth = 1.2; m.strokeRect(px + .5, py + .5, T - 1, T - 1); }
      else if (ch === '.' && road && x >= 20 && x <= 33) { m.fillStyle = '#8a6a3a'; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(60,40,20,.5)'; m.fillRect(px, py + 10, T, 2); m.fillRect(px, py + 22, T, 2); m.fillStyle = '#5a4020'; m.fillRect(px, py + 1, 2, T - 2); m.fillRect(px + T - 2, py + 1, 2, T - 2); }
      else if (ch === '.' && road && castle) { m.fillStyle = '#7a7480'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.25)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1); }
      else if (ch === '.' && road) { m.fillStyle = '#b09060'; m.fillRect(px, py, T, T); for (let k = 0; k < 4; k++) { m.fillStyle = hash(k + x, y) > .5 ? 'rgba(90,60,30,.35)' : 'rgba(230,200,140,.3)'; m.beginPath(); m.ellipse(px + hash(k, x) * T, py + hash(y, k + 2) * T, 2, 1.2, 0, 0, 6.3); m.fill(); } }
      else if (ch === '.') { m.fillStyle = `rgb(${86 + Math.floor(h * 14)},${130 + Math.floor(h * 16)},${70})`; m.fillRect(px, py, T, T); if (h > .6) { m.fillStyle = h > .8 ? '#ffd0e0' : '#fff2a0'; m.beginPath(); m.arc(px + 8 + h * 14, py + 20 + h * 6, 1.8, 0, 6.3); m.fill(); } }
      else rsForest(m, x, y);
    }
    rsValdoria(m); rsCastle(m); m.restore();
    rsTowerPaint(m);
  }
  function rsTowerPaint(m) { // the tower: a tall shaft whose staircase zig-zags up flight after flight, with windows and torches on the way, to the chamber of the princess at the top
    const T = 32, X0 = 62 * T, X1 = 67 * T, Yb = (RS_UP + 3) * T, landing = y => y === 10 || y === 5 || y <= 1;
    rsBrick(m, X0 - 32, 0, X1 - X0 + 64, Yb, '#8a8494', 'rgba(40,34,50,.45)'); const gs = m.createLinearGradient(X0 - 32, 0, X1 + 32, 0); gs.addColorStop(0, 'rgba(0,0,0,.35)'); gs.addColorStop(.5, 'rgba(255,255,255,.08)'); gs.addColorStop(1, 'rgba(0,0,0,.4)'); m.fillStyle = gs; m.fillRect(X0 - 32, 0, X1 - X0 + 64, Yb);
    rsBrick(m, X0, 0, X1 - X0, Yb, '#3a3444', 'rgba(8,4,14,.6)'); m.fillStyle = 'rgba(8,4,14,.35)'; m.fillRect(X0, 0, X1 - X0, Yb);
    for (let y = 0; y <= RS_UP + 2; y++) for (let x = 62; x <= 66; x++) { if (RS_MAP[y][x] !== '.') continue; const px = x * T, py = y * T;
      if (landing(y)) { m.fillStyle = '#8e8898'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.28)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1); }
      else for (let st = 0; st < 4; st++) { const yy = py + st * 8; m.fillStyle = st % 2 ? '#8e8898' : '#aaa4b6'; m.fillRect(px, yy, T, 8); m.fillStyle = 'rgba(0,0,0,.32)'; m.fillRect(px, yy + 6, T, 2); m.fillStyle = 'rgba(255,255,255,.2)'; m.fillRect(px, yy, T, 1); }
      m.fillStyle = '#14101c'; if (RS_MAP[y - 1] && RS_MAP[y - 1][x] !== '.') m.fillRect(px, py, T, 3); if (RS_MAP[y + 1] && RS_MAP[y + 1][x] !== '.') m.fillRect(px, py + T - 3, T, 3); if (RS_MAP[y][x - 1] !== '.') m.fillRect(px, py, 3, T); if (RS_MAP[y][x + 1] !== '.') m.fillRect(px + T - 3, py, 3, T); }
    for (const y of [3, 7, 11]) { rsArchWin(m, X0 - 16, y * T + 4, 10, 22, true); rsArchWin(m, X1 + 16, y * T + 4, 10, 22, true); }
    m.strokeStyle = '#cfc8d8'; m.lineWidth = 4; m.beginPath(); m.moveTo(X0, (RS_UP + 3) * T); m.lineTo(X0, (RS_UP + 2) * T + 8); m.arc(X0 + 32, (RS_UP + 2) * T + 8, 32, Math.PI, 0); m.lineTo(X0 + 64, (RS_UP + 3) * T); m.stroke();
    // the chamber at the top: a window, a red carpet, candelabras and the princess's bed
    const gl = m.createRadialGradient(2064, 14, 2, 2064, 14, 54); gl.addColorStop(0, 'rgba(255,210,120,.55)'); gl.addColorStop(1, 'rgba(255,210,120,0)'); m.fillStyle = gl; m.fillRect(X0, 0, X1 - X0, 70); rsArchWin(m, 2064, 0, 18, 24, true);
    m.fillStyle = '#9a1e2a'; m.fillRect(2032, 24, 64, 40); m.strokeStyle = '#e6c458'; m.lineWidth = 2; m.strokeRect(2033, 25, 62, 38);
    m.fillStyle = '#6a2a4a'; m.fillRect(1992, 30, 30, 26); m.fillStyle = '#f4ecf0'; m.fillRect(1994, 32, 12, 8); m.strokeStyle = '#2a1018'; m.lineWidth = 1; m.strokeRect(1992.5, 30.5, 29, 25);
    for (const cx of [2018, 2112]) { m.fillStyle = '#caa030'; m.fillRect(cx - 1, 40, 2, 16); m.fillRect(cx - 4, 56, 8, 2); m.fillStyle = '#fff2b0'; m.beginPath(); m.ellipse(cx, 37, 2, 3.4, 0, 0, 6.3); m.fill(); }
  }
  function rsBrick(m, x, y, w, h, c1, c2) { m.save(); m.beginPath(); m.rect(x, y, w, h); m.clip(); m.fillStyle = c1; m.fillRect(x, y, w, h); m.strokeStyle = c2; m.lineWidth = 1; for (let r = 0; r * 9 < h; r++) { const yy = y + r * 9; m.beginPath(); m.moveTo(x, yy + .5); m.lineTo(x + w, yy + .5); m.stroke(); for (let c = (r % 2) * 9; c < w; c += 18) { m.beginPath(); m.moveTo(x + c + .5, yy); m.lineTo(x + c + .5, yy + 9); m.stroke(); } } m.restore(); }
  function rsArchWin(m, x, y, w, h, lit) { m.fillStyle = '#16101e'; m.strokeStyle = '#cfc8d8'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(x - w / 2, y + h); m.lineTo(x - w / 2, y + w / 2); m.arc(x, y + w / 2, w / 2, Math.PI, 0); m.lineTo(x + w / 2, y + h); m.closePath(); m.fill(); m.stroke(); if (lit) { m.fillStyle = 'rgba(255,200,100,.9)'; m.beginPath(); m.moveTo(x - w / 2 + 2, y + h - 1); m.lineTo(x - w / 2 + 2, y + w / 2); m.arc(x, y + w / 2, w / 2 - 2, Math.PI, 0); m.lineTo(x + w / 2 - 2, y + h - 1); m.closePath(); m.fill(); m.strokeStyle = 'rgba(90,50,20,.8)'; m.lineWidth = 1; m.beginPath(); m.moveTo(x, y + 2); m.lineTo(x, y + h); m.moveTo(x - w / 2, y + h * .55); m.lineTo(x + w / 2, y + h * .55); m.stroke(); } }
  function rsTower(m, cx, topY, botY, w) { const x0 = cx - w / 2, g = m.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, '#6a6474'); g.addColorStop(.38, '#a8a2b4'); g.addColorStop(1, '#4a4454');
    m.save(); m.beginPath(); m.rect(x0, topY, w, botY - topY); m.clip(); m.fillStyle = g; m.fillRect(x0, topY, w, botY - topY); m.strokeStyle = 'rgba(30,24,40,.4)'; m.lineWidth = 1; for (let r = 0; topY + r * 9 < botY; r++) { const yy = topY + 4 + r * 9; m.beginPath(); m.moveTo(x0, yy + .5); m.lineTo(x0 + w, yy + .5); m.stroke(); for (let c = (r % 2) * 9; c < w; c += 18) { m.beginPath(); m.moveTo(x0 + c + .5, yy); m.lineTo(x0 + c + .5, yy + 9); m.stroke(); } } m.restore();
    m.strokeStyle = '#1a1424'; m.lineWidth = 1.5; m.strokeRect(x0, topY, w, botY - topY); const n = Math.floor(w / 14); for (let i = 0; i < n; i++) { const mx = x0 + 1 + i * (w - 8) / (n - 1); m.fillStyle = '#b0aabc'; m.fillRect(mx, topY - 6, 8, 8); m.strokeRect(mx + .5, topY - 5.5, 7, 7); } }
  function rsCone(m, cx, apexY, baseY, hw, col, col2) { m.fillStyle = col; m.strokeStyle = '#141a3a'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(cx, apexY); m.lineTo(cx + hw, baseY); m.quadraticCurveTo(cx, baseY + 6, cx - hw, baseY); m.closePath(); m.fill(); m.stroke();
    m.save(); m.globalAlpha = .3; m.fillStyle = col2; for (let i = -2; i <= 2; i++) { m.beginPath(); m.moveTo(cx, apexY + 3); m.lineTo(cx + i * hw / 2.4 - hw / 6, baseY + 2); m.lineTo(cx + i * hw / 2.4 + hw / 6, baseY + 2); m.closePath(); m.fill(); } m.restore();
    m.fillStyle = '#ffd84a'; m.strokeStyle = '#8a6a10'; m.lineWidth = 1; m.beginPath(); m.arc(cx, apexY, 3, 0, 6.3); m.fill(); m.stroke(); m.strokeStyle = '#4a3a20'; m.beginPath(); m.moveTo(cx, apexY - 3); m.lineTo(cx, apexY - 12); m.stroke(); m.fillStyle = '#d8303a'; m.beginPath(); m.moveTo(cx, apexY - 12); m.lineTo(cx + 10, apexY - 9); m.lineTo(cx, apexY - 6); m.closePath(); m.fill(); }
  function rsBanner(m, x, y) { m.fillStyle = '#2a4a9a'; m.strokeStyle = '#e6c458'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(x - 9, y); m.lineTo(x + 9, y); m.lineTo(x + 9, y + 38); m.lineTo(x, y + 30); m.lineTo(x - 9, y + 38); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#ffd84a'; m.beginPath(); m.moveTo(x - 5, y + 20); m.lineTo(x - 5, y + 9); m.lineTo(x - 2, y + 14); m.lineTo(x, y + 8); m.lineTo(x + 2, y + 14); m.lineTo(x + 5, y + 9); m.lineTo(x + 5, y + 20); m.closePath(); m.fill(); m.fillStyle = '#e6c458'; m.fillRect(x - 11, y - 2, 22, 3); }
  function rsGate(m, x, w) { m.fillStyle = '#8a8494'; m.strokeStyle = '#1a1424'; m.lineWidth = 1.5; m.fillRect(x, 96, w, 14); m.strokeRect(x + .5, 96.5, w - 1, 13); m.fillStyle = '#3a3a44'; for (let px = x + 6; px < x + w - 4; px += 10) { m.fillRect(px, 110, 2.4, 13); m.beginPath(); m.moveTo(px - 1, 123); m.lineTo(px + 1.2, 128); m.lineTo(px + 3.4, 123); m.closePath(); m.fill(); } }
  function rsCastle(m) { // a castle as in the hero films: crenellated curtain walls with windows and banners, round towers with blue conical roofs, a gatehouse with a raised portcullis, a torch-lit courtyard with a red carpet and the princess's tower room
    const gold = '#e6c458';
    for (const [a, b] of [[1536, 1984], [2144, 2400]]) { // the north wall, seen from the courtyard
      rsBrick(m, a, 12, b - a, 84, '#8a8494', 'rgba(40,34,50,.45)'); const sh = m.createLinearGradient(0, 66, 0, 96); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(10,6,20,.55)'); m.fillStyle = sh; m.fillRect(a, 66, b - a, 30);
      m.fillStyle = '#5a5464'; m.fillRect(a, 12, b - a, 3); m.strokeStyle = '#1a1424'; m.lineWidth = 1; for (let x = a; x < b - 14; x += 22) { m.fillStyle = '#a8a2b4'; m.fillRect(x + 2, 0, 14, 14); m.strokeRect(x + 2.5, .5, 13, 13); } }
    for (const x of [1690, 1790, 1890, 2190, 2248]) rsArchWin(m, x, 34, 12, 24, x !== 1790);
    for (const x of [1740, 1840, 1940, 2220]) rsBanner(m, x, 16);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(1740, 70, 100, 13, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 8px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('CASTILLO DEL ESTE', 1790, 76.5);
    // the south wall: its inner face, the walkway on top and the battlements at the edge
    rsBrick(m, 1536, 192, 864, 40, '#7a7484', 'rgba(40,34,50,.4)'); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(1536, 192, 864, 8); m.fillStyle = '#5e5868'; m.fillRect(1536, 232, 864, 38); m.strokeStyle = 'rgba(0,0,0,.25)'; m.lineWidth = 1; for (let x = 1536; x < 2400; x += 24) { m.beginPath(); m.moveTo(x + .5, 232); m.lineTo(x + .5, 270); m.stroke(); }
    m.fillStyle = '#16101e'; for (let x = 1620; x < 2400; x += 48) m.fillRect(x, 203, 3, 17);
    for (let x = 1536; x < 2386; x += 22) { m.fillStyle = '#a8a2b4'; m.strokeStyle = '#1a1424'; m.fillRect(x + 2, 270, 14, 14); m.strokeRect(x + 2.5, 270.5, 13, 13); }
    for (const x of [1760, 2000, 2200]) rsBanner(m, x, 196);
    // the round towers at the four corners and the two gates
    for (const cx of [1584, 2352]) { rsTower(m, cx, 46, 96, 84); rsArchWin(m, cx, 56, 12, 26, true); rsCone(m, cx, 10, 48, 58, '#2f4f9a', '#7a9af0'); rsTower(m, cx, 238, 288, 84); rsCone(m, cx, 198, 240, 58, '#2f4f9a', '#7a9af0'); rsArchWin(m, cx, 252, 12, 26, true); }
    rsGate(m, 1536, 96); rsGate(m, 2304, 96);
    // the courtyard: a red carpet to the tower and braziers
    m.fillStyle = '#8a1e2a'; m.fillRect(1632, 130, 352, 28); m.strokeStyle = gold; m.lineWidth = 2; m.strokeRect(1633, 131, 350, 26); m.strokeStyle = 'rgba(255,220,120,.4)'; m.lineWidth = 1; for (let x = 1650; x < 1984; x += 24) { m.beginPath(); m.moveTo(x, 138); m.lineTo(x + 8, 144); m.lineTo(x, 150); m.stroke(); }
  }
  function rsValdoria(m) { // the gates of the kingdom: two towers with banners, a lintel with the name and a raised portcullis
    rsBrick(m, 0, 80, 24, 16, '#8a8494', 'rgba(40,34,50,.45)'); rsBrick(m, 0, 192, 24, 24, '#8a8494', 'rgba(40,34,50,.45)');
    rsTower(m, 40, 38, 84, 80); rsArchWin(m, 40, 46, 11, 24, true); rsCone(m, 40, 12, 40, 50, '#b03a2a', '#f08070'); rsBanner(m, 66, 50);
    rsTower(m, 40, 232, 284, 80); rsArchWin(m, 40, 246, 11, 24, true); rsCone(m, 40, 204, 234, 50, '#b03a2a', '#f08070');
    rsGate(m, 0, 80); m.fillStyle = '#3a2208'; m.font = 'bold 8px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('VALDORIA', 40, 103);
  }
