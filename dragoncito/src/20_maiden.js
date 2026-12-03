  // ---------- La Doncella de las Nieves ----------
  const ICE_C = { x: 75.5, y: 7.8 }; // the middle of her ledge
  function maidenDmg(h, base) { const o = h.orig || h, f = Math.max(0, o.hp / o.maxHp); return base * (h.phase >= 3 ? 1.3 : 1) * (h.phase >= 2 ? 2.2 : 1) * (1 + (1 - f) * .9); } // at first her hits barely matter; from 50% on they do
  function updateMaiden(h, dt) {
    if (h.mclone) { updateMaidenClone(h, dt); return; }
    const d = dragon; for (const k of ['cdGust', 'cdBall', 'cdRay', 'cdAval', 'cdRain', 'cdCharge']) h[k] = Math.max(0, h[k] - dt);
    if (h.lock || h.dying) { h.vx = h.vy = 0; return; }
    const P = h.phase, f = h.hp / h.maxHp, spd = P >= 3 ? .8 : P >= 1 ? .75 : 1;
    if (P === 0 && f < .75) { maidenCine(h, 1); return; } if (P === 1 && f < .5) { maidenCine(h, 2); return; } if (P === 2 && f < .25) { maidenCine(h, 3); return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; let tvx = 0, tvy = 0; h.face = ax > 0 ? 1 : -1;
    switch (h.state) {
      case 'walk':
        if (P >= 2) { if (h.cdCharge <= 0) { h.state = 'chargeWind'; h.st = 0; h.ca = Math.atan2(ay, ax); break; } if (h.cdRain <= 0) { h.state = 'rain'; h.st = 0; break; } }
        if (P >= 1 && h.cdAval <= 0) { h.state = 'aval'; h.st = 0; startAval(h); break; }
        if (h.cdRay <= 0) { h.state = 'rayWind'; h.st = 0; h.ra = Math.atan2(ay, ax); break; }
        if (P < 2 && h.cdGust <= 0) { h.state = 'cast'; h.st = 0; city.gusts = city.gusts || []; city.gusts.push({ x: h.x + h.face * 10, y: h.y - 8, vx: ax / al * 170, vy: ay / al * 170, t: 0 }); h.cdGust = (P >= 1 ? 2.3 : 3.2) * spd; sfx('fly'); break; }
        if (h.cdBall <= 0) { h.state = 'cast'; h.st = 0; arrows.push({ x: h.x + h.face * 10, y: h.y - 10, vx: ax / al * 190, vy: ay / al * 190, life: 0, dmg: maidenDmg(h, 9), snow: true, big: true, ball: true }); h.cdBall = (P >= 1 ? 1.9 : 2.6) * spd; break; }
        if (al < 100) { tvx = -ax / al * h.speed; tvy = -ay / al * h.speed; } else if (al > 170) { tvx = ax / al * h.speed; tvy = ay / al * h.speed; } else { tvx = -ay / al * h.speed * .6; tvy = ax / al * h.speed * .6; } // she keeps her distance, circling
        break;
      case 'cast': if (h.st > .35) { h.state = 'walk'; h.st = 0; } break;
      case 'rayWind': if (h.st < .3) h.ra = Math.atan2(ay, ax); if (h.st > .75) { h.state = 'ray'; h.st = 0; sfx('hit'); const ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; if (segDist(d.x, d.y - 4, h.x, h.y - 8, ex, ey) < 15 && d.inv <= 0) { hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 11) }); d.slowT = 1.5; } } break;
      case 'ray': if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cdRay = (P >= 1 ? 5.5 : 7) * spd; } break;
      case 'aval': if (h.st > .8) { h.state = 'walk'; h.st = 0; h.cdAval = (P >= 2 ? 8 : 9) * spd; } break;
      case 'rain': if (h.st > .6 && !h.rained) { h.rained = true; city.snowfall = city.snowfall || []; for (let k = 0; k < 12; k++) city.snowfall.push({ x: d.x + (Math.random() - .5) * 150, y: d.y + (Math.random() - .5) * 100, t: -k * .11, dmg: maidenDmg(h, 10) }); }
        if (h.st > 1.4) { h.state = 'walk'; h.st = 0; h.rained = false; h.cdRain = 6 * spd; } break;
      case 'chargeWind': if (h.st > .55) { h.state = 'charge'; h.st = 0; h.held = false; sfx('fly'); } break;
      case 'charge': { const vx = Math.cos(h.ca) * 380, vy = Math.sin(h.ca) * 380, nx = h.x + vx * dt, ny = h.y + vy * dt;
        if (!h.grab && Math.hypot(d.x - h.x, d.y - h.y) < 24 && d.inv <= 0) h.grab = true;
        if (solidAt(nx + Math.cos(h.ca) * 10, ny + Math.sin(h.ca) * 10) || h.st > 1.2) { if (h.grab) { hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 13) }); shake = .6; } h.grab = false; h.state = 'fade'; h.st = 0; break; }
        h.x = nx; h.y = ny; if (h.grab) { d.x = h.x + Math.cos(h.ca) * 16; d.y = h.y + Math.sin(h.ca) * 16; d.vx = d.vy = 0; } break; }
      case 'fade': if (h.st > .9) { h.x = ICE_C.x * TILE; h.y = ICE_C.y * TILE; h.state = 'appear'; h.st = 0; } break; // fades away... and comes back in the middle
      case 'appear': if (h.st > .6) { h.state = 'walk'; h.st = 0; h.cdCharge = 7 * spd; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    if (h.x > 80.5 * TILE) tvx -= (h.x - 80.5 * TILE) * 3; // she won't go near the edge
    if (h.state === 'walk') { h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, 10); } else { h.vx *= .8; h.vy *= .8; }
  }
  function updateMaidenClone(h, dt) { // a copy: it can only throw snowballs and freezing rays
    const d = dragon; h.cdBall = Math.max(0, h.cdBall - dt); h.cdRay = Math.max(0, h.cdRay - dt); h.glitch = Math.random() < .08 ? .7 : Math.max(0, (h.glitch || 0) - dt * 3);
    if (h.lock) { h.vx = h.vy = 0; return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; h.face = ax > 0 ? 1 : -1; let tvx = 0, tvy = 0;
    if (h.state === 'rayWind') { if (h.st < .3) h.ra = Math.atan2(ay, ax); if (h.st > .8) { h.state = 'ray'; h.st = 0; const ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; if (segDist(d.x, d.y - 4, h.x, h.y - 8, ex, ey) < 15 && d.inv <= 0) { hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 9) }); d.slowT = 1.5; } } }
    else if (h.state === 'ray') { if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cdRay = 5 + Math.random() * 2; } }
    else if (h.state === 'cast') { if (h.st > .35) { h.state = 'walk'; h.st = 0; } }
    else { if (h.cdRay <= 0) { h.state = 'rayWind'; h.st = 0; h.ra = Math.atan2(ay, ax); } else if (h.cdBall <= 0) { h.state = 'cast'; h.st = 0; arrows.push({ x: h.x + h.face * 10, y: h.y - 10, vx: ax / al * 185, vy: ay / al * 185, life: 0, dmg: maidenDmg(h, 8), snow: true, big: true, ball: true }); h.cdBall = 2.4 + Math.random(); }
      if (al < 90) { tvx = -ax / al * 40; tvy = -ay / al * 40; } else { tvx = -ay / al * 30 * h.spin; tvy = ax / al * 30 * h.spin; } if (h.x > 80.5 * TILE) tvx -= (h.x - 80.5 * TILE) * 3; }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 4); h.vy += (tvy - h.vy) * Math.min(1, dt * 4); moveBody(h, dt, 10);
  }
  function spawnMaidenClones(h) { // she glitches... and there are three of her
    city.clones = []; for (const [ox, oy, sp] of [[-3.6, -2.6, 1], [-3.6, 2.6, -1]]) { const x = h.x + ox * TILE, y = h.y + oy * TILE; spawnHero('maiden', solidAt(x, y) ? h.x : x, solidAt(x, y) ? h.y : y); const c = heroes[heroes.length - 1];
      Object.assign(c, { boss: false, mclone: true, orig: h, phase: 3, form: 3, hp: 1e9, maxHp: 1e9, cdBall: 1 + Math.random(), cdRay: 2 + Math.random() * 2, glitch: 1, spin: sp, face: h.face }); city.clones.push(c); burst(c.x, c.y - 10, 20, [255, 60, 90]); iceBlast(c.x, c.y, '255,40,70', 6); }
    shake = .8; city.flashR = 1; city.shufT = 4;
  }
  function startShuffle(all) { // the three of them gather, spin around each other... and nobody knows who is who
    const n = all.length, cx = Math.max(69 * TILE, Math.min(82 * TILE, all.reduce((q, e) => q + e.x, 0) / n)), cy = Math.max(5.6 * TILE, Math.min(10.4 * TILE, all.reduce((q, e) => q + e.y, 0) / n));
    const spots = all.map(e => [e.x, e.y]); let perm = spots;
    for (let k = 0; k < 30; k++) { perm = spots.slice().sort(() => Math.random() - .5); if (perm[0] !== spots[0]) break; } // she never ends up where she was
    const a0 = Math.random() * Math.PI * 2, dir = Math.random() < .5 ? 1 : -1;
    city.shuf = { t: 0, cx, cy, R: 48, dir, list: all.map((e, i) => ({ e, sx: e.x, sy: e.y, tx: perm[i][0], ty: perm[i][1], a: a0 + i * Math.PI * 2 / n })) };
    for (const e of all) { e.lock = true; e.state = 'walk'; e.st = 0; e.vx = e.vy = 0; e.trail = []; e.glitch = .8; }
    (city.whispers = city.whispers || []).push({ txt: '¿...cuál soy yo?', x: .5, y: .08, t: 0 }); shake = Math.max(shake, .5); city.flashR = .6; sfx('fly');
  }
  function updateShuffle(dt) {
    const S = city.shuf; S.t += dt; const T = S.t, sp = Math.max(0, Math.min(1, (T - .45) / 1.3)), rot = S.dir * (sp * sp * (3 - 2 * sp)) * Math.PI * 2 * 2.4;
    const ring = L => [S.cx + Math.cos(L.a + rot) * S.R, S.cy + Math.sin(L.a + rot) * S.R * .62];
    for (const L of S.list) { const e = L.e; if (e.state === 'dead') continue; const [rx, ry] = ring(L); let x, y;
      if (T < .45) { const k = ease(T / .45); x = L.sx + (rx - L.sx) * k; y = L.sy + (ry - L.sy) * k; }
      else if (T < 1.75) { x = rx; y = ry; }
      else { const k = ease(Math.min(1, (T - 1.75) / .45)); x = rx + (L.tx - rx) * k; y = ry + (L.ty - ry) * k; }
      e.x = x; e.y = y; e.vx = e.vy = 0; e.face = Math.cos(L.a + rot) > 0 ? -1 : 1; (e.trail = e.trail || []).push([x, y]); if (e.trail.length > 16) e.trail.shift();
      e.glitch = T > 1.05 && T < 1.9 ? 1 : .5; if (Math.random() < dt * 30) (city.ifx = city.ifx || []).push({ kind: 'shardP', x: x + (Math.random() - .5) * 10, y: y - 14 + (Math.random() - .5) * 14, vx: (Math.random() - .5) * 40, vy: -10 - Math.random() * 30, t: 0, max: .7 }); }
    shake = Math.max(shake, .25 + sp * .3); if (T > 1.1 && T < 1.75) city.screenGlitch = Math.random() < .5 ? 1 : 0;
    if (T > 1.72 && !S.white) { S.white = true; city.whiteK = 1; city.screenGlitch = 0; sfx('hit'); }
    if (T >= 2.2) { for (const L of S.list) { const e = L.e; if (e.state === 'dead') continue; e.x = L.tx; e.y = L.ty; e.lock = false; e.glitch = 0; e.trail = []; e.state = 'walk'; e.st = 0; iceBlast(e.x, e.y, '200,160,255', 5); }
      city.shuf = null; city.shufT = 7 + Math.random() * 2.5; shake = Math.max(shake, .6); city.screenGlitch = 0; }
  }
  function iceBlast(x, y, col, arms) { // shockwaves, and the ice under her cracks
    for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x, y: y + 10, t: -k * .12, max: 1.1, r: 70 + k * 30, col });
    const C = { x, y: y + 10, t: 0, col, arms: [] }; for (let i = 0; i < arms; i++) { const a = i / arms * Math.PI * 2 + Math.random() * .6, pts = [[0, 0]]; let px = 0, py = 0; const len = 26 + Math.random() * 34; for (let j = 1; j <= 5; j++) { const aa = a + (Math.random() - .5) * .9; px += Math.cos(aa) * len / 5; py += Math.sin(aa) * len / 5 * .5; pts.push([px, py]); } C.arms.push(pts); }
    (city.cracks = city.cracks || []).push(C); if (city.cracks.length > 14) city.cracks.shift();
  }
  function segDist(px, py, ax, ay, bx, by) { const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / l2)); return Math.hypot(px - ax - vx * t, py - ay - vy * t); }
  function startAval(h) { // an avalanche rolls down from the mountain: two gaps are safe
    const g1 = 67 + Math.random() * 7, g2 = 76 + Math.random() * 7; city.aval = { t: 0, gaps: [[g1, g1 + 2.6], [g2, g2 + 2.6]], dmg: maidenDmg(h, 12), hit: false };
  }
  function maidenCine(h, ph) {
    h.phase = ph; h.lock = true; h.state = 'walk'; h.st = 0; city.gusts = []; city.aval = null;
    cine = { t: 0, x: h.x, y: h.y - 20, len: ph === 1 ? 3.6 : ph === 2 ? 5.4 : 5.6, maidenPh: ph }; if (ph === 1) city.darkGoal = .15; iceBlast(h.x, h.y, ph === 1 ? '200,235,255' : ph === 2 ? '190,120,255' : '255,40,70', 6 + ph * 2);
  }
  function iceSays(txt, big, hold, corrupt) { city.iceSay = { txt, t: 0, big, corrupt, life: typedTime(txt, big) + (hold || 1.2) }; }
  function updateIce(dt) {
    const d = dragon; d.slowT = Math.max(0, (d.slowT || 0) - dt);
    { const lx = 69.2 * TILE, ly = 9.4 * TILE - 24; for (const p of fire) if (p.hot && Math.abs(p.x - lx) < 14 && Math.abs(p.y - ly) < 16) { city.lantern = 1; break; } city.lantern = Math.max(0, (city.lantern || 0) - dt / 14); }
    city.darkK = (city.darkK || 0) + ((city.darkGoal || 0) - (city.darkK || 0)) * Math.min(1, dt * .8); city.scare = Math.max(0, (city.scare || 0) - dt); city.flashR = Math.max(0, (city.flashR || 0) - dt * 2);
    if (city.maiden && city.maiden.phase >= 2 && !city.won && !cine && Math.random() < dt * .35) (city.whispers = city.whispers || []).push({ txt: ['¿dónde está...?', 'devuélvemelo...', 'no mires abajo...', '...por qué...', 'estaba ahí...'][Math.floor(Math.random() * 5)], x: Math.random(), y: Math.random(), t: 0 });
    city.cliffW = Math.max(0, (city.cliffW || 0) - dt);
    if (city.maiden && !city.maiden.dying && city.maiden.state !== 'dead' && !city.won && city.castle && !cine && d.x > 81.5 * TILE && city.cliffW <= 0) { // you near the edge: even now, she begs you
      const L = ['Por favor... aléjate de ahí', 'No te acerques al borde...', 'Ahí no... por favor...', 'Es peligroso... vuelve...'];
      (city.whispers = city.whispers || []).push({ txt: L[Math.floor(Math.random() * L.length)], x: .2 + Math.random() * .6, y: .1 + Math.random() * .5, t: 0, warm: true }); city.cliffW = 1.3; }
    if (city.whispers) city.whispers = city.whispers.filter(w => (w.t += dt) < 3);
    if (!city.castle && d.x > 66.5 * TILE) { city.castle = true; cine = { t: 0, x: 84 * TILE, y: 7.8 * TILE, len: 10.4, maidenIn: true }; spawnHero('maiden', 87 * TILE, 8 * TILE); const h = heroes[heroes.length - 1]; h.face = 1; h.lock = true; h.lookDown = 1; city.maiden = h; }
    const c = cine, h = city.maiden;
    if (c && c.maidenIn && h) { h.t += dt;
      if (c.t > 2.6 && !c.a1) { c.a1 = true; h.face = -1; h.lookDown = 0; }
      if (c.t > 3 && !c.a2) { c.a2 = true; iceSays('Esta colina es peligrosa... alguien podría caer ahí...', false, 1.4); }
      if (c.t > 8 && !c.a3) { c.a3 = true; city.seal = 0; } // snow comes down and closes the pass behind you
      if (c.t > 10.2) { h.lock = false; } }
    if (city.seal !== undefined && !city.sealed) { city.seal += dt; shake = Math.max(shake, .3); if (Math.random() < .8) smoke.push({ x: 64.5 * TILE + (Math.random() - .5) * 60, y: (5 + Math.random() * 6) * TILE, vx: (Math.random() - .5) * 60, vy: 20, life: 0, max: 1.2, size: 10 }); if (city.seal > .9) { city.sealed = true; for (let y = 5; y <= 10; y++) for (const x of [63, 64, 65]) grid[y][x] = 1; if (d.x < 66.5 * TILE) d.x = 67 * TILE; shake = .8; } }
    if (c && c.maidenPh && h) { h.t += dt; const ph = c.maidenPh;
      if (ph === 1) { h.glitch = c.t < 2.8 ? .6 : 0; if (c.t > .4 && !c.b1) { c.b1 = true; iceSays('¿Por qué????..', false, 1.2); } h.form = c.t > 1.2 && c.t < 2.8 && Math.random() < .06 ? 2 : 0; city.still = c.t < 3; } // for a split second, something else looks at you
      if (ph === 2) { city.still = true; city.darkGoal = .35; if (c.t > .3 && !c.b1) { c.b1 = true; iceSays('¡¡YA BASTA!!', true, 1.6); shake = 1.4; sfx('brazier'); } shake = Math.max(shake, .5); h.glitch = c.t < 4.2 ? Math.min(1, c.t / 1.5) : 0; if (c.t > 3.6 && h.form < 2) { h.form = 2; burst(h.x, h.y - 10, 40, [200, 210, 230]); shake = 1.4; city.scare = .45; city.flashR = 1; iceBlast(h.x, h.y, '190,120,255', 12); sfx('hit'); if (navigator.vibrate) navigator.vibrate([60, 30, 200]); } } // the transformation: her face, right in front of you
      if (ph === 3) { city.darkGoal = .5; city.screenGlitch = c.t < 3.6 ? 1 : 0; if (c.t > .3 && !c.b1) { c.b1 = true; iceSays('¡¡ALÉJATE YA!!', true, 1.8, true); shake = 1.2; } h.glitch = c.t < 3.6 ? 1 : 0; if (c.t > 2.8 && h.form < 3) { h.form = 3; shake = 1; } if (c.t > 4.2 && !c.b2) { c.b2 = true; spawnMaidenClones(h); } }
      if (c.t > c.len - .25) { h.lock = false; h.glitch = 0; city.screenGlitch = 0; } }
    if (c && c.maidenDeath && h) { h.t += dt;
      if (c.t > .2 && !c.e1) { c.e1 = true; iceSays('¡¡AAAAAAAAH!!', true, 1, true); shake = 1.6; sfx('brazier'); h.glitch = 1; }
      shake = Math.max(shake, c.t < 1.6 ? .9 : 0);
      if (c.t > 1.6 && !c.e2) { c.e2 = true; city.darkGoal = 0; city.still = false; h.hidden = true; burst(h.x, h.y - 10, 30, [220, 230, 245]); }
      if (c.t > 2.4 && !c.e3) { c.e3 = true; h.hidden = false; h.glitch = 0; h.x = 87 * TILE; h.y = 8 * TILE; h.face = 1; h.kneel = 0; h.lookDown = 1; burst(h.x, h.y - 10, 20, [220, 230, 245]); c.x = 85.8 * TILE; c.y = 7.6 * TILE; city.godRay = 0; }
      if (c.t > 2.6) { h.kneel = Math.min(1, (c.t - 2.6) / .5); h.calm = Math.min(1, Math.max(0, (c.t - 3) / 2.6)); } // on her knees... slowly herself again
      if (c.t > 5.8 && !c.e4) { c.e4 = true; iceSays('Lo siento...', false, 2.2); }
      if (c.t > 8.4 && !c.e4b) { c.e4b = true; iceSays('Todo es mi culpa...', false, 2); }
      if (c.t > 9.4 && !c.e5) { c.e5 = true; city.wind = 0; }
      if (city.wind !== undefined) { city.wind += dt; h.fadeK = Math.max(0, 1 - Math.max(0, city.wind - .45) / 1.1); if (h.fadeK <= 0 && !h.gone) { h.gone = true; } }
      if (c.t > 11.2 && !c.e6) { c.e6 = true; h.finalDeath = true; h.dying = false; killHero(h); h.deadT = 9; } }
    if (h && h.phase >= 3 && !h.dying && city.clones && city.clones.length) { // phase 3: the shell game
      if (city.shuf) updateShuffle(dt);
      else if (!cine) { city.shufT = (city.shufT === undefined ? 4 : city.shufT) - dt; const all = [h, ...city.clones.filter(e => e.state !== 'dead')];
        if (city.shufT <= 0 && all.length > 1 && all.every(e => e.state === 'walk' || e.state === 'cast')) startShuffle(all); } }
    city.whiteK = Math.max(0, (city.whiteK || 0) - dt * 2.2);
    { const F = city.ifx = city.ifx || []; // her aura: snowflakes while she is herself, black ink and embers when she isn't
      for (const e of [h, ...(city.clones || [])]) { if (!e || e.hidden || e.gone || e.state === 'dead') continue; const scary = (e.form || 0) >= 2 && (e.calm || 0) < .5;
        if (!scary && Math.random() < dt * 5) F.push({ kind: 'flake', x: e.x + (Math.random() - .5) * 30, y: e.y - 10 + (Math.random() - .5) * 30, vx: (Math.random() - .5) * 10, vy: -6 - Math.random() * 8, t: 0, max: 2 + Math.random(), r: Math.random() * 6 });
        if (scary && Math.random() < dt * 12) F.push({ kind: 'ink', x: e.x + (Math.random() - .5) * 16, y: e.y + 8 - (e.form >= 3 ? 10 : 0), vx: (Math.random() - .5) * 12, vy: -14 - Math.random() * 16, t: 0, max: 1.2 + Math.random() * .6 });
        if (scary && Math.random() < dt * 3) F.push({ kind: 'ember', x: e.x + (Math.random() - .5) * 20, y: e.y - 6, vx: (Math.random() - .5) * 20, vy: -30 - Math.random() * 20, t: 0, max: 1 + Math.random() }); }
      if (h && city.wind !== undefined && !h.gone) for (let k = 0; k < 2; k++) if (Math.random() < dt * 22) F.push({ kind: 'soul', x: h.x + (Math.random() - .5) * 16, y: h.y - 24 + Math.random() * 34, vx: 30 + Math.random() * 60, vy: -18 - Math.random() * 30, t: 0, max: 2 + Math.random() * 1.4, r: Math.random() * 6 }); // the wind takes her, a flake at a time
      for (const p of F) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.kind === 'soul') { p.vx += 10 * dt; p.vy -= 4 * dt; } }
      city.ifx = F.filter(p => p.t < p.max); if (city.ifx.length > 360) city.ifx.splice(0, city.ifx.length - 360); }
    for (const C of city.cracks || []) C.t += dt; if (city.cracks) city.cracks = city.cracks.filter(C => C.t < 7);
    if (city.godRay !== undefined) city.godRay += dt; if (h && h.gone && !city.tiara) city.tiara = { x: h.x + 5, y: h.y + 13, t: 0 }; if (city.tiara) city.tiara.t += dt;
    for (const g of city.gusts || []) { g.t += dt; g.x += g.vx * dt; g.y += g.vy * dt; if (!g.hit && Math.hypot(d.x - g.x, d.y - g.y) < 18 && d.inv <= 0 && city.maiden) { g.hit = true; hurtDragon({ x: g.x, y: g.y, dmg: maidenDmg(city.maiden, 5) }); d.slowT = 2; } }
    if (city.gusts) city.gusts = city.gusts.filter(g => g.t < 2.2 && !g.hit && !solidAt(g.x, g.y));
    const A = city.aval; if (A) { A.t += dt; const y = (2.6 + Math.max(0, A.t - 1.3) * 9) * TILE; A.y = y; const inGap = A.gaps.some(([a, b]) => d.x > a * TILE && d.x < b * TILE);
      if (!A.hit && A.t > 1.3 && Math.abs(d.y - y) < 20 && !inGap && d.inv <= 0 && !d.fly) { A.hit = true; hurtDragon({ x: d.x, y: y - 20, dmg: A.dmg }); nudge(d, 0, 1, 400, .3); burst(d.x, d.y, 16, [240, 245, 255]); } if (y > 13.5 * TILE) city.aval = null; }
    for (const r of city.snowfall || []) { r.t += dt; if (r.t >= .6 && !r.hit) { r.hit = true; burst(r.x, r.y, 10, [240, 245, 255]); if (Math.hypot(d.x - r.x, d.y - r.y) < 20 && d.inv <= 0 && !d.fly) { hurtDragon({ x: r.x, y: r.y, dmg: r.dmg }); d.slowT = 2.5; } } }
    if (city.snowfall) city.snowfall = city.snowfall.filter(r => r.t < 1.1);
    if (city.iceSay) { city.iceSay.t += dt; if (city.iceSay.t > city.iceSay.life) city.iceSay = null; }
    if (h && !city.won && h.state === 'dead' && !cine) { city.won = true; city.backT = 7; gold += 220; say('La Doncella de las Nieves descansa al fin. +220 oro', '#bfe0ff', true); }
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
  }
  function drawMaiden(h, time) { // a pretty girl in pure white... who becomes something else
    if (h.hidden || h.gone || (h.mclone && h.state === 'dead')) return;
    if (!h.mclone && h.phase === 1 && !h.lock && !(h.flickF > 0) && Math.random() < .008) h.flickF = 2 + (Math.random() < .5 ? 1 : 0);
    const flick = h.flickF > 0; if (flick) h.flickF--;
    const t = h.t || 0, fl = h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0, form = flick ? 2 : (h.form || 0), calm = h.calm || 0, lev = form >= 3 && !h.kneel ? 10 + Math.sin(t * 2) * 3 : 0;
    const one = (dx, dy, alphaK) => { ctx.save(); ctx.translate(h.x + dx, h.y + dy - lev); let a = alphaK * (h.fadeK === undefined ? 1 : h.fadeK); if (form >= 3 && calm < .5) a *= .72; if (h.state === 'fade') a *= Math.max(0, 1 - h.st / .9); if (h.state === 'appear') a *= Math.min(1, h.st / .6); ctx.globalAlpha = a; ctx.scale(h.face * 1.75, 1.75); drawMaidenBody(h, fl, form, calm, t); ctx.restore(); };
    const onIce = !!(city && city.map === 'ice'); /* on the snow she is hard to see: a darker halo and shadow, and a red arrow over her head (and over each copy) */
    if (onIce) { const hg = ctx.createRadialGradient(h.x, h.y - 14, 4, h.x, h.y - 14, 34); hg.addColorStop(0, 'rgba(40,62,112,.4)'); hg.addColorStop(1, 'rgba(40,62,112,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(h.x, h.y - 14, 34, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(25,40,80,.5)'; ctx.beginPath(); ctx.ellipse(h.x, h.y + 15, 14 - lev * .2, 4.6, 0, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(h.x, h.y + 15, 10 - lev * .2, 3.4, 0, 0, Math.PI * 2); ctx.fill(); }
    if (form >= 2 && calm < .5) { ctx.save(); ctx.globalCompositeOperation = 'source-over'; const g = ctx.createRadialGradient(h.x, h.y - 10, 4, h.x, h.y - 10, 50); g.addColorStop(0, 'rgba(20,0,10,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 10, 50, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    if (h.state === 'chargeWind') { const k = Math.min(1, h.st / .55); ctx.strokeStyle = `rgba(255,40,40,${.3 + k * .5})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + Math.cos(h.ca) * 300, h.y + Math.sin(h.ca) * 300); ctx.stroke(); }
    if (h.state === 'rayWind' || h.state === 'ray') { const k = h.state === 'ray' ? 1 : Math.min(1, h.st / .75), ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; ctx.save(); if (h.state === 'ray') { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(150,220,255,.9)'; ctx.lineWidth = 10 * (1 - h.st / .3); } else { ctx.strokeStyle = `rgba(120,200,255,${.2 + k * .5})`; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); } ctx.beginPath(); ctx.moveTo(h.x, h.y - 8); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore(); }
    const shards = front => { if (form < 3 || calm >= .5 || h.kneel) return; for (let k = 0; k < 5; k++) { const a = t * 1.6 + k * Math.PI * 2 / 5, z = Math.sin(a); if ((z > 0) !== front) continue; const sx = h.x + Math.cos(a) * 24, sy = h.y - 12 - lev + z * 7 + Math.sin(t * 3 + k) * 3; ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.sin(t * 2 + k) * .4); ctx.globalAlpha = (front ? .95 : .6) * (h.fadeK === undefined ? 1 : h.fadeK); ctx.fillStyle = front ? '#cfe8ff' : '#7f9cc0'; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(2.4, 0); ctx.lineTo(0, 6); ctx.lineTo(-2.4, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,60,80,.7)'; ctx.fillRect(-.5, -4, 1, 6); ctx.restore(); } }; // ice shards, stained red, circling her
    shards(false);
    const gl = h.glitch || 0;
    if (gl > 0 && Math.random() < .5 + gl * .4) { one((Math.random() - .5) * 8 * gl, 0, .45); one((Math.random() - .5) * 8 * gl, 0, .45); }
    if (gl > 0 && Math.random() < gl * .7) { const sy = h.y - 30 + Math.random() * 30, sh = 3 + Math.random() * 6; ctx.save(); ctx.beginPath(); ctx.rect(h.x - 30, sy, 60, sh); ctx.clip(); one((Math.random() - .5) * 20 * gl, 0, 1); ctx.restore(); ctx.fillStyle = Math.random() < .5 ? 'rgba(255,0,60,.4)' : 'rgba(0,220,255,.4)'; ctx.fillRect(h.x - 20 + Math.random() * 20, sy, 10 + Math.random() * 20, sh); }
    else one(0, 0, 1);
    shards(true);
    if (h.state === 'rain') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(180,220,255,.5)'; ctx.beginPath(); ctx.arc(h.x, h.y - 40 - lev, 8 + Math.sin(t * 10) * 2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    if (!h.lock && !h.dying && h.hp < h.maxHp) {}
  }
  function drawMaidenBody(h, fl, form, calm, t) {
    const C = c => fl ? '#fff' : c, scary = form >= 2 ? 1 - calm : 0, kneel = h.kneel || 0, armsUp = h.state === 'rain' || (h.state === 'cast' && form >= 2), wave = Math.sin(t * 3);
    if (kneel) ctx.translate(0, kneel * 3);
    // hair behind: silver-white... or long, black and wet
    ctx.fillStyle = C(scary > .5 ? '#0a0a10' : '#e8f0fa'); ctx.beginPath(); ctx.moveTo(-4.6, -12); ctx.quadraticCurveTo(-7 + wave * .5, -2, -5.4 + wave, 6 + scary * 4); ctx.lineTo(-1, 3); ctx.quadraticCurveTo(-2, -6, -1, -11); ctx.fill();
    // the dress: white and pure... or torn and dirty
    const dress = scary > .5 ? '#9a9890' : '#ffffff'; ctx.fillStyle = C(dress); ctx.beginPath(); ctx.moveTo(-3.4, -5); ctx.lineTo(3.4, -5); ctx.quadraticCurveTo(5 + wave * .4, 3, 6 + wave * .6, 9 - kneel * 2);
    if (scary > .5) { for (let k = 0; k < 6; k++) ctx.lineTo(6 - k * 2.4, 9 + (k % 2 ? 2.5 : -1) - kneel * 2); } else ctx.quadraticCurveTo(0, 10.5 - kneel * 2, -6 - wave * .6, 9 - kneel * 2);
    ctx.quadraticCurveTo(-5 - wave * .4, 3, -3.4, -5); ctx.fill();
    if (scary > .5) { ctx.fillStyle = 'rgba(70,60,50,.45)'; for (const [x, y, r] of [[-2, 4, 1.6], [2.6, 6, 1.2], [0, 1, 1], [-3.6, 7, 1.3]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = 'rgba(60,50,40,.6)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(1, -2); ctx.lineTo(3, 3); ctx.lineTo(1.6, 7); ctx.stroke(); } // stains and tears
    else { ctx.fillStyle = C('#cfe6ff'); ctx.fillRect(-3.4, -1.4, 6.8, 1); ctx.strokeStyle = 'rgba(180,210,240,.8)'; ctx.lineWidth = .4; ctx.beginPath(); ctx.moveTo(-1, -.4); ctx.quadraticCurveTo(-1.6, 4, -2.6, 8.4); ctx.moveTo(1.4, -.4); ctx.quadraticCurveTo(2, 4, 3, 8.4); ctx.stroke(); } // a pale blue sash and soft folds
    // arms and wide sleeves
    const ay = armsUp ? -9 : -2; ctx.fillStyle = C(dress); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 3, -4.4); ctx.quadraticCurveTo(sx * 6, ay - 1, sx * (armsUp ? 4 : 5.6), ay + (armsUp ? -3 : 3)); ctx.lineTo(sx * (armsUp ? 2.6 : 3.4), ay + (armsUp ? -2 : 3)); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = C(scary > .5 ? '#c8ccd8' : '#fbe6dc'); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * (armsUp ? 3.6 : 4.6), ay + (armsUp ? -3.6 : 3.6), .9, 0, Math.PI * 2); ctx.fill(); }
    // the head (bowed when she looks down into the abyss)
    const bow = (h.lookDown || 0) * (kneel ? 1.2 : 1); if (bow) { ctx.translate(0, -5); ctx.rotate(bow * .38); ctx.translate(1.2 * bow, 5 + bow * .8); }
    ctx.fillStyle = C(scary > .5 ? '#d0d4e0' : '#fdeee6'); ctx.beginPath(); ctx.arc(.4, -9.4, 4.3, 0, Math.PI * 2); ctx.fill();
    if (scary > .5) { // long black hair falling over the face, two red eyes behind it
      ctx.fillStyle = C('#0a0a10'); ctx.beginPath(); ctx.arc(.2, -10.6, 4.7, Math.PI * .95, Math.PI * 2.05); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3.8, -11); ctx.lineTo(4.6, -11); ctx.lineTo(4.4, -3 + wave * .5); ctx.lineTo(2.6, -4); ctx.lineTo(1.2, -2.6 + wave * .4); ctx.lineTo(-.4, -4.2); ctx.lineTo(-2, -2.8); ctx.lineTo(-3.8, -4); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,30,30,.9)'; ctx.beginPath(); ctx.arc(.6, -8.6, .9, 0, Math.PI * 2); ctx.arc(3, -8.6, .9, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,60,60,.35)'; ctx.beginPath(); ctx.arc(1.8, -8.6, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = 'rgba(40,30,50,.6)'; ctx.lineWidth = .4; ctx.beginPath(); ctx.moveTo(.6, -7.8); ctx.lineTo(.4, -5.6); ctx.moveTo(3, -7.8); ctx.lineTo(3.2, -5.4); ctx.stroke(); } // dark tears
    else { ctx.fillStyle = C('#e8f0fa'); ctx.beginPath(); ctx.arc(.2, -10.4, 4.6, Math.PI * .95, Math.PI * 2.08); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3.6, -11); ctx.quadraticCurveTo(-.6, -12.6, 1.6, -9.6); ctx.lineTo(4.6, -11.6); ctx.lineTo(4.4, -12.8); ctx.fill(); // silver bangs
      ctx.fillStyle = '#4a7ac0'; ctx.beginPath(); ctx.arc(2.6, -8.8 + (h.lookDown ? .8 : 0), .6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,150,170,.4)'; ctx.fillRect(2.6, -7.2, 1.4, .6); // a little blue dot of an eye, a soft blush (no mouth)
      ctx.fillStyle = '#bfe8ff'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-1.4 + k * 1.6, -14.4); ctx.lineTo(-.8 + k * 1.6, -16.2 - (k === 1 ? 1 : 0)); ctx.lineTo(-.2 + k * 1.6, -14.4); ctx.fill(); } } // a tiny ice tiara
  }
  function drawIceGround(time) {
    for (const C of city.cracks || []) { const g = Math.min(1, C.t / .3), a = Math.min(1, (7 - C.t) / 2); ctx.save(); ctx.translate(C.x, C.y); ctx.lineCap = 'round';
      for (const pass of [0, 1]) { ctx.strokeStyle = pass ? `rgba(${C.col},${.75 * a * (C.t < 1.5 ? 1 : .5)})` : `rgba(30,40,70,${.5 * a})`; ctx.lineWidth = pass ? 1 : 2.6; ctx.beginPath();
        for (const pts of C.arms) { const n = Math.max(1, Math.floor(pts.length * g)); ctx.moveTo(0, 0); for (let j = 1; j < n; j++) ctx.lineTo(pts[j][0], pts[j][1]); } ctx.stroke(); }
      ctx.restore(); }
    const S = city.shuf; if (S) { const k = Math.min(1, S.t / .4) * Math.min(1, (2.2 - S.t) / .3); ctx.save(); ctx.translate(S.cx, S.cy + 12); ctx.scale(1, .5); ctx.rotate(time * 2 * S.dir); // a circle of frost under the dance
      ctx.strokeStyle = `rgba(200,160,255,${.7 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, S.R + 18, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, S.R - 6, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (S.R - 6), Math.sin(a) * (S.R - 6)); ctx.lineTo(Math.cos(a + .26) * (S.R + 18), Math.sin(a + .26) * (S.R + 18)); ctx.stroke(); }
      ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 4, 0, 0, S.R + 30); g.addColorStop(0, `rgba(160,110,255,${.25 * k})`); g.addColorStop(1, 'rgba(160,110,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, S.R + 30, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    const TI = city.tiara; if (TI) { const k = Math.min(1, TI.t / 1.2); ctx.save(); ctx.globalAlpha = k; ctx.translate(TI.x, TI.y); ctx.fillStyle = 'rgba(40,60,100,.25)'; ctx.beginPath(); ctx.ellipse(0, 2, 7, 2, 0, 0, Math.PI * 2); ctx.fill(); // her little ice tiara, left on the snow
      ctx.fillStyle = '#bfe8ff'; ctx.fillRect(-5, -1, 10, 1.6); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-4 + i * 3.2, -1); ctx.lineTo(-2.6 + i * 3.2, -4.6 - (i === 1 ? 1.6 : 0)); ctx.lineTo(-1.2 + i * 3.2, -1); ctx.fill(); }
      const tw = Math.max(0, Math.sin(time * 2.2)); if (tw > .6) { ctx.globalCompositeOperation = 'lighter'; const q = (tw - .6) * 2.5; ctx.fillStyle = `rgba(255,255,255,${q})`; ctx.fillRect(-.6, -11, 1.2, 12); ctx.fillRect(-6, -5.6, 12, 1.2); } ctx.restore(); }
  }
  function drawIceWorld(time) { // snow falling, the avalanche, gusts, snowballs from the sky, her words, the wind that takes her
    const V = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    { const ax = 88.6 * TILE; if (V.x + V.w > 84 * TILE) { ctx.save(); ctx.beginPath(); ctx.rect(85 * TILE, 0, (COLS - 85) * TILE, ROWS * TILE); ctx.moveTo(85 * TILE, 4 * TILE); ctx.quadraticCurveTo(88 * TILE, 6.2 * TILE, 88.4 * TILE, 8 * TILE); ctx.quadraticCurveTo(88 * TILE, 9.8 * TILE, 85 * TILE, 12.6 * TILE); ctx.closePath(); ctx.clip('evenodd'); // only over the void
        for (let k = 0; k < 7; k++) { const px = ax + ((hash(k, 3) * 14 * TILE + time * (6 + k * 2)) % (14 * TILE)), py = hash(k, 4) * ROWS * TILE; ctx.fillStyle = 'rgba(120,140,180,.22)'; ctx.beginPath(); ctx.moveTo(px - 30, py + 18); ctx.lineTo(px, py - 8 - k * 2); ctx.lineTo(px + 34, py + 18); ctx.fill(); } // far-off peaks, deep below
        for (let k = 0; k < 10; k++) { const px = 85 * TILE + ((hash(k, 7) * 17 * TILE + time * (10 + k * 3)) % (17 * TILE)), py = hash(k, 8) * ROWS * TILE + Math.sin(time * .4 + k) * 10; ctx.fillStyle = `rgba(190,205,235,${.07 + (k % 3) * .03})`; ctx.beginPath(); ctx.ellipse(px, py, 70 + k * 6, 16, 0, 0, Math.PI * 2); ctx.fill(); } // fog drifting in the depths
        for (let k = 0; k < 40; k++) { const life = (time * .35 + hash(k, 9)) % 1, px = 85.5 * TILE + hash(k, 10) * 15 * TILE + life * 30, py = hash(k, 11) * ROWS * TILE + life * 40; ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - life)})`; ctx.beginPath(); ctx.arc(px, py, 1.6 * (1 - life) + .3, 0, Math.PI * 2); ctx.fill(); } // snow falling down into nothing, getting smaller and smaller
        const dg = ctx.createLinearGradient(85 * TILE, 0, COLS * TILE, 0); dg.addColorStop(0, 'rgba(0,0,10,0)'); dg.addColorStop(1, `rgba(0,0,10,${.5 + Math.sin(time * .5) * .05})`); ctx.fillStyle = dg; ctx.fillRect(85 * TILE, 0, (COLS - 85) * TILE, ROWS * TILE); ctx.restore(); } }
    { const S = city.shuf; if (S) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (const L of S.list) { const tr = L.e.trail || []; for (let i = 1; i < tr.length; i++) { const q = i / tr.length; ctx.strokeStyle = `rgba(190,150,255,${.55 * q})`; ctx.lineWidth = 2 + q * 9; ctx.beginPath(); ctx.moveTo(tr[i - 1][0], tr[i - 1][1] - 12); ctx.lineTo(tr[i][0], tr[i][1] - 12); ctx.stroke(); } } ctx.restore(); } } // ribbons where they spin
    if (city.godRay !== undefined && city.maiden) { const M = city.maiden, k = Math.min(1, city.godRay / 1.6) * (M.gone ? Math.max(0, 1 - (city.tiara ? city.tiara.t : 0) / 2.5) : 1); if (k > 0) { // a soft light from the sky finds her
      ctx.save(); const top = V.y - 10, g = ctx.createLinearGradient(0, top, 0, M.y + 16); g.addColorStop(0, `rgba(255,225,160,${.03 * k})`); g.addColorStop(1, `rgba(255,215,140,${.16 * k})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(M.x - 16, top); ctx.lineTo(M.x + 16, top); ctx.lineTo(M.x + 34, M.y + 16); ctx.lineTo(M.x - 34, M.y + 16); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 14; i++) { const life = (time * .25 + hash(i, 31)) % 1, px = M.x + (hash(i, 32) - .5) * 40 * (.5 + life * .5), py = top + (M.y + 10 - top) * life; ctx.fillStyle = `rgba(255,250,220,${.6 * k * Math.sin(life * Math.PI)})`; ctx.fillRect(px - .8, py - .8, 1.6, 1.6); }
      ctx.globalCompositeOperation = 'lighter'; const rg = ctx.createRadialGradient(M.x, M.y + 12, 2, M.x, M.y + 12, 40); rg.addColorStop(0, `rgba(255,200,120,${.12 * k})`); rg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(M.x, M.y + 12, 40, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
    for (const p of city.ifx || []) { const q = p.t / p.max, a = Math.sin(Math.min(1, q) * Math.PI); // her aura
      if (p.kind === 'flake' || p.kind === 'soul') { const soul = p.kind === 'soul'; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.t * 1.5 + p.r); const sz = soul ? 2.4 * (1 - q * .5) : 1.8; if (soul) { ctx.fillStyle = `rgba(255,200,110,${.22 * a})`; ctx.beginPath(); ctx.arc(0, 0, sz * 1.3, 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = soul ? `rgba(230,170,70,${.95 * a})` : `rgba(110,165,230,${.75 * a})`; ctx.lineWidth = .7; ctx.beginPath(); for (let j = 0; j < 3; j++) { const aa = j * Math.PI / 3; ctx.moveTo(Math.cos(aa) * -sz, Math.sin(aa) * -sz); ctx.lineTo(Math.cos(aa) * sz, Math.sin(aa) * sz); } ctx.stroke(); ctx.restore(); }
      else if (p.kind === 'ink') { ctx.fillStyle = `rgba(12,8,20,${.26 * a})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5 + q * 4.5, 0, Math.PI * 2); ctx.fill(); }
      else if (p.kind === 'ember') { ctx.fillStyle = `rgba(255,50,70,${.9 * a})`; ctx.fillRect(p.x - .8, p.y - .8, 1.6, 1.6); }
      else if (p.kind === 'shardP') { ctx.fillStyle = `rgba(220,200,255,${.9 * (1 - q)})`; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.t * 8); ctx.fillRect(-1.6, -.5, 3.2, 1); ctx.restore(); } }
    for (const g of city.gusts || []) { ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(Math.atan2(g.vy, g.vx)); ctx.strokeStyle = 'rgba(220,240,255,.85)'; ctx.lineWidth = 2.5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-k * 6, 0, 14 - k * 3, -1, 1); ctx.stroke(); } ctx.restore(); }
    const A = city.aval; if (A) { const x0 = 66 * TILE, x1 = 85 * TILE; if (A.t < 1.3) { ctx.fillStyle = `rgba(255,60,40,${.12 + A.t / 1.3 * .18})`; let x = x0; for (const [a, b] of A.gaps) { ctx.fillRect(x, 3 * TILE, a * TILE - x, 10 * TILE); x = b * TILE; } ctx.fillRect(x, 3 * TILE, x1 - x, 10 * TILE); for (const [a, b] of A.gaps) { ctx.fillStyle = 'rgba(120,200,255,.18)'; ctx.fillRect(a * TILE, 3 * TILE, (b - a) * TILE, 10 * TILE); } }
      else { const y = A.y; let x = x0; ctx.save(); /* the same wall of snow as the Maiden's arena attack: rolling clumps of powder and whirling flakes */
        const seg = (xa, xb) => { const n = Math.max(1, Math.round((xb - xa) / 11)); for (let i = 0; i < n; i++) { const px = xa + (i + .5) * (xb - xa) / n, j1 = Math.sin(time * 7 + i * 1.7) * 5, j2 = Math.cos(time * 5 + i * 2.3) * 6, k = .8 + .3 * hash(i, 3);
            for (const [dy, dx, r, col] of [[-11 + j1, 2, 12, 'rgba(168,196,232,.85)'], [9 + j2, -2, 11, 'rgba(190,214,242,.9)'], [-3 + j1 * .5, 0, 15, 'rgba(248,252,255,.97)'], [5 + j2 * .4, -4, 10, 'rgba(255,255,255,.95)']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px + dx, y + dy, r * k, 0, Math.PI * 2); ctx.fill(); } }
          ctx.fillStyle = 'rgba(255,255,255,.9)'; const nf = Math.max(2, Math.round((xb - xa) / 14)); for (let i = 0; i < nf; i++) { const fx = xa + hash(i + Math.round(xa), 11) * (xb - xa), fy = y + Math.sin(time * 3 + i * 2.1) * (22 + hash(i, 12) * 26) - ((time * 90 + i * 17) % 50); ctx.fillRect(fx, fy, 2.6, 2.6); ctx.fillRect(fx - 3, fy + 1, 3, 1); } };
        for (const [a, b] of A.gaps) { seg(x, a * TILE); x = b * TILE; } seg(x, x1); ctx.restore(); } }
    for (const r of city.snowfall || []) { if (r.t < 0) continue; const k = Math.min(1, r.t / .6); if (!r.hit) { ctx.fillStyle = `rgba(60,80,120,${.15 + k * .3})`; ctx.beginPath(); ctx.ellipse(r.x, r.y + 3, 5 + k * 9, 2 + k * 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(r.x, r.y - (1 - k) * 260, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(160,190,230,.6)'; ctx.beginPath(); ctx.arc(r.x + 2, r.y - (1 - k) * 260 + 2, 3.5, 0, Math.PI * 2); ctx.fill(); } }
    if (city.sealed || city.seal !== undefined) { const k = city.sealed ? 1 : Math.min(1, city.seal / .9), x0 = 61.6 * TILE, x1 = 66.4 * TILE, top = 4.6 * TILE, bot = 11.6 * TILE, drop = (1 - k) * 260; // a huge mound of snow and ice fills the pass
      ctx.fillStyle = 'rgba(40,60,90,.25)'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2 + 6, bot + 4, (x1 - x0) * .6, 14, 0, 0, Math.PI * 2); ctx.fill();
      const g = ctx.createLinearGradient(0, top - drop, 0, bot); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c8d6e8'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, bot); for (let i = 0; i <= 10; i++) { const x = x0 + (x1 - x0) * i / 10, bump = Math.sin(i * 1.7) * 10 + hash(i, 4) * 12; ctx.lineTo(x, top - drop - bump * k + (i === 0 || i === 10 ? 20 : 0)); } ctx.lineTo(x1, bot); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 7; i++) { const bx = x0 + 10 + hash(i, 7) * (x1 - x0 - 20), by = top + 20 + hash(i, 8) * (bot - top - 40) - drop, br = 8 + hash(i, 9) * 10; ctx.fillStyle = i % 3 ? '#7a8496' : 'rgba(150,205,250,.95)'; ctx.beginPath(); ctx.ellipse(bx, by, br, br * .75, hash(i, 10), 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(bx - 2, by - br * .4, br * .7, br * .3, 0, Math.PI, 0); ctx.fill(); } // rocks and ice stuck in the snow
      ctx.strokeStyle = 'rgba(150,175,210,.6)'; ctx.lineWidth = 1.5; for (let i = 0; i < 5; i++) { const yy = top + 30 + i * 24 - drop; ctx.beginPath(); ctx.moveTo(x0 + 8, yy); ctx.quadraticCurveTo((x0 + x1) / 2, yy - 8, x1 - 8, yy + 3); ctx.stroke(); } }
    const d = dragon; if (d.slowT > 0) { ctx.fillStyle = 'rgba(180,225,255,.8)'; for (let k = 0; k < 5; k++) { const a = time * 2 + k * 1.3; ctx.fillRect(d.x + Math.cos(a) * 14 - 1, d.y - 8 + Math.sin(a) * 6 - 1, 2.4, 2.4); } } // frost on you: you're slowed
    if (city.lantern > 0) { const k = city.lantern, lx = 69.2 * TILE, ly = 9.4 * TILE - 24, fl = Math.sin(time * 14) * .15 + Math.sin(time * 23) * .1; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 34 * k); g.addColorStop(0, `rgba(255,190,90,${.45 * k})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, 34 * k, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = `rgba(255,${200 - k * 40 | 0},90,${.6 + .4 * k})`; ctx.beginPath(); ctx.ellipse(lx, ly + 1, 2.2 * k + .6, (4.5 + fl * 3) * k + 1, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = `rgba(255,250,210,${k})`; ctx.beginPath(); ctx.ellipse(lx, ly + 2, 1 * k + .3, 2 * k + .4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } // a small flame in the old lantern
    const ST = city.still ? (city.stillT = city.stillT || time) : (city.stillT = null, time); // when she changes, the snow freezes in the air
    for (let k = 0; k < 90; k++) { const sx = V.x + ((hash(k, 1) * V.w + ST * (14 + k % 7 * 3) + Math.sin(time + k) * 10) % V.w + V.w) % V.w, sy = V.y + ((hash(k, 2) * V.h + ST * (30 + k % 5 * 8)) % V.h); ctx.fillStyle = `rgba(255,255,255,${.5 + (k % 3) * .15})`; ctx.beginPath(); ctx.arc(sx, sy, 1 + (k % 3) * .6, 0, Math.PI * 2); ctx.fill(); } // falling snow
    if (city.wind !== undefined && city.wind < 1.8) { const k = city.wind / 1.8, wx = V.x - V.w * .3 + k * V.w * 1.6; ctx.save(); for (let i = 0; i < 40; i++) { const yy = V.y + hash(i, 7) * V.h, xx = wx + (hash(i, 8) - .5) * V.w * .5; ctx.strokeStyle = `rgba(255,255,255,${.5 + hash(i, 9) * .4})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xx - 60, yy); ctx.quadraticCurveTo(xx - 20, yy - 6, xx + 20, yy); ctx.stroke(); } ctx.restore(); } // a gust of wind sweeps across
    const IS = city.iceSay, M = city.maiden; if (IS && M && !IS.big && !M.hidden && !M.gone) { // her words: wrapped onto up to two lines, kept on screen
      ctx.save(); ctx.globalAlpha = M.fadeK === undefined ? 1 : Math.max(.15, M.fadeK); ctx.font = 'italic bold 13px Georgia, serif'; const maxW = Math.min(200, (view ? view.w : 400) - 40), words = IS.txt.split(' '), lines = []; let ln = '';
      for (const w of words) { if (ln && ctx.measureText(ln + ' ' + w).width > maxW) { lines.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w; } lines.push(ln);
      const tw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 22, th = lines.length * 17 + 9, bx = Math.max((view ? view.x : 0) + 6, Math.min(M.x - tw / 2, (view ? view.x + view.w : 1e9) - tw - 6)), by = Math.max((view ? view.y : 0) + 40, M.y - 62 - th);
      ctx.fillStyle = 'rgba(240,248,255,.95)'; ctx.beginPath(); ctx.roundRect(bx, by, tw, th, 8); ctx.fill(); ctx.strokeStyle = '#9ac8f0'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#3a5a8a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; let left = typedLen(IS); lines.forEach((L, i) => { ctx.fillText(L.slice(0, Math.max(0, left)), bx + 11, by + 13 + i * 17); left -= L.length + 1; }); ctx.restore(); }
  }
