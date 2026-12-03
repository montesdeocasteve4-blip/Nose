  // ---------- Boss: El Caballero del Rey ----------
  function royalHitAround(h, x, y, range, dmg, knock) { // hits every enemy near a point
    for (const o of flechaEnemies()) if (Math.hypot(o.x - x, o.y - y) < range) {
      const src = { x: h.x, y: h.y, dmg: dmg * buffMul(h) };
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
      if (knock) { const ax = o.x - h.x, ay = o.y - h.y, al = Math.hypot(ax, ay) || 1; o.vx += ax / al * knock; o.vy += ay / al * knock; }
    }
  }
  function updateRoyal(h, dt, tg, dx, dy, dist) {
    for (const k of ['cdBash', 'cdTornado', 'cdKing', 'kingT']) h[k] = Math.max(0, h[k] - dt);
    const king = h.kingT > 0, sp = king ? 0.35 : 1; // King's Sword: much faster attacks and running
    const slow = h.burn > 0 ? 0.6 : 1;
    let tvx = 0, tvy = 0;
    if (king && Math.random() < .5) sparks.push({ x: h.x + h.face * (12 + Math.random() * 16), y: h.y - 14 - Math.random() * 10, vx: 0, vy: -30, life: 0, max: .4, col: [255, 220, 110] });
    switch (h.state) {
      case 'walk':
        if (!tg) break;
        if (h.cdKing <= 0 && !king) { h.state = 'kingWind'; h.st = 0; break; }
        if (h.cdTornado <= 0 && dist < 220) { h.state = 'tornado'; h.st = 0; h.tick = 0; break; }
        if (h.cdBash <= 0 && dist > 40 && dist < 200) { h.state = 'bashWind'; h.st = 0; h.bx = dx / dist; h.by = dy / dist; break; }
        if (dist > 30) { const v = h.speed * (king ? 1.9 : 1) * slow; tvx = dx / dist * v; tvy = dy / dist * v; }
        else { h.state = 'windup'; h.st = 0; }
        break;
      case 'windup': if (h.st > 0.4 * sp) { h.state = 'swing'; h.st = 0; bossHit(h, 34, h.dmg * (king ? 0.8 : 1), 40); } break;
      case 'swing': if (h.st > 0.18 * sp) { h.state = 'recover'; h.st = 0; } break;
      case 'recover': if (h.st > 0.45 * sp) { h.state = 'walk'; h.st = 0; } break;
      case 'bashWind': // raises the shield...
        h.face = h.bx > 0 ? 1 : -1; h.vx *= .8; h.vy *= .8;
        if (h.st > 0.35) { h.state = 'bash'; h.st = 0; h.bashHit = new Set(); h.immortal = 1; h.immHp = h.hp; burst(h.x + h.face * 12, h.y - 8, 12, [180, 210, 255]); }
        break;
      case 'bash': { // ...and charges behind it: untouchable for a second, shoving everyone aside
        h.vx = h.bx * 430; h.vy = h.by * 430; moveBody(h, dt, h.r);
        if (Math.random() < .8) sparks.push({ x: h.x - h.bx * 10, y: h.y + 6, vx: -h.bx * 60, vy: -20, life: 0, max: .3, col: [200, 210, 230] });
        for (const o of flechaEnemies()) if (!h.bashHit.has(o) && Math.hypot(o.x - h.x, o.y - h.y) < 28) {
          h.bashHit.add(o);
          const src = { x: h.x, y: h.y, dmg: 14 * buffMul(h) };
          if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
          o.vx += h.bx * 340; o.vy += h.by * 340;
          vfx.push({ kind: 'flash', x: o.x, y: o.y - 6, t: 0, max: .25, r: 34, col: '180,210,255' }); shake = Math.max(shake, .25);
        }
        if (h.st > 0.32) { h.state = 'recover'; h.st = 0; h.cdBash = 5; h.vx *= .2; h.vy *= .2; }
        return;
      }
      case 'tornado': { // spins with the sword out and sweeps across the field
        h.tick -= dt;
        if (tg) { tvx = dx / dist * 150; tvy = dy / dist * 150; }
        h.face = Math.sin(h.t * 40) > 0 ? 1 : -1;
        if (Math.random() < .9) sparks.push({ x: h.x + (Math.random() - .5) * 50, y: h.y + 6, vx: (Math.random() - .5) * 80, vy: -30, life: 0, max: .4, col: [220, 220, 230] });
        if (h.tick <= 0) { h.tick = 0.25; royalHitAround(h, h.x, h.y, 38, 15, 60); }
        if (h.st > 2.6) { h.state = 'recover'; h.st = 0; h.cdTornado = 13; }
        break;
      }
      case 'kingWind': // the sword lights up
        h.vx *= .8; h.vy *= .8;
        if (Math.random() < .8) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - Math.random() * 40, vx: 0, vy: -50, life: 0, max: .5, col: [255, 225, 120] });
        if (h.st > 0.7) {
          h.kingT = 5; h.cdKing = 17; h.state = 'walk'; h.st = 0;
          vfx.push({ kind: 'flash', x: h.x, y: h.y - 16, t: 0, max: .4, r: 60, col: '255,210,90' });
          say('¡La Espada del Rey brilla!', '#ffd34a');
        }
        break;
      case 'frenzy': { // last stand: rapid thrusts in every direction, each one costs 5% of his life
        h.frT -= dt;
        if (h.frT > 0.1 && tg && dist > 40) { tvx = dx / dist * h.speed * .6; tvy = dy / dist * h.speed * .6; } else if (h.frT > 0.1) { tvx = h.vx; tvy = h.vy; }
        if (h.frT <= 0) {
          h.frT = 0.24;
          const foes = flechaEnemies();
          let a = Math.random() * Math.PI * 2;
          if (foes.length && Math.random() < .55) { const f = foes[Math.floor(Math.random() * foes.length)]; a = Math.atan2(f.y - h.y, f.x - h.x) + (Math.random() - .5) * .5; }
          const ux = Math.cos(a), uy = Math.sin(a), len = 70;
          h.face = ux > 0 ? 1 : -1; h.stabA = a; h.stabT = .12;
          h.vx = ux * 330; h.vy = uy * 330; // each thrust lunges him forward
          for (const o of foes) {
            const px = o.x - h.x, py = o.y - 4 - (h.y - 8), along = px * ux + py * uy;
            if (along > 0 && along < len && Math.abs(px * uy - py * ux) < 14) {
              const src = { x: h.x, y: h.y, dmg: 18 * buffMul(h) };
              if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
              o.vx += ux * 150; o.vy += uy * 150;
            }
          }
          vfx.push({ kind: 'thrust', x: h.x, y: h.y - 8, a, len, t: 0, max: .2 });
          h.hp -= h.maxHp * 0.05; h.hurtFlash = .06;
          if (h.hp <= 0) { killHero(h); return; }
        }
        break;
      }
    }
    h.stabT = Math.max(0, (h.stabT || 0) - dt);
    if (h.state === 'walk' && tg && Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }
  function updateBoss(h, dt, tg, dx, dy, dist) {
    const less = h.enraged ? 1 : 0, as = h.enraged ? 1 / 1.7 : 1; // furious: 70% faster attacks
    h.cdDash = Math.max(0, h.cdDash - dt); h.cdLethal = Math.max(0, h.cdLethal - dt); h.cdSummon = Math.max(0, h.cdSummon - dt); h.cdBless = Math.max(0, (h.cdBless || 0) - dt);
    if (!h.enraged && !(arena && arena.v2) && h.hp <= h.maxHp * 0.1 && h.state !== 'enrage') { h.state = 'enrage'; h.st = 0; h.immortal = 3.8; h.immHp = h.hp; say('¡El Campeón levanta su espada! Es inmortal'); }
    const slow = h.burn > 0 ? 0.6 : 1;
    let tvx = 0, tvy = 0;
    switch (h.state) {
      case 'enrage':
        if (Math.random() < .6) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - Math.random() * 40, vx: 0, vy: -60, life: 0, max: .6, col: [255, 80, 60] });
        if (h.st > 1.3) {
          h.enraged = true; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * (arena && arena.v2 ? 0.3 : 0.4)); h.immHp = h.hp; // (the Boss Arena fury heals 30%) h.speed = 62; h.cdBless = 0;
          h.cdDash = Math.max(0, h.cdDash - 1); h.cdLethal = Math.max(0, h.cdLethal - 1); h.cdSummon = Math.max(0, h.cdSummon - 1);
          burst(h.x, h.y - 20, 50, [255, 90, 60]); shake = .5;
          say('¡El Campeón está furioso!');
          h.state = 'walk'; h.st = 0;
        }
        break;
      case 'walk': {
        if (!tg) break;
        const alive = heroes.filter(o => o.state !== 'dead').length;
        if (arena && h.cdBless <= 0 && dist < 260) { h.state = 'blessWind'; h.st = 0; vfx.push({ kind: 'flash', x: h.x, y: h.y - 40, t: 0, max: .6, r: 90, col: '255,230,140' }); }
        else if (h.cdSummon <= 0 && alive < 4) { h.state = 'summon'; h.st = 0; }
        else if (h.cdDash <= 0 && dist > 50 && dist < 380) { h.state = 'dashWind'; h.st = 0; h.dashX = dx / dist; h.dashY = dy / dist; h.dashLen = Math.min(0.75, (dist + 80) / 540); }
        else if (h.cdLethal <= 0 && dist < 105) { h.state = 'lethalWind'; h.st = 0; }
        else if (dist > 30) { tvx = dx / dist * h.speed * slow; tvy = dy / dist * h.speed * slow; }
        else { h.state = 'windup'; h.st = 0; }
        break;
      }
      case 'windup':
        if (h.st > 0.45 * as) { h.state = 'swing'; h.st = 0; bossHit(h, 32, h.dmg, 0); }
        break;
      case 'swing': if (h.st > 0.2 * as) { h.state = 'recover'; h.st = 0; } break;
      case 'recover': if (h.st > 0.5 * as) { h.state = 'walk'; h.st = 0; } break;
      case 'dashWind':
        h.face = h.dashX > 0 ? 1 : -1;
        if (h.st > 0.6) { h.state = 'dash'; h.st = 0; h.dashHit = false; }
        break;
      case 'dash': {
        h.vx = h.dashX * 540; h.vy = h.dashY * 540;
        if (Math.random() < .9) sparks.push({ x: h.x + (Math.random() - .5) * 14, y: h.y - Math.random() * 20, vx: -h.dashX * 60, vy: -h.dashY * 60, life: 0, max: .35, col: [120, 190, 255] });
        const d = dragon;
        if (!h.dashHit && !d.dead && Math.hypot(d.x - h.x, d.y - h.y) < 24) {
          h.dashHit = true;
          const dd = 24 * buffMul(h) * (h.dk || 1);
          if (d.inv <= 0) { hurtDragon({ x: h.x, y: h.y, dmg: dd }); bossLeech(h, dd); d.vx += h.dashX * 260; d.vy += h.dashY * 260; }
        }
        // minions in the way get thrown far to the side; he goes right through them
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - h.x, m.y - h.y) < 26 && !m.dashed) {
          m.dashed = true;
          const dd = 22 * buffMul(h) * (h.dk || 1);
          hurtMinion(m, { x: h.x, y: h.y, dmg: dd }); bossLeech(h, dd);
          let side = (m.x - h.x) * -h.dashY + (m.y - h.y) * h.dashX >= 0 ? 1 : -1;
          m.vx = (-h.dashY * side * 0.8 + h.dashX * 0.6) * 520; m.vy = (h.dashX * side * 0.8 + h.dashY * 0.6) * 520; m.flung = 0.45;
          burst(m.x, m.y - 6, 10, [140, 190, 255]);
        }
        moveBody(h, dt, h.r);
        if (h.st > h.dashLen) { h.state = 'recover'; h.st = 0; h.cdDash = 3.5 - less; h.vx *= .2; h.vy *= .2; for (const m of minions) m.dashed = false; }
        return;
      }
      case 'lethalWind':
        if (Math.random() < .6) sparks.push({ x: h.x + h.face * (10 + Math.random() * 30), y: h.y - 20 - Math.random() * 20, vx: 0, vy: -30, life: 0, max: .4, col: [200, 120, 255] });
        if (h.st > 0.85 * as) {
          h.state = 'lethal'; h.st = 0; bossHit(h, 92, 38 * (h.dk || 1), 160, true); shake = .4; h.cdLethal = 8 - less;
          vfx.push({ kind: 'crescent', x: h.x + h.face * 4, y: h.y - 4, face: h.face, t: 0, max: .45, seed: Math.random() });
          vfx.push({ kind: 'scar', x: h.x, y: h.y, face: h.face, t: 0, max: 1.4 });
          vfx.push({ kind: 'flash', x: h.x + h.face * 30, y: h.y - 6, t: 0, max: .3, r: 60, col: '190,120,255' });
        }
        break;
      case 'lethal': if (h.st > 0.3 * as) { h.state = 'recover'; h.st = 0; } break;
      case 'blessWind': // the blessing of the game's makers: he raises his sword into a pillar of light
        h.vx *= .8; h.vy *= .8;
        for (let k = 0; k < 3; k++) sparks.push({ x: h.x + h.face * 6 + (Math.random() - .5) * 10, y: h.y - 30 - Math.random() * 80, vx: 0, vy: -60 - Math.random() * 60, life: 0, max: .5, col: [255, 230, 140] });
        if (h.st > (h.enraged ? .55 : 1)) { h.state = 'blessPull'; h.st = 0; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: -k * .15, max: .9, r: 260, col: '255,220,120' }); shake = .4; }
        break;
      case 'blessPull': { // a tornado drags every enemy to him
        h.vx = h.vy = 0;
        for (let k = 0; k < 4; k++) { const a = h.st * 14 + k * Math.PI / 2, r = 120 - h.st * 80 + k * 6; sparks.push({ x: h.x + Math.cos(a) * r, y: h.y - 10 + Math.sin(a) * r * .45, vx: -Math.sin(a) * 160, vy: Math.cos(a) * 70, life: 0, max: .35, col: [230, 220, 180] }); }
        for (const o of flechaEnemies()) { if (o.anchored) continue; const ax = h.x - o.x, ay = h.y - o.y, al = Math.hypot(ax, ay); if (al > 34 && al < 320) { const st = Math.min(al - 34, 230 * dt), nx = o.x + ax / al * st, ny = o.y + ay / al * st; if (!solidAt(nx, ny)) { o.x = nx; o.y = ny; } } }
        shake = Math.max(shake, .15);
        if (h.st > (h.enraged ? .65 : 1.1)) { // ...and one brutal slash
          h.state = 'blessSlash'; h.st = 0; let hits = 0;
          for (const o of flechaEnemies()) if (Math.hypot(o.x - h.x, o.y - h.y) < 80) { hits++; const src = { x: h.x, y: h.y, dmg: 80 * buffMul(h) }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, o.x - h.x, o.y - h.y, 320, .14); }
          vfx.push({ kind: 'crescent', x: h.x + h.face * 4, y: h.y - 4, face: h.face, t: 0, max: .5, seed: Math.random() });
          vfx.push({ kind: 'crescent', x: h.x - h.face * 4, y: h.y - 4, face: -h.face, t: 0, max: .5, seed: Math.random() });
          vfx.push({ kind: 'flash', x: h.x, y: h.y - 10, t: 0, max: .45, r: 120, col: '255,230,140' }); shake = .7; h.cdBless = 16;
        }
        break;
      }
      case 'blessSlash': if (h.st > (h.enraged ? .3 : .5)) { h.state = 'recover'; h.st = 0; } break;
      case 'summon':
        if (h.st > 1.0) {
          for (const side of [-1, 1]) {
            const x = Math.max(1.6 * TILE, Math.min((COLS - 1.6) * TILE, h.x + side * 34)), y = Math.max(1.9 * TILE, Math.min((FLOOR_ROWS() - 1.5) * TILE, h.y + side * 18));
            portals.push({ x, y, t: PORTAL_OPEN - 0.5, type: 'knight', spawned: false });
          }
          say('¡El Campeón invoca soldados!');
          h.state = 'recover'; h.st = 0; h.cdSummon = 15 - less;
        }
        break;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8);
    h.vy += (tvy - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }

