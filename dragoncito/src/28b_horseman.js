  // ===== El Caballero (the dungeon's first boss, wave 10): a hero on a horse who arrives with two heroes at his side =====
  // His attacks: a charge at you with his sword (it is shown on the floor first), a plain sword slash with good reach, and the horse rearing up to stomp (short, but quick).
  function startHorsemanWave(type) { // a doorway somewhere you can see, away from you (a boss's wave)
    const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    const x0 = Math.max((BIG_HALL.x0 + 2) * TILE, v.x + 40), x1 = Math.min((BIG_HALL.x1 - 1) * TILE, v.x + v.w - 40), y0 = Math.max((BIG_HALL.y0 + 2) * TILE, v.y + 60), y1 = Math.min((BIG_HALL.y1 - 1) * TILE, v.y + v.h - 60);
    let best = null, bd = -1;
    for (let i = 0; i < 40; i++) {
      const x = x0 + Math.random() * Math.max(0, x1 - x0), y = y0 + Math.random() * Math.max(0, y1 - y0);
      if (solidAt(x, y) || solidAt(x + 20, y) || solidAt(x - 20, y)) continue;
      const d = Math.hypot(x - dragon.x, y - dragon.y); if (d >= 150) { best = { x, y }; break; } if (d > bd) { bd = d; best = { x, y }; }
    }
    if (!best) best = { x: (BIG_HALL.x0 + BIG_HALL.x1 + 1) / 2 * TILE, y: (BIG_HALL.y0 + 4) * TILE };
    portals.push({ x: best.x, y: best.y, t: 0, type, spawned: false, big: true });
    cine = { t: 0, x: best.x, y: best.y };
    say('¡Oleada ' + wave + '!');
  }
  function horsemanHit(h, reach, front, wide, mul, push) { // hits everyone it should: you (if not just hit) and your minions
    for (const o of flechaEnemies()) {
      const ox = o.x - h.x, oy = o.y - h.y; if (Math.hypot(ox, oy) > reach + 6) continue;
      if (front && (ox * h.face < -6 || Math.abs(oy) > wide)) continue;
      const src = { x: h.x, y: h.y, dmg: h.dmg * mul };
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
      if (push) nudge(o, ox || h.face, oy, push, .18);
    }
  }
  function updateHorseman(h, dt, tg, dx, dy, dist) {
    h.cdCharge = Math.max(0, h.cdCharge - dt); h.cdSlash = Math.max(0, h.cdSlash - dt); h.cdStomp = Math.max(0, h.cdStomp - dt);
    if (!h.enraged && h.hp < h.maxHp * .5) { h.enraged = true; burst(h.x, h.y - 12, 26, [255, 150, 80]); shake = Math.max(shake, .3); say('¡El caballo se encabrita, furioso!', '#ff9a5a', true); }
    const sp = h.speed * (h.enraged ? 1.2 : 1), k = h.enraged ? .72 : 1; let tvx = 0, tvy = 0;
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    switch (h.state) {
      case 'walk':
        if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        if (dist < 42 && h.cdStomp <= 0) { h.state = 'stompWind'; h.st = 0; break; }
        if (dist < 74 && h.cdSlash <= 0) { h.state = 'slashWind'; h.st = 0; break; }
        if (h.cdCharge <= 0 && ((dist > 110 && dist < 320) || (dist <= 140 && h.retreatT >= 1.6))) { h.state = 'chargeWind'; h.st = 0; h.cx = dx / dist; h.cy = dy / dist; h.retreatT = 0; break; }
        if (h.cdCharge <= 0 && dist <= 140) { h.retreatT = (h.retreatT || 0) + dt; tvx = -dx / dist * sp * .9; tvy = -dy / dist * sp * .9; break; } // he backs away to get a run at you
        if (dist > 48) { tvx = dx / dist * sp; tvy = dy / dist * sp; }
        break;
      case 'slashWind': tvx = 0; if (h.st > .36) { h.state = 'slash'; h.st = 0; sfx('claw'); horsemanHit(h, 66, true, 36, 1.1, 90); } break;
      case 'slash': if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cdSlash = 1.5 * k; } break;
      case 'stompWind': if (h.st > .26) { h.state = 'stomp'; h.st = 0; shake = Math.max(shake, .35); sfx('claw'); shocks.push({ x: h.x + h.face * 10, y: h.y + 6, t: 0 }); burst(h.x + h.face * 10, h.y + 6, 18, [160, 130, 90]); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .45, r: 52, col: '255,160,90' }); horsemanHit(h, 46, false, 0, 1.25, 140); } break;
      case 'stomp': if (h.st > .4) { h.state = 'walk'; h.st = 0; h.cdStomp = 3.2 * k; } break;
      case 'chargeWind': // he paws the ground and points his sword at you; the lane is drawn on the floor
        if (h.st < .55 && dist > 1) { h.cx = dx / dist; h.cy = dy / dist; h.face = h.cx > 0 ? 1 : -1; }
        if (h.st > .85) { h.state = 'charge'; h.st = 0; h.hitC = false; sfx('claw'); } break;
      case 'charge': {
        const px = h.x, py = h.y; h.vx = h.cx * 285; h.vy = h.cy * 285; moveBody(h, dt, h.r); h.vx = h.cx * 285; h.vy = h.cy * 285;
        if (Math.random() < .6) smoke.push({ x: h.x - h.cx * 12 + (Math.random() - .5) * 8, y: h.y + 8, vx: -h.cx * 20, vy: -10, life: 0, max: .5, size: 3 + Math.random() * 3 });
        if (!h.hitC) for (const o of flechaEnemies()) if (Math.hypot(o.x - h.x, o.y - h.y) < 26) { h.hitC = true; const src = { x: h.x, y: h.y, dmg: h.dmg * 1.5 }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, h.cx, h.cy, 150, .2); shake = Math.max(shake, .3); }
        const moved = Math.hypot(h.x - px, h.y - py);
        if (h.st > .85 || moved < 285 * dt * .35) { h.state = 'tired'; h.st = 0; h.vx *= .3; h.vy *= .3; if (moved < 285 * dt * .35) { shake = Math.max(shake, .25); burst(h.x + h.cx * 14, h.y - 6, 10, [160, 150, 140]); } }
        return; }
      case 'tired': h.vx *= .86; h.vy *= .86; if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.cdCharge = 6.5 * k; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 7); h.vy += (tvy - h.vy) * Math.min(1, dt * 7); moveBody(h, dt, h.r);
  }
  // ---- the horse and its rider ----
  function drawHorseman(h, time) {
    const st = h.state, dead = st === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c;
    ctx.save(); ctx.translate(h.x, h.y);
    if (!dead) { // what is about to happen is shown on the floor
      if (st === 'chargeWind') { const k = Math.min(1, h.st / .85); ctx.save(); ctx.rotate(Math.atan2(h.cy, h.cx)); ctx.fillStyle = `rgba(255,60,40,${.1 + .2 * k})`; ctx.fillRect(0, -15, 300, 30); ctx.strokeStyle = `rgba(255,100,70,${.45 + .4 * k})`; ctx.lineWidth = 1.5; ctx.strokeRect(0, -15, 300, 30); ctx.restore(); }
      if (st === 'stompWind') { const k = Math.min(1, h.st / .26), r = 46; ctx.fillStyle = `rgba(255,60,40,${.12 + .2 * k})`; ctx.beginPath(); ctx.ellipse(0, 8, r, r * .55, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,100,70,.75)'; ctx.lineWidth = 1.5; ctx.stroke(); }
      if (st === 'slashWind') { const k = Math.min(1, h.st / .36); ctx.fillStyle = `rgba(255,60,40,${.1 + .18 * k})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 66, h.face > 0 ? -1 : Math.PI - 1, h.face > 0 ? 1 : Math.PI + 1); ctx.closePath(); ctx.fill(); }
    }
    if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 13, 28, 6, 0, 0, 6.3); ctx.fill();
    ctx.scale(h.face || 1, 1); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const gait = st === 'charge' ? 1.4 : Math.hypot(h.vx, h.vy) > 14 ? .6 : 0, ph = h.t * (st === 'charge' ? 20 : 9), bob = gait ? Math.abs(Math.sin(ph)) * 2.2 * gait : Math.sin(h.t * 2) * .6;
    const rear = st === 'stompWind' ? -.6 * Math.min(1, h.st / .24) : st === 'stomp' ? -.6 * Math.max(0, 1 - h.st / .1) : st === 'chargeWind' ? -.14 * Math.sin(h.st * 24) : 0; // the horse rears for the stomp; it paws before the charge
    if (dead) { ctx.rotate(Math.min(1, h.deadT * 3) * 1.3); ctx.translate(0, Math.min(1, h.deadT * 3) * 6); }
    ctx.translate(-12, 12); ctx.rotate(rear); ctx.translate(12, -12 - bob); // pivots on the hind hooves
    const brown = '#8a4a22', brownD = '#4a2410', dark = '#24120a';
    // tail
    ctx.strokeStyle = C(dark); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-19, -9); ctx.quadraticCurveTo(-30, -6 + Math.sin(ph) * (gait ? 3 : 1), -29, 6); ctx.stroke();
    // far legs, then the body, then near legs
    const leg = (x, i, near) => { const sw = Math.sin(ph + i * Math.PI) * 7 * gait + (st === 'stompWind' && x > 0 ? -8 : 0), lift = Math.max(0, Math.sin(ph + i * Math.PI)) * 3 * gait; ctx.strokeStyle = C(near ? brown : brownD); ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x + sw * .6, 8 - lift); ctx.lineTo(x + sw, 14 - lift); ctx.stroke(); ctx.fillStyle = C(dark); ctx.beginPath(); ctx.ellipse(x + sw + 1, 14.5 - lift, 2.6, 1.8, 0, 0, 6.3); ctx.fill(); };
    leg(-13, 1, false); leg(13, 0, false);
    ctx.fillStyle = C(brown); ctx.strokeStyle = C(brownD); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(0, -3, 21, 9.5, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = fl ? '#fff' : 'rgba(255,220,170,.22)'; ctx.beginPath(); ctx.ellipse(-2, 0, 15, 4.5, 0, 0, 6.3); ctx.fill();
    // neck, head, mane
    ctx.fillStyle = C(brown); ctx.beginPath(); ctx.moveTo(11, -8); ctx.lineTo(19, -24); ctx.lineTo(27, -21); ctx.lineTo(19, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(28, -21, 8, 5, .5, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C(dark); ctx.beginPath(); ctx.moveTo(10, -9); ctx.quadraticCurveTo(14, -22, 20, -27); ctx.lineTo(23, -23); ctx.quadraticCurveTo(17, -17, 15, -6); ctx.closePath(); ctx.fill(); // mane
    ctx.beginPath(); ctx.moveTo(20, -27); ctx.lineTo(18, -32); ctx.lineTo(23, -28); ctx.closePath(); ctx.fill(); // an ear
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(29, -22.5, 1.3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(29.4, -22.4, .7, 0, 6.3); ctx.fill();
    ctx.strokeStyle = C('#d8c060'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(24, -25); ctx.lineTo(31, -19); ctx.stroke(); // bridle
    leg(-9, 0, true); leg(17, 1, true);
    // red blanket with a gold edge, under the saddle
    ctx.fillStyle = C('#8d1c2e'); ctx.strokeStyle = C('#d8b050'); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-9, -11, 18, 13, 2.5); ctx.fill(); ctx.stroke();
    if (h.noRider) { ctx.fillStyle = C('#6a3a1a'); ctx.strokeStyle = C('#2a1408'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(-5, -15, 12, 5, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#d8b050'); ctx.fillRect(-1, -16, 4, 2); } // an empty saddle
    else {
    // the rider: plate armour, a plumed helmet, a red cape
    const cape = Math.sin(ph * .8) * (gait ? 3 : 1);
    ctx.fillStyle = C('#a82838'); ctx.strokeStyle = C('#5a1018'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-1, -22); ctx.quadraticCurveTo(-14 - cape - (st === 'charge' ? 8 : 0), -16, -17 - cape - (st === 'charge' ? 10 : 0), -3); ctx.lineTo(-3, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C('#9aa6b4'); ctx.strokeStyle = C('#3a4452'); ctx.beginPath(); ctx.roundRect(-4, -26, 11, 16, 3); ctx.fill(); ctx.stroke(); // torso
    ctx.fillStyle = C('#c8d2de'); ctx.beginPath(); ctx.ellipse(1, -21, 3, 5, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = C('#9aa6b4'); ctx.strokeStyle = C('#3a4452'); ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(3, -10); ctx.lineTo(5, -3); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill(); ctx.stroke(); // leg
    ctx.fillStyle = C('#b4c0cc'); ctx.beginPath(); ctx.arc(2, -32, 5.8, 0, 6.3); ctx.fill(); ctx.stroke(); // helmet
    ctx.fillStyle = C('#222a34'); ctx.fillRect(2, -33.5, 5, 2); // visor
    ctx.strokeStyle = C('#c0283a'); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -37); ctx.quadraticCurveTo(-8 - cape, -44 + Math.sin(ph) * 2, -13 - cape, -36); ctx.stroke(); // plume
    // the sword arm
    let a = -1.0, ext = 0; // resting: held up at an angle
    if (st === 'slashWind') a = -2.5 + .3 * Math.sin(h.st * 30); else if (st === 'slash') a = -2.5 + 4.6 * Math.min(1, h.st / .18); else if (st === 'chargeWind') { a = -.15; ext = 1; } else if (st === 'charge') { a = 0; ext = 1; } else if (st === 'tired') a = .9;
    ctx.save(); ctx.translate(5, -22); ctx.rotate(a);
    ctx.strokeStyle = C('#9aa6b4'); ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, 0); ctx.stroke(); // arm
    ctx.strokeStyle = C('#e8eef4'); ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(8 + 24 + ext * 8, 0); ctx.stroke(); ctx.strokeStyle = C('#8a96a4'); ctx.lineWidth = .8; ctx.stroke(); // blade
    ctx.fillStyle = C('#d8b050'); ctx.fillRect(7, -4, 2.4, 8); // guard
    ctx.restore();
    if (st === 'slash' && h.st < .24) { ctx.strokeStyle = `rgba(255,255,255,${.8 * (1 - h.st / .24)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(5, -22, 34, -1.5 + h.st * 8, .5 + h.st * 8); ctx.stroke(); } // the slash itself
    }
    ctx.restore();
  }
  function drawHorseDeco(x, y, time) { // the saddled horse that fell from El Caballero, standing where you put it (it fits on one tile)
    ctx.save(); ctx.translate(x, y + 2); ctx.scale(.62, .62); ctx.translate(-x, -y);
    drawHorseman({ x, y, face: 1, state: 'walk', vx: 0, vy: 0, t: time || 0, st: 0, hurtFlash: 0, noRider: true }, time || 0);
    ctx.restore();
  }
  // ===== El Soldado (the dungeon's boss at wave 20): a soldier of the old armies, with a bronze helm, a round shield and a spear of great reach. =====
  // His attacks: a long thrust (the lane is shown on the floor), a combo of three quick thrusts, and a sweep with the spear if you come too close.
  const LANCE_REACH = 118;
  function lanceHit(h, reach, width, mul, push) { const cx = Math.cos(h.ang), cy = Math.sin(h.ang);
    for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y, along = ox * cx + oy * cy, side = Math.abs(-ox * cy + oy * cx);
      if (along > -6 && along < reach + 8 && side < width) { const src = { x: h.x, y: h.y, dmg: h.dmg * mul }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, cx, cy, push, .12); burst(o.x, o.y - 6, 6, [255, 230, 200]); } } }
  function updateLancer(h, dt, tg, dx, dy, dist) {
    h.cdCombo = Math.max(0, h.cdCombo - dt); h.cdSweep = Math.max(0, h.cdSweep - dt);
    if (!h.enraged && h.hp < h.maxHp * .5) { h.enraged = true; burst(h.x, h.y - 12, 24, [255, 190, 90]); shake = Math.max(shake, .3); say('¡El Soldado grita la orden de ataque!', '#ffb27a', true); }
    const k = h.enraged ? .72 : 1, sp = h.speed * (h.enraged ? 1.18 : 1); let tvx = 0, tvy = 0;
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    switch (h.state) {
      case 'walk':
        if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        if (dist < 64 && h.cdSweep <= 0) { h.state = 'sweepWind'; h.st = 0; h.ang = Math.atan2(dy, dx); break; }
        if (dist < LANCE_REACH - 12 && dist > 74 && h.cdCombo <= 0) { h.combo = 3; h.state = 'pokeWind'; h.st = 0; h.ang = Math.atan2(dy, dx); break; }
        if (dist < LANCE_REACH - 12 && h.cd <= 0) { h.combo = 0; h.state = 'pokeWind'; h.st = 0; h.ang = Math.atan2(dy, dx); break; }
        if (dist > LANCE_REACH - 26) { tvx = dx / dist * sp; tvy = dy / dist * sp; }
        else if (dist < 54) { tvx = -dx / dist * sp * .6; tvy = -dy / dist * sp * .6; } // he likes to keep you at the tip of the spear
        break;
      case 'pokeWind': { const wt = h.combo ? .3 : .55; // (the quick thrusts of a combo give less warning)
        if (h.st < wt * .6) h.ang = Math.atan2(dy, dx);
        if (Math.abs(Math.cos(h.ang)) > .1) h.face = Math.cos(h.ang) > 0 ? 1 : -1;
        if (h.st > wt) { h.state = 'poke'; h.st = 0; sfx('claw'); lanceHit(h, LANCE_REACH, 14, h.combo ? 1 : 1.3, 80); }
        break; }
      case 'poke': if (h.st > .18) { if (h.combo > 1) { h.combo--; h.state = 'pokeWind'; h.st = 0; } else { h.state = 'recover'; h.st = 0; } } break;
      case 'recover': if (h.st > (h.combo === 1 ? .8 : .5)) { if (h.combo === 1) h.cdCombo = 7 * k; h.combo = 0; h.state = 'walk'; h.st = 0; h.cd = 1.9 * k; } break;
      case 'sweepWind': if (h.st > .6) { h.state = 'sweep'; h.st = 0; shake = Math.max(shake, .25); sfx('claw'); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .4, r: 78, col: '255,200,120' });
          for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y; if (Math.hypot(ox, oy) < 80) { const src = { x: h.x, y: h.y, dmg: h.dmg * 1.05 }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, ox || 1, oy, 150, .18); } } }
        break;
      case 'sweep': if (h.st > .35) { h.state = 'walk'; h.st = 0; h.cdSweep = 4 * k; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
  }
  function drawLancer(h, time) {
    const st = h.state, dead = st === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, walk = Math.hypot(h.vx, h.vy) > 10, ph = h.t * 9, bob = walk ? Math.abs(Math.sin(ph)) * 1.4 : 0;
    ctx.save(); ctx.translate(h.x, h.y);
    if (!dead && st === 'sweepWind') { const k = Math.min(1, h.st / .6); ctx.fillStyle = `rgba(255,70,50,${.1 + .2 * k})`; ctx.beginPath(); ctx.ellipse(0, 6, 78, 78 * .62, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,110,80,.7)'; ctx.lineWidth = 1.5; ctx.stroke(); }
    if (!dead && st === 'pokeWind') { const k = Math.min(1, h.st / (h.combo ? .3 : .55)); ctx.save(); ctx.rotate(h.ang); ctx.fillStyle = `rgba(255,70,50,${.1 + .2 * k})`; ctx.fillRect(0, -7, LANCE_REACH, 14); ctx.strokeStyle = `rgba(255,110,80,${.4 + .4 * k})`; ctx.lineWidth = 1.2; ctx.strokeRect(0, -7, LANCE_REACH, 14); ctx.restore(); }
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.5);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, 6.3); ctx.fill();
    const SC = h.boss ? 1.35 : 1; ctx.save(); ctx.scale(SC * (h.face || 1), SC); ctx.translate(0, -bob); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (dead) { ctx.rotate(Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, Math.min(1, h.deadT * 3) * 6); }
    const leg = (x, i) => { const sw = walk ? Math.sin(ph + i * Math.PI) * 3.5 : 0; ctx.strokeStyle = C('#d8b98a'); ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(x, 3); ctx.lineTo(x + sw, 11); ctx.stroke(); ctx.strokeStyle = C('#b8822a'); ctx.lineWidth = 3.8; ctx.beginPath(); ctx.moveTo(x + sw * .6, 6.5); ctx.lineTo(x + sw, 11.5); ctx.stroke(); ctx.fillStyle = C('#5a3a1a'); ctx.fillRect(x + sw - 2.4, 11, 5.5, 2); }; // a bare leg with a bronze greave, and a sandal
    leg(-3, 0); leg(3, 1);
    ctx.fillStyle = C('#a82838'); ctx.strokeStyle = C('#5a1018'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6.5, -9); ctx.lineTo(6.5, -9); ctx.lineTo(8, 5); ctx.lineTo(-8, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); // a red tunic
    ctx.fillStyle = C('#b8822a'); ctx.beginPath(); ctx.roundRect(-6, -10, 12, 8, 2.5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C('#7a5410'); ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-5, -6); ctx.lineTo(5, -6); ctx.moveTo(-5, -3.5); ctx.lineTo(5, -3.5); ctx.stroke(); // a bronze cuirass
    ctx.fillStyle = C('#b8822a'); ctx.strokeStyle = C('#5a3a08'); ctx.lineWidth = 1; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.roundRect(i * 4 - 1.6, 4, 3.2, 4.5, 1); ctx.fill(); ctx.stroke(); } // the pteruges, strips of leather around the hips
    ctx.fillStyle = C('#e0b890'); ctx.strokeStyle = C('#8a5a30'); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -15, 5, 0, 6.3); ctx.fill(); ctx.stroke(); // the face
    ctx.fillStyle = C('#b8822a'); ctx.strokeStyle = C('#5a3a08'); ctx.beginPath(); ctx.arc(0, -16.5, 5.8, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillRect(-5.8, -16.8, 11.6, 2); ctx.beginPath(); ctx.moveTo(-5.4, -15); ctx.lineTo(-5.4, -10.5); ctx.lineTo(-3, -10.5); ctx.lineTo(-3, -14); ctx.closePath(); ctx.fill(); ctx.stroke(); // a bronze helm with cheek guards
    ctx.fillStyle = C('#c0283a'); ctx.beginPath(); ctx.moveTo(-4.5, -21.5); ctx.quadraticCurveTo(0, -30 + (walk ? Math.sin(ph) : 0), 6.5, -22 + (walk ? Math.sin(ph) * 1.5 : 0)); ctx.lineTo(5, -19.5); ctx.quadraticCurveTo(0, -25, -3.5, -19.5); ctx.closePath(); ctx.fill(); // the horsehair crest
    ctx.fillStyle = C('#1a1a20'); ctx.fillRect(1.6, -15.6, 2, 1.8); // an eye
    // the round shield on the near arm
    ctx.fillStyle = C('#8a5a24'); ctx.strokeStyle = C('#3a2208'); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(-6, -4, 8.5, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#b8822a'); ctx.beginPath(); ctx.arc(-6, -4, 6, 0, 6.3); ctx.fill(); ctx.fillStyle = C('#a82838'); ctx.beginPath(); ctx.arc(-6, -4, 2.6, 0, 6.3); ctx.fill();
    ctx.restore();
    // the spear: it points where he aims; drawn pulled back while he aims and thrust out when he strikes
    const aiming = st === 'pokeWind', striking = st === 'poke', sweeping = st === 'sweep' || st === 'sweepWind';
    let a = aiming || striking || st === 'recover' ? h.ang : (h.face > 0 ? -.35 : Math.PI + .35);
    if (st === 'sweepWind') a = h.ang - 2.4 * Math.min(1, h.st / .6) * .3; else if (st === 'sweep') a = h.ang - .7 + 6.28 * Math.min(1, h.st / .3);
    const back = aiming ? -10 * Math.min(1, h.st / (h.combo ? .3 : .55)) : striking ? 16 * Math.min(1, h.st / .08) : st === 'recover' ? 16 * Math.max(0, 1 - h.st / .45) : 0;
    ctx.save(); ctx.translate(0, -(dead ? 0 : (7 + bob) * SC)); ctx.rotate(a); ctx.scale(SC, SC); ctx.translate(back, 0);
    ctx.strokeStyle = C('#7a4a1c'); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(60, 0); ctx.stroke(); ctx.strokeStyle = fl ? '#fff' : 'rgba(255,220,170,.4)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-26, -.8); ctx.lineTo(60, -.8); ctx.stroke(); // the shaft
    ctx.fillStyle = C('#e8eef4'); ctx.strokeStyle = C('#4a5260'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(60, -3.6); ctx.quadraticCurveTo(72, -1, 79, 0); ctx.quadraticCurveTo(72, 1, 60, 3.6); ctx.quadraticCurveTo(64, 0, 60, -3.6); ctx.closePath(); ctx.fill(); ctx.stroke(); // the leaf-shaped head
    ctx.fillStyle = C('#b8822a'); ctx.fillRect(56, -2, 5, 4); // the socket
    if (h.boss) { ctx.fillStyle = C('#c0283a'); ctx.beginPath(); ctx.moveTo(52, -1); ctx.lineTo(40, -6 + Math.sin(time * 7) * 1.5); ctx.lineTo(44, 0); ctx.lineTo(40, 6 - Math.sin(time * 7) * 1.5); ctx.closePath(); ctx.fill(); } // a red pennant on the spear
    ctx.restore();
    if (st !== 'dead' && !h.boss) { const w = 26, k = Math.max(0, h.hp / h.maxHp), by = -30; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(-w / 2 - 1, by, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(-w / 2, by + 1, w * k, 3); if (aiming) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', 0, -34); } }
    ctx.restore();
  }
  // ===== La Arquera (the dungeon's boss at wave 30): she shoots arrows of magic. Her ultimate arrow follows you only halfway (it turns slowly, so a dodge sends it past), she teleports around inside what you can see, and she rains arrows from the sky (the old Flecha's trick, over a wider area). =====
  const HUNT_TINT = [190, 140, 255];
  function huntressTeleport(h) { // somewhere you can see, a good way from you
    const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    const x0 = Math.max((BIG_HALL.x0 + 1) * TILE, v.x + 30), x1 = Math.min(BIG_HALL.x1 * TILE, v.x + v.w - 30), y0 = Math.max((BIG_HALL.y0 + 1.5) * TILE, v.y + 70), y1 = Math.min((BIG_HALL.y1 - .5) * TILE, v.y + v.h - 40);
    let best = null, bd = -1;
    for (let i = 0; i < 40; i++) { const x = x0 + Math.random() * Math.max(0, x1 - x0), y = y0 + Math.random() * Math.max(0, y1 - y0); if (solidAt(x, y) || solidAt(x + 12, y) || solidAt(x - 12, y)) continue;
      const d = Math.hypot(x - dragon.x, y - dragon.y); if (d >= 130 && d <= 270) { best = { x, y }; break; } if (d > bd) { bd = d; best = { x, y }; } }
    if (!best) return false;
    burst(h.x, h.y - 10, 22, HUNT_TINT); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .4, r: 34, col: '190,140,255' });
    h.x = best.x; h.y = best.y; h.vx = h.vy = 0; burst(h.x, h.y - 10, 22, HUNT_TINT); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .4, r: 34, col: '190,140,255' }); sfx('portal');
    return true;
  }
  function updateHuntress(h, dt, tg, dx, dy, dist) {
    h.cdShot = Math.max(0, h.cdShot - dt); h.cdUlt = Math.max(0, h.cdUlt - dt); h.cdRain = Math.max(0, h.cdRain - dt); h.cdTp = Math.max(0, h.cdTp - dt);
    if (!h.enraged && h.hp < h.maxHp * .5) { h.enraged = true; burst(h.x, h.y - 12, 26, HUNT_TINT); shake = Math.max(shake, .3); say('¡La Arquera brilla de furia!', '#c8a0ff', true); }
    const k = h.enraged ? .72 : 1; let tvx = 0, tvy = 0;
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    const near = flechaEnemies().filter(e => Math.hypot(e.x - h.x, e.y - h.y) < 70).length; h.cornerT = near ? (h.cornerT || 0) + dt : 0;
    const aimAt = () => { h.aim = Math.atan2(tg.y - 4 - (h.y - 8), tg.x - h.x); if (Math.abs(Math.cos(h.aim)) > .1) h.face = Math.cos(h.aim) > 0 ? 1 : -1; };
    const shoot = (sp, mul, extra) => { const ox = h.x + h.face * 12, oy = h.y - 10, a = Math.atan2(tg.y - 2 - oy, tg.x - ox); arrows.push(Object.assign({ x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, dmg: h.dmg * mul * buffMul(h), pierce: true, magic: true, tint: HUNT_TINT }, extra || {})); };
    switch (h.state) {
      case 'walk':
        if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        if ((h.cornerT > .7 && h.cdTp <= 0) || (h.cdTp <= 0 && h.cdUlt > 5 && near === 0 && Math.random() < dt * .25)) { h.state = 'tpOut'; h.st = 0; break; } // cornered, or just moving to a better spot
        if (h.cdRain <= 0) { h.state = 'rainWind'; h.st = 0; break; }
        if (h.cdUlt <= 0 && dist < 380) { h.state = 'ultWind'; h.st = 0; break; }
        if (h.cdShot <= 0 && dist < 340) { h.state = 'aim'; h.st = 0; break; }
        if (dist > 250) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else if (dist < 130) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
        break;
      case 'aim': aimAt(); if (h.st > .42) { sfx('claw'); shoot(390, 1); h.state = 'recover'; h.st = 0; h.cdShot = 1.15 * k; } break;
      case 'ultWind': aimAt(); if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - 8 + (Math.random() - .5) * 20, vx: 0, vy: -20, life: 0, max: .5, col: HUNT_TINT });
        if (h.st > 1) { sfx('fire'); shake = Math.max(shake, .25); shoot(215, 2.4, { big: true, knock: 320, homing: true, turn: 1.25 }); h.state = 'recover'; h.st = 0; h.cdUlt = 11 * k; h.cdTp = Math.min(h.cdTp, .5); h.tpAfter = true; } break;
      case 'rainWind': if (h.st > .75) { const n = h.enraged ? 8 : 6; for (let i = 0; i < n; i++) rains.push({ phase: 'up', x: h.x + (Math.random() - .5) * 18, y: h.y - 14, t: -i * 0.24, rad: 34, dmgv: Math.round(h.dmg * 1.15) }); h.state = 'recover'; h.st = 0; h.cdRain = 18 * k; } break; // (fewer arrows, one after another, and a longer wait before the next volley)
      case 'recover': if (h.st > .35) { h.state = h.tpAfter ? 'tpOut' : 'walk'; h.st = 0; h.tpAfter = false; } break;
      case 'tpOut': if (!h.bombed) { h.bombed = true; if (near) bombs.push({ x: h.x, y: h.y, t: 0 }); } if (h.st > .25) { huntressTeleport(h); h.state = 'tpIn'; h.st = 0; h.cdTp = 8 * k; h.cornerT = 0; h.bombed = false; } break;
      case 'tpIn': if (h.st > .3) { h.state = 'walk'; h.st = 0; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 7); h.vy += (tvy - h.vy) * Math.min(1, dt * 7); moveBody(h, dt, h.r);
  }
  function drawHuntress(h, time) {
    const st = h.state, dead = st === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, walk = Math.hypot(h.vx, h.vy) > 10, ph = h.t * 9, bob = walk ? Math.abs(Math.sin(ph)) * 1.4 : Math.sin(h.t * 2) * .6;
    const vis = st === 'tpOut' ? 1 - Math.min(1, h.st / .25) : st === 'tpIn' ? Math.min(1, h.st / .3) : 1;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.5); else ctx.globalAlpha = vis;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 12, 11, 3.8, 0, 0, 6.3); ctx.fill();
    if (!dead && st === 'ultWind') { const q = Math.min(1, h.st / 1); const g = ctx.createRadialGradient(0, -10, 2, 0, -10, 34 + q * 14); g.addColorStop(0, `rgba(210,170,255,${.5 * q})`); g.addColorStop(1, 'rgba(190,140,255,0)'); ctx.fillStyle = g; ctx.fillRect(-60, -70, 120, 120); ctx.strokeStyle = `rgba(210,170,255,${.5 + .4 * q})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 10, 26 * (1.4 - q * .4), 9 * (1.4 - q * .4), 0, 0, 6.3); ctx.stroke(); }
    const SC = 1.3; ctx.save(); ctx.scale(SC * (h.face || 1), SC); ctx.translate(0, -bob); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (dead) { ctx.rotate(Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, Math.min(1, h.deadT * 3) * 6); }
    const leg = (x, i) => { const sw = walk ? Math.sin(ph + i * Math.PI) * 3.5 : 0; ctx.strokeStyle = C('#3a2a4a'); ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(x, 3); ctx.lineTo(x + sw, 11); ctx.stroke(); ctx.fillStyle = C('#241830'); ctx.fillRect(x + sw - 2.4, 10.5, 5.5, 2.4); }; leg(-2.6, 0); leg(2.6, 1);
    const cape = Math.sin(ph * .8) * (walk ? 3 : 1);
    ctx.fillStyle = C('#3a2a68'); ctx.strokeStyle = C('#1a1038'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-3, -13); ctx.quadraticCurveTo(-13 - cape, -6, -12 - cape, 11); ctx.lineTo(-2, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); // a violet cloak, trailing behind
    ctx.fillStyle = C('#2e8a7a'); ctx.beginPath(); ctx.moveTo(-6, -11); ctx.lineTo(6, -11); ctx.lineTo(7.5, 5); ctx.lineTo(-7.5, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); // a teal tunic
    ctx.fillStyle = C('#d8b050'); ctx.fillRect(-7, -2, 14, 2.4); ctx.fillStyle = C('#a07a20'); ctx.fillRect(-1.4, -2.6, 2.8, 3.4); // belt
    ctx.fillStyle = C('#5a3a20'); ctx.strokeStyle = C('#2a1808'); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-9, -13, 4.5, 15, 1.5); ctx.fill(); ctx.stroke(); // the quiver on her back
    ctx.strokeStyle = C('#e8d8ff'); ctx.lineWidth = 1; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-8 + i * 1.6, -13); ctx.lineTo(-8.5 + i * 1.8, -17); ctx.stroke(); }
    ctx.fillStyle = C('#ecc8a0'); ctx.strokeStyle = C('#8a5a30'); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(1, -17, 5, 0, 6.3); ctx.fill(); ctx.stroke(); // the face
    ctx.fillStyle = C('#2a1a4a'); ctx.strokeStyle = C('#120a28'); ctx.beginPath(); ctx.arc(.5, -18.5, 6.4, Math.PI * .95, Math.PI * 2.05); ctx.lineTo(4.8, -15); ctx.quadraticCurveTo(0, -20, -5.4, -15); ctx.closePath(); ctx.fill(); ctx.stroke(); // the hood
    { const sw = cape * 1.3 + (walk ? Math.sin(ph) * 2 : 0), px = -4.8, py = -16.2; // an orange ponytail: three locks of hair, thick at the tie and ending in points, swinging behind her
      const lock = (dx, dy, wid, col, lw) => { ctx.fillStyle = col; ctx.strokeStyle = C('#8a3a0c'); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(px, py - wid / 2); ctx.bezierCurveTo(px - 7, py - wid - 3, px - 14 - sw + dx, py - 1 + dy * .3, px - 12 - sw * 1.5 + dx, py + 13 + dy); ctx.bezierCurveTo(px - 10 - sw + dx * .5, py + 4, px - 4, py + wid, px, py + wid / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      lock(3, 2, 5.4, C('#c85a14'), .9); lock(-2.5, -1, 5, C('#e87a22'), .9); lock(.3, 0, 4.4, C('#f69a3c'), .8);
      ctx.strokeStyle = C('#ffd08a'); ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(px - 3, py - 1.5); ctx.bezierCurveTo(px - 8, py - 3.5, px - 12 - sw, py, px - 11 - sw * 1.4, py + 8); ctx.stroke();
      ctx.strokeStyle = C('#a84a10'); ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(px - 3, py + 1.5); ctx.bezierCurveTo(px - 8, py + 1, px - 11 - sw, py + 5, px - 10 - sw * 1.4, py + 11); ctx.stroke();
      ctx.fillStyle = C('#d8b050'); ctx.strokeStyle = C('#6a4a10'); ctx.lineWidth = .8; ctx.beginPath(); ctx.roundRect(px - 3, py - 3, 4, 6, 1.4); ctx.fill(); ctx.stroke(); } // (the gold hair tie)
    ctx.fillStyle = C('#f08a2a'); ctx.beginPath(); ctx.moveTo(-2, -14.8); ctx.quadraticCurveTo(1.5, -13.2, 5.2, -15.2); ctx.lineTo(5, -16.5); ctx.quadraticCurveTo(1, -16.8, -2, -16.2); ctx.closePath(); ctx.fill(); // a tuft of orange fringe under the hood
    ctx.fillStyle = '#e8d8ff'; ctx.fillRect(3, -17.4, 1.8, 1.6); // a glowing eye
    ctx.restore();
    // the bow: it points where she aims, and the arrow is magic
    const aiming = st === 'aim' || st === 'ultWind', up = st === 'rainWind', ang = up ? -Math.PI / 2 : aiming && h.aim !== undefined ? h.aim : (h.face > 0 ? -.1 : Math.PI + .1), pull = aiming ? Math.min(1, h.st / (st === 'ultWind' ? 1 : .42)) : up ? Math.min(1, h.st / .75) : 0;
    ctx.save(); ctx.translate(0, -11 * SC); ctx.rotate(ang);
    ctx.strokeStyle = C('#7a4a1c'); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(8, 0, 13, -1.15, 1.15); ctx.stroke(); // the bow
    ctx.strokeStyle = `rgba(${HUNT_TINT.join(',')},.9)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(8 + 13 * Math.cos(-1.15), 13 * Math.sin(-1.15)); ctx.lineTo(8 - 9 * pull, 0); ctx.lineTo(8 + 13 * Math.cos(1.15), 13 * Math.sin(1.15)); ctx.stroke(); // the glowing string
    if (aiming || up) { const big = st === 'ultWind'; ctx.strokeStyle = `rgba(${HUNT_TINT.join(',')},${.5 + .4 * pull})`; ctx.lineWidth = big ? 4.5 : 2.4; ctx.beginPath(); ctx.moveTo(8 - 9 * pull, 0); ctx.lineTo(8 + 15, 0); ctx.stroke(); ctx.strokeStyle = '#f4ecff'; ctx.lineWidth = big ? 1.8 : 1.1; ctx.beginPath(); ctx.moveTo(8 - 9 * pull, 0); ctx.lineTo(8 + 15, 0); ctx.stroke(); ctx.fillStyle = '#e8d8ff'; ctx.beginPath(); ctx.moveTo(8 + 15, -3); ctx.lineTo(8 + 22, 0); ctx.lineTo(8 + 15, 3); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.restore();
  }
  // ===== El Campeón, in the dungeon (wave 40): the same fighter as ever, drawn like the other bosses: bigger, outlined, in steel and gold with a red cape. =====
  function drawChampion(h, time) {
    const st = h.state, dead = st === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, walk = Math.hypot(h.vx, h.vy) > 10, ph = h.t * 8, bob = walk ? Math.abs(Math.sin(ph)) * 1.5 : Math.sin(h.t * 2) * .6, rage = h.enraged || st === 'enrage';
    ctx.save(); ctx.translate(h.x, h.y);
    if (!dead) { // what is about to happen is shown on the floor
      if (st === 'dashWind') { ctx.save(); ctx.strokeStyle = `rgba(90,170,255,${.4 + Math.sin(h.t * 30) * .2})`; ctx.lineWidth = 8; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(h.dashX * h.dashLen * 540, h.dashY * h.dashLen * 540); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      if (st === 'lethalWind') { const k = Math.min(1, h.st / .85); ctx.fillStyle = `rgba(190,110,255,${.1 + .22 * k})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 92, h.face > 0 ? -1.1 : Math.PI - 1.1, h.face > 0 ? 1.1 : Math.PI + 1.1); ctx.closePath(); ctx.fill(); }
    }
    if (rage && !dead) { const g = ctx.createRadialGradient(0, -12, 4, 0, -12, 46); g.addColorStop(0, `rgba(255,70,50,${.3 + .12 * Math.sin(h.t * 9)})`); g.addColorStop(1, 'rgba(255,70,50,0)'); ctx.fillStyle = g; ctx.fillRect(-60, -70, 120, 110); }
    if (h.immortal > 0 && !dead) { ctx.strokeStyle = `rgba(255,230,140,${.55 + .3 * Math.sin(h.t * 14)})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, 12, 26, 9, 0, 0, 6.3); ctx.stroke(); }
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 12, 14, 4.5, 0, 0, 6.3); ctx.fill();
    const SC = h.sc || 1.4, lean = st === 'dash' ? .22 : st === 'dashWind' ? -.1 : 0; ctx.save(); ctx.scale(SC * (h.face || 1), SC); ctx.translate(0, -bob); ctx.rotate(lean); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (dead) { ctx.rotate(Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, Math.min(1, h.deadT * 3) * 6); }
    const steel = '#9aa6b4', steelD = '#3a4452', gold = '#d8b050', goldD = '#6a4a10', blue = '#4a8ae8', blueD = '#1a3a78', cape = Math.sin(ph * .8) * (walk ? 3 : 1) + (st === 'dash' ? 5 : 0);
    const leg = (x, i) => { const sw = walk ? Math.sin(ph + i * Math.PI) * 4 : 0; ctx.fillStyle = C(steel); ctx.strokeStyle = C(steelD); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(x - 2.6 + sw * .5, 1, 5.4, 10, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#3a2a1a'); ctx.beginPath(); ctx.roundRect(x - 3.2 + sw, 10, 7, 3.4, 1.4); ctx.fill(); }; leg(-3.4, 0); leg(3.4, 1);
    ctx.fillStyle = C('#b02838'); ctx.strokeStyle = C('#5a1018'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-5, -15); ctx.quadraticCurveTo(-15 - cape, -8, -14 - cape - (st === 'dash' ? 6 : 0), 11); ctx.lineTo(-3, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); // the red cape
    ctx.fillStyle = C(steel); ctx.strokeStyle = C(steelD); ctx.beginPath(); ctx.roundRect(-7.5, -17, 15, 20, 4); ctx.fill(); ctx.stroke(); // the breastplate
    ctx.fillStyle = C('#c8d2de'); ctx.beginPath(); ctx.ellipse(-1.5, -11, 3, 6, .2, 0, 6.3); ctx.fill();
    ctx.fillStyle = C(blue); ctx.strokeStyle = C(blueD); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-7.5, 0, 15, 3.4, 1); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -8, 2.6, 0, 6.3); ctx.fill(); ctx.stroke(); // a blue belt and crest
    ctx.fillStyle = C(blue); ctx.strokeStyle = C(blueD); for (const sx of [-8, 8]) { ctx.beginPath(); ctx.arc(sx, -15, 5, 0, 6.3); ctx.fill(); ctx.stroke(); } // the pauldrons
    ctx.fillStyle = C('#b4c0cc'); ctx.strokeStyle = C(steelD); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(1, -23, 6.6, 0, 6.3); ctx.fill(); ctx.stroke(); // the helmet
    ctx.fillStyle = C('#222a34'); ctx.fillRect(1.5, -24.6, 6, 2.2); if (rage) { ctx.fillStyle = '#ff4a3a'; ctx.fillRect(3, -24.4, 2.4, 1.6); } // the visor, with red eyes when furious
    ctx.fillStyle = C(gold); ctx.strokeStyle = C(goldD); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-5, -28.4); ctx.lineTo(-4, -33.5); ctx.lineTo(-1.6, -29.6); ctx.lineTo(1, -34.5); ctx.lineTo(3.6, -29.6); ctx.lineTo(6, -33.5); ctx.lineTo(7, -28.4); ctx.closePath(); ctx.fill(); ctx.stroke(); // a crown on the helm
    ctx.strokeStyle = C('#e8f0ff'); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1, -32); ctx.quadraticCurveTo(-8 - cape * .6, -38, -13 - cape * .6, -30); ctx.stroke(); // a white plume
    // the greatsword: it rests on his shoulder, goes up for the heavy blows and points where he dashes
    let a = -.9, len = 30, glow = 0;
    if (st === 'windup') a = -2.4 + .2 * Math.sin(h.st * 30); else if (st === 'swing') a = -2.4 + 3.4 * Math.min(1, h.st / .16); else if (st === 'recover') a = .5;
    else if (st === 'dashWind' || st === 'dash') { a = Math.atan2(h.dashY, Math.abs(h.dashX) < .01 ? .01 : h.dashX * (h.face || 1)); len = 34; } // (the picture is mirrored: the angle is taken from his own side)
    else if (st === 'lethalWind') { a = -2.35; glow = Math.min(1, h.st / .85); } else if (st === 'lethal') { a = -2.35 + 4 * Math.min(1, h.st / .14); glow = 1; }
    else if (st === 'summon' || st === 'enrage' || st === 'blessWind') { a = -2.6; glow = .6; }
    ctx.save(); ctx.translate(6, -14); ctx.rotate(a);
    ctx.strokeStyle = C(steel); ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, 0); ctx.stroke(); // the arm
    if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(190,120,255,${.6 * glow})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(8 + len, 0); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = C('#e8f0f8'); ctx.strokeStyle = C('#4a5668'); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, -2.6); ctx.lineTo(8 + len, -2); ctx.lineTo(8 + len + 6, 0); ctx.lineTo(8 + len, 2); ctx.lineTo(8, 2.6); ctx.closePath(); ctx.fill(); ctx.stroke(); // a broad blade
    ctx.strokeStyle = C('#6ab0ff'); ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(8 + len - 4, 0); ctx.stroke(); // a blue rune running down it
    ctx.fillStyle = C(blue); ctx.strokeStyle = C(blueD); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(6.4, -6, 3.4, 12, 1.2); ctx.fill(); ctx.stroke(); // the guard
    ctx.restore();
    ctx.restore();
    ctx.restore();
  }
  // ===== El Leñador (dungeon, from wave 31): a warrior with a big axe. More damage and less life than the knight. Now and then he spins the axe around him. =====
  function updateAxeman(h, dt, tg, dx, dy, dist) {
    h.cdSpin = Math.max(0, h.cdSpin - dt); let tvx = 0, tvy = 0;
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
    switch (h.state) {
      case 'walk':
        if (dist < 62 && h.cdSpin <= 0) { h.state = 'spinWind'; h.st = 0; break; }
        if (dist > 26) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else { h.state = 'windup'; h.st = 0; }
        break;
      case 'windup': if (h.st > .45 / (h.gAspd || 1)) { h.state = 'swing'; h.st = 0; axeHit(h, 30, 1); } break;
      case 'swing': if (h.st > .18) { h.state = 'recover'; h.st = 0; } break;
      case 'recover': if (h.st > .6 / (h.gAspd || 1)) { h.state = 'walk'; h.st = 0; } break;
      case 'spinWind': if (h.st > .5) { h.state = 'spin'; h.st = 0; h.tick = 0; sfx('claw'); } break;
      case 'spin':
        h.tick -= dt; h.spinA = (h.spinA || 0) + dt * 18;
        if (h.tick <= 0) { h.tick = .35; axeHit(h, 36, .55); }
        if (dist > 20) { tvx = dx / dist * h.speed * .5; tvy = dy / dist * h.speed * .5; }
        if (h.st > 1.5) { h.state = 'recover'; h.st = 0; h.cdSpin = 6; }
        break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
  }
  function axeHit(h, reach, mul) {
    const cx = h.x + (mul === 1 ? h.face * 10 : 0);
    for (const o of flechaEnemies()) if (Math.hypot(o.x - cx, o.y - h.y) < reach) { const src = { x: h.x, y: h.y, dmg: h.dmg * mul * buffMul(h) }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); }
  }
  function axeBlade(C) { // a woodcutter's axe: thick poll on the back, a wedge that flares out to a curved edge on one side of the handle
    ctx.fillStyle = C('#6c7480'); ctx.strokeStyle = C('#3c424a'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(15, 3.5); ctx.lineTo(15, -3); ctx.lineTo(11, -10); ctx.quadraticCurveTo(20, -14, 29, -10); ctx.lineTo(22, -3); ctx.lineTo(22, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = C('#eef2f6'); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(11.5, -10); ctx.quadraticCurveTo(20, -13.6, 28.5, -10); ctx.stroke();
    ctx.fillStyle = C('#9aa3ae'); ctx.beginPath(); ctx.moveTo(16.5, -3); ctx.lineTo(13.5, -9); ctx.lineTo(19, -10.8); ctx.lineTo(19, -3); ctx.closePath(); ctx.fill();
  }
  function drawAxeman(h) {
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, moving = Math.hypot(h.vx, h.vy) > 8, bob = moving ? Math.abs(Math.sin(h.t * 10)) * 1.5 : 0, step = moving ? Math.sin(h.t * 10) * 2 : 0;
    if (h.buff > 0 && !dead) { ctx.strokeStyle = `rgba(255,160,50,${.5 + Math.sin(h.t * 12) * .25})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 13, 5, 0, 0, Math.PI * 2); ctx.stroke(); }
    if (h.state === 'spinWind' || h.state === 'spin') { ctx.fillStyle = h.state === 'spin' ? 'rgba(255,90,60,.16)' : `rgba(255,70,50,${.08 + .2 * Math.min(1, h.st / .5)})`; ctx.strokeStyle = 'rgba(255,110,80,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(h.x, h.y + 4, 36, 36 * .7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    if (h.rise > 0) { ctx.beginPath(); ctx.rect(-20, -40, 40, 52); ctx.clip(); ctx.translate(0, h.rise / 0.6 * 24); }
    ctx.scale(h.face, 1);
    if (dead) { ctx.translate(0, 8); ctx.rotate(-Math.min(1, h.deadT * 3) * Math.PI / 2); ctx.translate(0, -8); }
    ctx.translate(0, -bob);
    ctx.fillStyle = '#3b2b22'; ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6); // legs
    ctx.fillStyle = C('#9a2a22'); ctx.beginPath(); ctx.roundRect(-6, -5, 12, 13, 3); ctx.fill(); // red tunic
    ctx.fillStyle = C('#4a3224'); ctx.fillRect(-6, 3, 12, 2); // belt
    ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(0, -9, 5.2, 0, Math.PI * 2); ctx.fill(); // face
    ctx.fillStyle = C('#7a3a1a'); ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(0, 2, 5, -8); ctx.quadraticCurveTo(0, -6, -5, -8); ctx.fill(); // red beard
    ctx.fillStyle = C('#b8c0c8'); ctx.beginPath(); ctx.arc(0, -11, 5.5, Math.PI, 0); ctx.fill(); ctx.fillRect(-5.5, -11, 11, 2); // helmet
    ctx.fillStyle = C('#e8e0d0'); ctx.beginPath(); ctx.moveTo(-4.5, -14); ctx.lineTo(-8, -19); ctx.lineTo(-2.5, -15.5); ctx.fill(); ctx.beginPath(); ctx.moveTo(4.5, -14); ctx.lineTo(8, -19); ctx.lineTo(2.5, -15.5); ctx.fill(); // horns
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.5, -10.5, 1.6, 2); ctx.fillRect(-2.5, -10.5, 1.6, 2); ctx.fillStyle = '#fff'; ctx.fillRect(2.6, -10.5, .6, .8); // eyes
    if (h.state === 'spin') { // axe whirling all around him
      const a = h.spinA || 0; ctx.save(); ctx.translate(0, -2); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 24, a, a + 2.4); ctx.stroke();
      ctx.rotate(a); ctx.fillStyle = '#7a5530'; ctx.fillRect(2, -1.2, 24, 2.4); axeBlade(C); ctx.restore();
    } else { // axe on the shoulder, or swung down
      let ang = -.9; if (h.state === 'windup') ang = -2.2; else if (h.state === 'swing') ang = .9; else if (h.state === 'recover') ang = .5;
      ctx.save(); ctx.translate(4, -2); ctx.rotate(ang); ctx.fillStyle = '#7a5530'; ctx.fillRect(0, -1.2, 24, 2.4); axeBlade(C); ctx.restore();
      if (h.state === 'swing') { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(4, 0, 22, -1.6, 1.2); ctx.stroke(); }
    }
    ctx.restore();
    if (!dead) { // health bar, like the other heroes
      const w = 26, k = Math.max(0, h.hp / h.maxHp), by = h.y - 30;
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * k, 3);
      if (h.state === 'windup' || h.state === 'spinWind') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 33); }
    }
  }
