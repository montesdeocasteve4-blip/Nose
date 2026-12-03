  // ---------- Arena: two bosses fight each other ----------
  const ARENA_DUMMY = { dead: true, x: -9999, y: -9999, inv: 1, hp: 1, maxHp: 1, face: 1, vx: 0, vy: 0 };
  function arenaFoes(team, near) {
    // every attack in the game targets "the dragon" and "the minions": in the arena those become the other team
    const foes = heroes.filter(o => o.team && o.team !== team && o.state !== 'dead' && !(o.descend > 0) && !o.mclone && !(o.divine > 0) && !o.enterTo && o.state !== 'perch' && o.type !== 'krakenArm');
    // REGLA: contra 2 o más enemigos (p. ej. los Hermanos Valdoro) cada peleador elige UN objetivo y lo mantiene por un rato (near.tgt, unos 5-7 s), para no dar vueltas entre blancos. Cambia antes si el objetivo muere, se aleja mucho (>300) o no logra alcanzarlo en 3 s; entonces prefiere a otro.
    if (near) {
      const now = arena ? arena.t || 0 : 0, old = near.tgt, dist = old ? Math.hypot(old.x - near.x, old.y - near.y) : 0;
      if (old && dist > 130) near.tgtFar = near.tgtFar === undefined ? now : near.tgtFar; else near.tgtFar = undefined;
      const lost = !old || !foes.includes(old) || now > near.tgtUntil || dist > 300 || (near.tgtFar !== undefined && now - near.tgtFar > 3);
      if (!lost) { foes.splice(foes.indexOf(old), 1); foes.unshift(old); }
      else {
        foes.sort((x, y) => Math.hypot(x.x - near.x, x.y - near.y) - Math.hypot(y.x - near.x, y.y - near.y));
        if (old && foes.length > 1 && foes[0] === old) foes.push(foes.shift()); // (it was the one we lost: try another one)
        near.tgt = foes[0] || null; near.tgtUntil = now + 5 + Math.random() * 2; near.tgtFar = undefined;
      }
    }
    dragon = foes[0] || ARENA_DUMMY; minions = foes.slice(1);
  }
  function arenaRestore() { dragon = arena.me; minions = []; }
  const ARR = {
    arrows: [() => arrows, v => { arrows = v; }], rains: [() => rains, v => { rains = v; }], bombs: [() => bombs, v => { bombs = v; }],
    shocks: [() => shocks, v => { shocks = v; }], blasts: [() => blasts, v => { blasts = v; }], puddles: [() => puddles, v => { puddles = v; }],
    splashes: [() => splashes, v => { splashes = v; }], kunais: [() => kunais, v => { kunais = v; }], lashes: [() => lashes, v => { lashes = v; }], rays: [() => rays, v => { rays = v; }], qmeteors: [() => qmeteors, v => { qmeteors = v; }],
  };
  function arenaRun(keys, fn) { // run a projectile update once per team, so each side only hurts the other
    const all = keys.map(k => ARR[k][0]()), out = keys.map(() => []);
    for (const tm of ['A', 'B']) {
      keys.forEach((k, i) => ARR[k][1](all[i].filter(x => (x.team || 'A') === tm)));
      arenaFoes(tm, null); fn();
      keys.forEach((k, i) => { out[i] = out[i].concat(ARR[k][0]()); });
    }
    keys.forEach((k, i) => ARR[k][1](out[i]));
    arenaRestore();
  }
  function arenaTag(team) {
    for (const k of ['arrows', 'rains', 'bombs', 'puddles', 'rays', 'qmeteors', 'lashes', 'kunais']) for (const x of ARR[k][0]()) if (!x.team) x.team = team;
    for (const p of portals) if (!p.team) p.team = team;
    for (const o of heroes) if (!o.team) { o.team = team; o.inv = 0; }
  }
  const RANGED = new Set(['sage', 'mage', 'flecha', 'archer', 'apprentice', 'healer', 'monkAir', 'ra', 'apollo', 'maiden']);
  function arenaLeash(h, f, dt) {
    if (!f || f.dead || f === ARENA_DUMMY || h.state === 'dead' || h.descend > 0 || h.enterTo || h.anchored) return;
    if (!['walk', 'sit', 'idle', 'recover'].includes(h.state) || h.frozen > 0 || h.immortal > 0 && h.type === 'shaolin') return;
    const dx = f.x - h.x, dy = f.y - h.y, dist = Math.hypot(dx, dy) || 1, ranged = RANGED.has(h.type);
    let dir = 0;
    if (dist > (ranged ? 190 : 120)) dir = 1; // too far: go after the opponent
    else if (ranged && dist < 85) dir = -1; // too close for a ranged fighter: step back a little
    if (!dir) return;
    const sp = Math.max(30, h.speed || 40) * (dir > 0 ? 0.9 : 0.6) * dt * dir;
    const nx = h.x + dx / dist * sp, ny = h.y + dy / dist * sp;
    if (!solidAt(nx, h.y)) h.x = nx;
    if (!solidAt(h.x, ny)) h.y = ny;
    if (Math.abs(dx) > 2 && h.state !== 'swing') h.face = dx > 0 ? 1 : -1;
  }
  function arenaCenter(h, dt) { // a fight in a corner is hard to watch: bosses slowly slide back toward the middle
    if (!h.main || h.state === 'dead' || h.state === 'perch' || h.descend > 0 || h.enterTo || h.jumpH > 0 || h.scripted || h.anchored) return;
    const cx = 17 * TILE, cy = 7 * TILE, ax = cx - h.x, ay = cy - h.y, al = Math.hypot(ax, ay);
    if (al < 110) return;
    const sp = Math.min(1, (al - 110) / 200) * 46 * dt, nx = h.x + ax / al * sp, ny = h.y + ay / al * sp * .8;
    if (!solidAt(nx, h.y)) h.x = nx;
    if (!solidAt(h.x, ny)) h.y = ny;
  }
  function arenaDamage(t, dmg, src) {
    if (t.state === 'dead') return;
    const ranged = !!src && (src.life !== undefined || src.ranged || Math.hypot(src.x - t.x, src.y - t.y) > 60);
    t.hp -= taken(t, dmg * 3, ranged); t.hurtFlash = .2;
    if (src && src.x !== undefined && !t.boss && t.state !== 'zen') { const ax = t.x - src.x, ay = t.y - src.y, al = Math.hypot(ax, ay) || 1; t.vx += ax / al * 120; t.vy += ay / al * 120; }
    if (t.hp <= 0) killHero(t);
  }
  function startArenaIntro(i) {
    const type = arena.picks[i], team = i ? 'B' : 'A', x = (i ? 21 : 13) * TILE, y = 7 * TILE, side = i ? 1 : -1;
    introBoss(type, x, y, side, team, h => { h.team = team; h.inv = 0; h.main = true; h.face = -side; });
  }
  function introBoss(type, x, y, side, team, mark) {
    if (type === 'kraken') { // a dark pool, and the Kraken rises out of it with its arms
      const h = spawnKraken(x, y, true); mark(h); h.face = -side; h.poolK = 0; h.rise = 0;
      for (const a of h.arms) { a.team = team; a.inv = 0; a.hidden = true; }
      cine = { t: 0, x, y, arena: true, len: 4.2, krakenIn: h }; say('El agua empieza a brotar...', '#9ad8ff', true); return;
    }
    if (type === 'elder') { // he comes down from the sky, wings beating
      spawnHero('elder', x, y); const h = heroes[heroes.length - 1]; Object.assign(h, { small: true, hp: 2700, maxHp: 2700, dmg: 34, flyH: 360, arenaIn: true, cdRoar: 5, cdFlap: 4, cdDivine: 7, cdBite: 1, cdBreath: 3 }); mark(h); h.face = -side;
      cine = { t: 0, x, y: y - 30, arena: true, len: 3, elderIn: h }; return;
    }
    if (type === 'shinobi') { // a smoke bomb bursts... and he is standing in it
      spawnHero('shinobi', x, y); const h = heroes[heroes.length - 1]; mark(h);
      ninjaPuff(x, y, true); ninjaPuff(x + 8, y - 6, true); shake = .3;
      cine = { t: 0, x, y, arena: true, len: 2 }; say('¡El Maestro de las Sombras!', '#c8a0ff', true); return;
    }
    if (type === 'beast') { // the ground cracks open and Mordrak climbs out, roaring
      spawnHero('beast', x, y); const h = heroes[heroes.length - 1]; mark(h); h.state = 'roar'; h.st = 0; h.roared = true; h.arenaIn = true;
      shake = .8; vfx.push({ kind: 'flash', x, y: y - 20, t: 0, max: .6, r: 120, col: '255,60,30' });
      for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x, y, t: -k * .15, max: 1, r: 200, col: '255,80,60' });
      shocks.push({ x, y: y + 8, t: 0 }); burst(x, y + 4, 40, [120, 90, 80]);
      cine = { t: 0, x, y, arena: true, len: 3 }; say('¡MORDRAK, EL TERROR ENCADENADO!', '#ff4a3a', true); return;
    }
    if (type === 'darkness') {
      spawnHero('darkness', x, y); const h = heroes[heroes.length - 1]; mark(h); h.fadeIn = 1.6;
      cine = { t: 0, x, y, arena: true, len: 2.8, darkIn: true };
      say('La oscuridad despierta...', '#c08aff', true); return;
    }
    if (type === 'trident') {
      cine = { t: 0, x, y, arena: true, len: 3.4, pool: { x, y, team, side, done: false } };
      say('Algo se mueve en el agua...', '#9ad8ff', true); return;
    }
    if (type === 'athena') { // Athena: no phases here, only her last, fast form
      spawnHero('athena', x, y); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { arenaGod: true, arenaAth: true, hp: 3200, maxHp: 3200, dmg: 26, ph: 5, ev: 0, natk: 0, cdBlink: .3, cdJab: 0, lock: true, state: 'walk', pose: 'proud', divine: 1, dvLift: 420, divA: 0, scripted: true, face: -side, arenaScale: .8, r: 8 }); athBounds(true);
      cine = { t: 0, x, y, arena: true, len: 3.6, divineIn: [h], divTitle: '¡Atenea!', divTitleCol: '#cfe0ff', divCols: [['150,190,255', '225,240,255', '190,215,255']], divSpark: [190, 215, 255], divRipple: '190,215,255' }; return;
    }
    if (type === 'ares') { // Ares and Apollo, a pair
      const mk3 = (t2, yy, hp, dmg) => { spawnHero(t2, x, yy); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { arenaGod: true, hp, maxHp: hp, dmg, lock: true, state: 'walk', divine: 1, dvLift: 420, divA: 0, scripted: true, face: -side }); return h; };
      const R = mk3('ares', y - 22, 2280, 36), P = mk3('apollo', y + 22, 1470, 23.4); R.arenaScale = .62; R.r = 9; P.arenaScale = .82; P.r = 8;
      cine = { t: 0, x, y, arena: true, len: 3.6, divineIn: [R, P], divTitle: '¡Ares y Apolo!', divTitleCol: '#ff9a7a', divCols: [['255,70,50', '255,205,185', '255,110,80'], ['255,220,120', '255,248,210', '255,230,150']], divSpark: [255, 190, 120], divRipple: '255,170,110' }; return;
    }
    if (type === 'zeus') { // Zeus: thunder, and then he is there
      spawnHero('zeus', x, y); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { arenaGod: true, arenaHp: 6500, dmg: 27, lock: true, state: 'stand', eyes: 'look', scripted: true, alpha: 0, face: -side });
      cine = { t: 0, x, y, arena: true, len: 3.6, zeusInArena: h }; return;
    }
    if (type === 'maiden') { // the Maiden of the snows comes down in a column of pale light
      spawnHero('maiden', x, y); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { arenaGod: true, hp: 3000, maxHp: 3000, lock: true, phase: 0, form: 0, divine: 1, dvLift: 420, divA: 0, scripted: true, face: -side, arenaScale: .9 }); h.dvLift = 0;
      cine = { t: 0, x, y, arena: true, len: 3.6, coldIn: h }; return;
    }
    if (type === 'herc') { // Hercules and Achilles: a divine entrance, each coming down a column of golden light
      const mk2 = (t2, yy, hp, dmg) => { spawnHero(t2, x, yy); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { hp, maxHp: hp, dmg, lock: true, state: 'stand', flyH: 420, divA: 0, divine: 1, scripted: true, face: -side }); return h; };
      const H = mk2('herc', y - 22, 1500, 28), A = mk2('achil', y + 22, 1100, 24); for (const e of [H, A]) { e.arenaSmall = true; e.r = Math.round(e.r * .75); }
      cine = { t: 0, x, y, arena: true, len: 3.6, divineIn: [H, A] }; return;
    }
    if (type === 'ra') { // Ra raises a hand and makes a small artificial sun that follows him
      spawnHero('ra', x, y); const h = heroes[heroes.length - 1]; mark(h); Object.assign(h, { arenaRa: true, arenaSmall: true, r: 8, hp: 2500, maxHp: 2500, lock: true, sunK: 0, pose: 'cross', face: -side });
      cine = { t: 0, x, y, arena: true, len: 3.6, raIn: h }; return;
    }
    if (type === 'sage') { spawnHero('sage', x, y); mark(heroes[heroes.length - 1]); cine = { t: 0, x, y, arena: true, len: 3 }; return; }
    if (type === 'shaolin') {
      const rx = x + side * 2.4 * TILE; rocks.push({ x: rx, y });
      spawnHero('shaolin', rx, y); const h = heroes[heroes.length - 1]; mark(h);
      Object.assign(h, { state: 'perch', st: 0, jumpH: 50, px0: rx, py0: y, landX: x, landY: y });
      cine = { t: 0, x, y, arena: true, len: 2.6 }; say('Un monje medita sobre la roca...', '#ffb04a', true); return;
    }
    if (type === 'golden') {
      [['thrust', -1.1], ['heal', 0], ['boost', 1.1]].forEach(([v, dy], k) => {
        spawnHero('golden', x + side * (5 + k * 0.3) * TILE, y + dy * TILE); const h = heroes[heroes.length - 1]; mark(h);
        h.gv = v; h.enterTo = x;
      });
      cine = { t: 0, x, y, arena: true, len: 3.8 }; say('¡Los Caballeros Dorados!', '#ffd34a', true); return;
    }
    portals.push({ x, y, t: 0, type, spawned: false, big: type !== 'mage', team, main: true });
    cine = { t: 0, x, y, arena: true, len: type === 'mage' ? 2.2 : 3.6 };
  }
  const cheerEl = document.getElementById('cheer');
  let cheerOn = false;
  function cheerFor(team) { // only one favourite at a time: switching sides moves the +5% to the other fighter
    if (!arena || arena.phase !== 'fight') return;
    arena.flags = arena.flags || { A: 0, B: 0 };
    const switched = !(arena.cheer && arena.cheer[team]);
    arena.cheer = { [team]: true };
    document.getElementById('cheerA').classList.toggle('on', team === 'A');
    document.getElementById('cheerB').classList.toggle('on', team === 'B');
    const tgt = heroes.find(o => o.team === team && o.main && o.state !== 'dead') || heroes.find(o => o.team === team && o.state !== 'dead');
    const col = team === 'A' ? '255,90,80' : '90,150,255';
    if (switched && tgt) { vfx.push({ kind: 'flash', x: tgt.x, y: tgt.y - 16, t: 0, max: .5, r: 50, col }); burst(tgt.x, tgt.y - 16, 30, team === 'A' ? [255, 140, 120] : [140, 190, 255]); }
    arena.flags[team] = Math.min(14, arena.flags[team] + 1);
    // something different each time: hearts, confetti, a wave of flags... or, once per fight, a fan who runs onto the sand
    const r = Math.random();
    if (!arena.fanDone && r < 0.3) startFan(team);
    else if (tgt && r < 0.6) for (let k = 0; k < 10; k++) {
      const top = Math.random() < .5, sx = (team === 'A' ? 10 + Math.random() * 7 : 17 + Math.random() * 7) * TILE, sy = (top ? 0.6 : 13.4) * TILE;
      vfx.push({ kind: 'heart', x: sx, y: sy, tx: tgt.x, ty: tgt.y - 20, t: -k * 0.05, max: .9, col });
    }
    else if (tgt && r < 0.85) for (let k = 0; k < 46; k++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 120 + Math.random() * 160;
      vfx.push({ kind: 'confetti', x: tgt.x + (Math.random() - .5) * 20, y: tgt.y - 40, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, max: 1.6 + Math.random() * .6, rot: Math.random() * 6, spin: (Math.random() - .5) * 20,
        col: ['#ff4a5a', '#ffd34a', '#4ad07a', '#4a9aff', '#c070ff', '#ffffff'][Math.floor(Math.random() * 6)] });
    }
    else arena.flags[team] = Math.min(14, arena.flags[team] + 4); // the whole stand raises its flags
    sfx('cheer'); if (navigator.vibrate) navigator.vibrate(25);
  }
  // ---------- the fan who runs onto the sand (once per fight) ----------
  function startFan(team) {
    arena.fanDone = true;
    const fighters = heroes.filter(o => o.main && o.state !== 'dead');
    const mx = fighters.length ? fighters.reduce((t, o) => t + o.x, 0) / fighters.length : 17 * TILE, my = fighters.length ? fighters.reduce((t, o) => t + o.y, 0) / fighters.length : 7 * TILE;
    const sx = mx + (Math.random() - .5) * 120;
    arena.fan = { team, x: sx, y: 12.6 * TILE, tx: mx + (Math.random() < .5 ? -1 : 1) * 30, ty: my + 26, state: 'run', t: 0, face: 1,
      shirt: team === 'A' ? '#e8402e' : '#3f8cff', name: ARENA_NAME[arena.picks[team === 'A' ? 0 : 1]].replace(/^(El|La|Los) /, '') };
  }
  function fanHit(f) { // anything that would hurt a fighter there knocks him out
    for (const o of heroes) if (o.state !== 'dead' && !['walk', 'recover', 'sit', 'medit', 'zen', 'perch'].includes(o.state) && Math.hypot(o.x - f.x, o.y - f.y) < 40) return true;
    for (const a of arrows) if (Math.hypot(a.x - f.x, a.y - (f.y - 8)) < 14) return true;
    for (const r of rays) if (r.hit && r.t < .45) { const px = f.x - r.x1, py = f.y - 6 - r.y1, al = px * r.dx + py * r.dy; if (al > 0 && al < r.len && Math.abs(px * r.dy - py * r.dx) < 14) return true; }
    for (const l of lashes) if (l.whip > 0 && Math.hypot(l.x - f.x, l.y - f.y) < 34) return true;
    for (const q of qmeteors) if (q.t > 1.05 && Math.hypot(q.x - f.x, q.y - f.y) < 34) return true;
    for (const sh of shocks) if (sh.t < .2 && Math.hypot(sh.x - f.x, sh.y - f.y) < 50) return true;
    return false;
  }
  function updateFan(dt) {
    const f = arena && arena.fan; if (!f) return;
    f.t += dt;
    const go = (tx, ty, sp) => { const ax = tx - f.x, ay = ty - f.y, al = Math.hypot(ax, ay); if (al < 3) return true; f.x += ax / al * Math.min(al, sp * dt); f.y += ay / al * Math.min(al, sp * dt); if (Math.abs(ax) > 1) f.face = ax > 0 ? 1 : -1; return false; };
    if (f.state === 'run' || f.state === 'wave') {
      if (f.state === 'run' && go(f.tx, f.ty, 90)) { f.state = 'wave'; f.t = 0; }
      if (f.state === 'wave') { // jumps and waves, slowly getting closer to the action
        const fighters = heroes.filter(o => o.main && o.state !== 'dead');
        if (fighters.length) { const n = fighters.reduce((a, b) => Math.hypot(b.x - f.x, b.y - f.y) < Math.hypot(a.x - f.x, a.y - f.y) ? b : a); go(n.x, n.y + 8, 14); f.face = n.x > f.x ? 1 : -1; }
      }
      if (f.t > 0.3 && fanHit(f)) {
        f.state = 'ko'; f.t = 0; shake = Math.max(shake, .2);
        burst(f.x, f.y - 8, 14, [255, 255, 255]);
        f.nurses = { x: f.x + 90, y: 13 * TILE, state: 'come', t: 0 };
        if (f.nurses.x > 31 * TILE) f.nurses.x = f.x - 90;
      }
      if (f.state === 'wave' && f.t > 10) { f.state = 'leave'; f.t = 0; } // nobody hit him: he goes back to his seat
    } else if (f.state === 'ko') {
      const n = f.nurses; n.t += dt;
      if (n.state === 'come') { // two little nurses hurry in with a stretcher
        const ax = f.x - n.x, ay = f.y - n.y, al = Math.hypot(ax, ay);
        if (al < 4) { n.state = 'load'; n.t = 0; } else { n.x += ax / al * Math.min(al, 80 * dt); n.y += ay / al * Math.min(al, 80 * dt); }
      } else if (n.state === 'load') { if (n.t > 0.6) { n.state = 'carry'; n.t = 0; } }
      else if (n.state === 'carry') { // ...and carry him off
        n.y += 70 * dt; f.x = n.x; f.y = n.y;
        if (n.y > 13.6 * TILE) { arena.fan = null; return; }
      }
    } else if (f.state === 'leave') { if (go(f.x, 13.6 * TILE, 70)) arena.fan = null; }
  }
  function drawFanPerson(x, y, face, shirt, t, pose) { // a tiny spectator
    ctx.save(); ctx.translate(x, y); ctx.scale(face, 1);
    if (pose === 'down') ctx.rotate(-Math.PI / 2);
    const jump = pose === 'wave' ? Math.abs(Math.sin(t * 9)) * 4 : 0, step = pose === 'run' ? Math.sin(t * 16) * 2 : 0;
    ctx.translate(0, -jump);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; if (pose !== 'down') { ctx.beginPath(); ctx.ellipse(0, 9 + jump, 6, 2, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#3a3a4a'; ctx.fillRect(-3 + step, 3, 2, 6); ctx.fillRect(1 - step, 3, 2, 6);
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(-4, -5, 8, 9, 2); ctx.fill();
    ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a3a20'; ctx.beginPath(); ctx.arc(0, -9.5, 4, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.2, -8.5, 1.2, 1.2);
    // arms: waving above the head, or a big foam finger
    const wv = Math.sin(t * 14) * .6;
    ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-3, -3); ctx.lineTo(-6, pose === 'wave' ? -11 + wv * 3 : 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, -3); ctx.lineTo(6, pose === 'wave' ? -12 - wv * 3 : 1); ctx.stroke();
    if (pose !== 'down') { ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(4.5, pose === 'wave' ? -19 - wv * 3 : -6, 4, 7, 1.5); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(5.8, pose === 'wave' ? -18 - wv * 3 : -5, 1.4, 3); }
    ctx.lineCap = 'butt';
    ctx.restore();
  }
  function drawFan(time) {
    const f = arena && arena.fan; if (!f) return;
    if (f.state === 'ko' && f.nurses && f.nurses.state !== 'come') { // on the stretcher between the two nurses
      const n = f.nurses, sx = n.x, sy = n.y;
      ctx.fillStyle = '#7a5a30'; ctx.fillRect(sx - 18, sy - 4, 36, 2); ctx.fillRect(sx - 18, sy + 2, 36, 2);
      ctx.fillStyle = '#f4f0e6'; ctx.fillRect(sx - 14, sy - 3, 28, 6);
      drawFanPerson(sx + 2, sy - 2, 1, f.shirt, time, 'down');
      drawNurse(sx - 20, sy, time, n.state === 'carry'); drawNurse(sx + 20, sy, time, n.state === 'carry');
      return;
    }
    if (f.state === 'ko') {
      drawFanPerson(f.x, f.y, f.face, f.shirt, time, 'down');
      for (let k = 0; k < 3; k++) { const a = time * 5 + k * 2.1; ctx.fillStyle = '#ffd34a'; ctx.font = '8px system-ui'; ctx.textAlign = 'center'; ctx.fillText('★', f.x - 4 + Math.cos(a) * 8, f.y - 12 + Math.sin(a) * 3); }
      if (f.nurses) { drawNurse(f.nurses.x - 16, f.nurses.y, time, true); drawNurse(f.nurses.x + 16, f.nurses.y, time, true); ctx.fillStyle = '#7a5a30'; ctx.fillRect(f.nurses.x - 16, f.nurses.y - 3, 32, 2); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(f.nurses.x - 12, f.nurses.y - 2, 24, 4); }
      return;
    }
    drawFanPerson(f.x, f.y, f.face, f.shirt, time, f.state === 'wave' ? 'wave' : 'run');
    if (f.state === 'wave') { // shouting for the favourite
      const txt = `¡Vamos ${f.name}!`;
      ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const w = ctx.measureText(txt).width + 8;
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.roundRect(f.x - w / 2, f.y - 36, w, 12, 5); ctx.fill();
      ctx.fillStyle = f.team === 'A' ? '#c8382a' : '#2f6ad8'; ctx.fillText(txt, f.x, f.y - 30);
    }
  }
  function drawNurse(x, y, time, walking) { // a little nurse with a red-cross cap
    const step = walking ? Math.sin(time * 16) * 1.5 : 0;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 8, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8e8f0'; ctx.fillRect(-2.5 + step, 3, 2, 5); ctx.fillRect(.5 - step, 3, 2, 5);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-4, -5, 8, 9, 2); ctx.fill();
    ctx.fillStyle = '#e8364f'; ctx.fillRect(-.7, -3, 1.4, 4); ctx.fillRect(-2, -1.7, 4, 1.4);
    ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(-3.6, -12.5, 7.2, 3); ctx.fillStyle = '#e8364f'; ctx.fillRect(-.6, -12.2, 1.2, 2.4); ctx.fillRect(-1.6, -11.6, 3.2, 1.2);
    ctx.restore();
  }
  document.getElementById('cheerA').addEventListener('click', () => cheerFor('A'));
  document.getElementById('cheerB').addEventListener('click', () => cheerFor('B'));
  function drawCrowdFlags(time) {
    if (!arena || !arena.flags) return;
    for (const team of ['A', 'B']) for (let i = 0; i < arena.flags[team]; i++) {
      const x = (team === 'A' ? 16.3 - i * 1.05 : 17.7 + i * 1.05) * TILE, y = (i % 2 ? 13.3 : 0.75) * TILE, w = Math.sin(time * 8 + i) * 3;
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x, y - 12); ctx.stroke();
      ctx.fillStyle = team === 'A' ? '#e8402e' : '#3f8cff';
      ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.quadraticCurveTo(x + 6, y - 12 + w, x + 12, y - 9 + w); ctx.lineTo(x, y - 5); ctx.closePath(); ctx.fill();
    }
  }
  function updateArena(dt) {
    const showCheer = arena.phase === 'fight' && !arena.v2;
    if (showCheer !== cheerOn) { cheerOn = showCheer; cheerEl.hidden = !showCheer; if (showCheer) { document.getElementById('cheerA').setAttribute('aria-label', 'Apoyar a ' + ARENA_NAME[arena.picks[0]]); document.getElementById('cheerB').setAttribute('aria-label', 'Apoyar a ' + ARENA_NAME[arena.picks[1]]); document.getElementById('cheerA').classList.remove('on'); document.getElementById('cheerB').classList.remove('on'); } }
    arena.t = (arena.t || 0) + dt;
    updateFan(dt);
    if (arena.v2) baUpdate(dt);
    if (!cine) for (const o of heroes) if (o.enterTo) { o.enterTo = null; o.vx = 0; }
    if (arena.phase === 'intro' && !cine && !arena.v2) {
      for (const o of heroes) o.hold = true; /* whoever has already made an entrance waits, so nobody gets a head start */
      arena.wait -= dt;
      if (arena.wait <= 0) {
        if (arena.idx < 2) { startArenaIntro(arena.idx); arena.idx++; arena.wait = 0.5; }
        else { say('¡A pelear!', '#ff6a3a', true); arena.phase = 'fight'; for (const o of heroes) o.hold = false; }
      }
    } else if (arena.phase === 'fight') {
      const alive = tm => heroes.some(o => o.team === tm && o.main && o.state !== 'dead');
      const a = alive('A'), b = alive('B');
      if (!a || !b) {
        arena.phase = 'end'; arena.endT = 5;
        const w = a ? 0 : b ? 1 : -1;
        say(w < 0 ? '¡Empate!' : `¡Gana ${ARENA_NAME[arena.picks[w]]}!`, '#ffd34a', true);
      }
    } else if (arena.phase === 'end') {
      arena.endT -= dt;
      if (arena.endT <= 0 && !trans) travel('dungeon');
    }
  }
  const ARENA_CDS = {
    horseman: [['🐎', 'cdCharge'], ['🗡️', 'cdSlash'], ['🦵', 'cdStomp']],
    champion: [['💨', 'cdDash'], ['⚔️', 'cdLethal'], ['📯', 'cdSummon'], ['✨', 'cdBless']],
    boss: [['💨', 'cdDash'], ['⚔️', 'cdLethal'], ['📯', 'cdSummon'], ['✨', 'cdBless']],
    darkness: [['🌑', 'cdRay'], ['🫳', 'cdPull'], ['〰️', 'cdLash'], ['🌘', 'cdEclipse']],
    royal: [['🛡️', 'cdBash'], ['🌪️', 'cdTornado'], ['👑', 'cdKing'], ['💀', 'once:lastStand']],
    flecha: [['🏹', 'cdSuper'], ['🌧️', 'cdRain'], ['✨', 'cdTp'], ['🧥', 'cloak']],
    mage: [['🔮', 'cdBall'], ['💪', 'cdBuff']],
    trident: [['🦷', 'cdBite'], ['💧', 'cdOrb'], ['🦈', 'cdShark'], ['🌊', 'cdSurf'], ['🌀', 'cdTide']],
    shaolin: [['🦶', 'cdJump'], ['🧘', 'cdMed'], ['🗿', 'once:statueDone']],
    sage: [['⚡', 'cdZap'], ['🔆', 'orbs'], ['🗿', 'once:golemDone']],
    beast: [['🐾', 'cdPounce'], ['⛓️', 'cdChain'], ['📢', 'cdRoar'], ['👹', 'cdSummon']],
    kraken: [['🦑', 'cdSlam'], ['👁️', 'cdUlt']],
    elder: [['🦷', 'cdBite'], ['🔥', 'cdBreath'], ['📢', 'cdRoar'], ['🪽', 'cdFlap'], ['☄️', 'cdDivine'], ['💀', 'once:ultDone']],
    shinobi: [['🗡️', 'cdKunai'], ['💨', 'cdSmoke'], ['👥', 'cdClone'], ['🐉', 'cdUlt'], ['⚔️', 'once:katana']],
    ra: [['☄️', 'cdVolley'], ['🔥', 'cdBolt'], ['💨', 'cdDash'], ['☀️', 'cdSun']],
    athena: [['🗡️', 'cdLunge'], ['🛡️', 'cdBash'], ['💨', 'cdBlink'], ['🌀', 'cdSpin'], ['🔱', 'cdThrow']],
    maiden: [['🌬️', 'cdGust'], ['❄️', 'cdBall'], ['🧊', 'cdRay'], ['🏔️', 'cdAval'], ['🌨️', 'cdRain'], ['💫', 'cdCharge']],
    zeus: [['🔨', 'zcd.slam'], ['🌩️', 'zcd.power'], ['⚔️', 'zcd.melee'], ['✨', 'zcd.tp'], ['🦅', 'zcd.eagle']],
  };
  const ARENA_PAIR_CDS = { herc: [['💥', 'herc', 'cdSlam'], ['👊', 'herc', 'cdPunch'], ['💨', 'achil', 'cdDash'], ['⚔️', 'achil', 'cdSlash']], ares: [['🏹', 'apollo', 'cdShot'], ['🎯', 'apollo', 'cdFan'], ['☀️', 'apollo', 'cdSun']] }; // the pairs: each skill belongs to one of the two
  function arenaCds(team, type) {
    const units = heroes.filter(o => o.team === team && o.main);
    if (type === 'brothers') return units.map(o => ({ ico: o.gv === 'bsword' ? '🗡️' : '🛡️', h: o, k: o.gv === 'bsword' ? 'cdA' : 'bashCd' }));
    if (type === 'golden') return units.map(o => ({ ico: { thrust: '🗡️', heal: '💚', boost: '⚡' }[o.gv] || '⚔️', h: o, k: 'cdA' }));
    if (ARENA_PAIR_CDS[type]) return ARENA_PAIR_CDS[type].map(([ico, t, k]) => ({ ico, h: units.find(o => o.type === t) || units[0], k })).filter(c => c.h);
    const h = units[0]; if (!h) return [];
    return (ARENA_CDS[type] || []).map(([ico, k]) => ({ ico, h, k }));
  }
  function drawCdIcon(x, y, c) {
    const h = c.h, dead = h.state === 'dead';
    let frac = 0, txt = '', used = false;
    if (c.k.startsWith('once:')) used = !!h[c.k.slice(5)];
    else if (c.k === 'cloak') { frac = h.cloak ? 0 : 1; txt = h.cloak ? '' : '30%'; } // lights up once she wraps herself
    else if (c.k === 'orbs') { frac = h.firing ? 0 : 1 - Math.min(1, ((h.orbs || 0) + (h.orbT || 0) / 2) / 4); txt = h.firing ? '' : `${h.orbs || 0}`; }
    else {
      const dot = c.k.indexOf('.'), v = (dot > 0 ? (h[c.k.slice(0, dot)] || {})[c.k.slice(dot + 1)] : h[c.k]) || 0; h.cdMax = h.cdMax || {};
      if (v > (h.cdMax[c.k] || 0)) h.cdMax[c.k] = v;
      frac = v > 0 ? v / (h.cdMax[c.k] || 1) : 0; if (v > 0.05) txt = v < 10 ? v.toFixed(1) : Math.ceil(v) + '';
    }
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
    ctx.font = '13px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (frac > 0 && !dead) { // dark sweep that shrinks as the ability recharges
      ctx.fillStyle = 'rgba(90,90,110,.55)'; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.arc(x, y, 12, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = dead || used ? .3 : frac > 0 ? .55 : 1; ctx.fillText(c.ico, x, y + 1); ctx.globalAlpha = 1;
    ctx.lineWidth = 2; ctx.strokeStyle = dead || used ? '#555' : frac > 0 ? '#777' : '#ffe07a';
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
    if (txt && !dead) { ctx.font = 'bold 10px system-ui'; ctx.fillStyle = '#000'; ctx.fillText(txt, x + 1, y + 1); ctx.fillStyle = '#fff'; ctx.fillText(txt, x, y); }
  }
  function drawArenaBars(top) {
    arena.picks.forEach((k, i) => {
      const units = heroes.filter(o => o.team === (i ? 'B' : 'A') && o.main);
      const hp = units.reduce((t, o) => t + Math.max(0, o.state === 'dead' ? 0 : o.hp), 0), mx = units.reduce((t, o) => t + o.maxHp, 0) || 1;
      const w = (W - 44) / 2, bx = i ? W / 2 + 6 : 16, by = top + 96;
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.roundRect(bx - 3, by - 3, w + 6, 16, 6); ctx.fill();
      ctx.fillStyle = '#2a1018'; ctx.fillRect(bx, by, w, 10);
      ctx.fillStyle = i ? '#3f8cff' : '#ff4a3a'; ctx.fillRect(bx, by, w * hp / mx, 10);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText((arena.cheer && arena.cheer[i ? 'B' : 'A'] ? '📣 ' : '') + (units.some(o => o.cloak && o.state !== 'dead') ? 'La Flecha (en su capa)' : units.some(o => o.lastStand && o.state !== 'dead') ? 'Caballero del Rey (último aliento)' : ARENA_NAME[k]), bx + w / 2, by - 10);
      arenaCds(i ? 'B' : 'A', k).forEach((c, j) => drawCdIcon(bx + 14 + j * 30, by + 30, c));
    });
  }
  function processArrows(dt) {
    for (let i = arrows.length - 1; i >= 0; i--) {
      const a = arrows[i]; a.life += dt;
      if (a.homing && !dragon.dead && a.life < 2.2) { // an arrow that follows you only halfway: it turns slowly, so a dodge sends it past
        const ang = Math.atan2(a.vy, a.vx); let df = Math.atan2(dragon.y - 2 - a.y, dragon.x - a.x) - ang; df = Math.atan2(Math.sin(df), Math.cos(df));
        const turn = Math.max(-a.turn * dt, Math.min(a.turn * dt, df)), sp = Math.hypot(a.vx, a.vy); a.vx = Math.cos(ang + turn) * sp; a.vy = Math.sin(ang + turn) * sp;
        if (Math.random() < .5) sparks.push({ x: a.x, y: a.y, vx: 0, vy: 0, life: 0, max: .35, col: a.tint || [120, 255, 190] });
      }
      a.x += a.vx * dt; a.y += a.vy * dt;
      const d = dragon;
      if (a.friendly) {
        const h = heroes.find(h => h.state !== 'dead' && Math.hypot(a.x - h.x, a.y - (h.y - 2)) < 12);
        if (h) {
          MN.skip = !!a.knife; h.hp -= taken(h, a.dmg, true); MN.skip = false; h.hurtFlash = .2; h.vx += a.vx * .3; h.vy += a.vy * .3;
          if (a.owner) { gainXp(a.owner, a.dmg); leech(a.owner, a.dmg); }
          if (h.hp <= 0) killHero(h);
          arrows.splice(i, 1); continue;
        }
      } else if (a.pierce) { // magic arrows go through everyone
        a.hitSet = a.hitSet || new Set();
        const rad = a.big ? 18 : 12;
        const kn = o => { if (!a.knock) return; const sp = Math.hypot(a.vx, a.vy) || 1; o.vx += a.vx / sp * a.knock; o.vy += a.vy / sp * a.knock; };
        if (!d.dead && !a.hitSet.has(d) && Math.hypot(a.x - d.x, a.y - (d.y - 2)) < rad + 2) { a.hitSet.add(d); if (d.inv <= 0) hurtDragon(a); kn(d); }
        for (const m of minions) if (m.state !== 'dead' && !a.hitSet.has(m) && Math.hypot(a.x - m.x, a.y - (m.y - 2)) < rad) { a.hitSet.add(m); hurtMinion(m, a); if (a.knock) { kn(m); m.flung = 0.4; } }
      } else {
        if (!d.dead && Math.hypot(a.x - d.x, a.y - (d.y - 2)) < 13) {
          if (d.inv <= 0) hurtDragon(a);
          if (a.water) { d.wet = 4; fireHeld = false; splashes.push({ x: d.x, y: d.y, t: 0 }); say('¡Te apagó el fuego!', '#9ad8ff'); }
          arrows.splice(i, 1); continue;
        }
        const m = minions.find(m => m.state !== 'dead' && Math.hypot(a.x - m.x, a.y - (m.y - 2)) < 11);
        if (m) { hurtMinion(m, a); arrows.splice(i, 1); continue; }
      }
      if (solidAt(a.x, a.y) || a.life > 3) {
        sparks.push({ x: a.x, y: a.y, vx: -a.vx * .2, vy: -a.vy * .2, life: 0, max: .25, col: [220, 220, 220] });
        arrows.splice(i, 1);
      }
    }
  }
  function unstick(h, dt) { // a boss stuck in a corner drifts gently back toward open ground
    if (['zen', 'perch', 'dash', 'bash', 'surf', 'sharkDash', 'tornado', 'jump', 'frenzy', 'thrust', 'pull'].includes(h.state) || h.descend > 0 || h.enterTo || h.type === 'goblinElite' || h.anchored) return;
    let px = 0, py = 0, n = 0;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, ux = Math.cos(a), uy = Math.sin(a); if (solidAt(h.x + ux * 46, h.y + uy * 40)) { px -= ux; py -= uy; n++; } }
    h.wallT = n >= 4 ? (h.wallT || 0) + dt : Math.max(0, (h.wallT || 0) - dt * 2);
    if (h.wallT < 0.6) return;
    const l = Math.hypot(px, py) || 1, sp = 26 * dt, nx = h.x + px / l * sp, ny = h.y + py / l * sp;
    if (!solidAt(nx, h.y)) h.x = nx;
    if (!solidAt(h.x, ny)) h.y = ny;
  }
