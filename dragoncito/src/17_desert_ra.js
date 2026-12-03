  // ---------- Desiertos de Egipto: mummies, and Ra, the god of the sun ----------
  function raSays(txt, big, hold) { city.raSay = { txt, t: 0, big, life: typedTime(txt, big) + (hold || 1.2) }; }
  const raDmg = (h, b) => b * (h.noon ? 1.35 : 1);
  const SUN_X = 81 * TILE;
  function raBolt(h, sc) { // a little fireball from his hand
    const d = dragon, oy = h.y - 20 - (h.flyH || 0), ax = d.x - h.x, ay = d.y - 6 - oy, al = Math.hypot(ax, ay) || 1;
    (city.rfb = city.rfb || []).push({ x: h.x + h.face * 12, y: oy, vx: ax / al * 200, vy: ay / al * 200, t: 0, dmg: raDmg(h, 13 * sc), r: 3 + sc * 3 });
  }
  function raVolley(h, n) { // fireballs called down from the sun itself
    const d = dragon; city.sfb = city.sfb || [];
    for (let k = 0; k < n; k++) { const off = k === 0 ? [0, 0] : [(Math.random() - .5) * (h.noon ? 260 : 170), (Math.random() - .5) * (h.noon ? 160 : 110)], tx = Math.max(67 * TILE, Math.min(95 * TILE, d.x + off[0] + d.vx * .4)), ty = Math.max(6.4 * TILE, Math.min(15.6 * TILE, d.y + off[1] + d.vy * .4));
      city.sfb.push({ sx: SUN_X + (Math.random() - .5) * 30, sy: city.sunY, tx, ty, t: -k * (h.noon ? .09 : .13), dur: 1.15 + Math.random() * .25, R: h.noon ? 46 : 32, dmg: raDmg(h, 26), big: h.noon }); }
    sfx('fly');
  }
  function raNoon(h) { h.noon = true; h.lock = true; h.state = 'walk'; h.st = 0; h.ballK = 0; cine = { t: 0, x: h.x, y: Math.min(h.y - 30, 7 * TILE), len: 7.8, raNoon: true }; city.noonSun0 = city.sunY; }
  function raRage(h) { h.lock = true; h.state = 'walk'; h.st = 0; h.ballK = 0; city.sfb = []; city.rfb = []; cine = { t: 0, x: h.x, y: h.y - 40, len: 3.4, raRage: true }; }
  function updateRa(h, dt) {
    const d = dragon; for (const k of ['cdVolley', 'cdDash', 'cdBolt']) h[k] = Math.max(0, h[k] - dt);
    if (h.lock || h.dying || h.hidden) { h.vx = h.vy = 0; return; }
    if (h.desperate === 1) { h.pose = 'raise'; h.vx = h.vy = 0; return; } // up in the sky, bringing down the sun
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; let tvx = 0, tvy = 0;
    if (h.state !== 'dash' && h.state !== 'dashWind') h.face = ax > 0 ? 1 : -1;
    if (h.desperate === 2) { h.pose = h.fizzle > 0 ? 'fizzle' : 'kneel'; h.vx = h.vy = 0; if (h.flyH <= 0 && h.cdBolt <= 0 && !d.dead) { h.cdBolt = 1.8; if (Math.random() < .4) { for (let k = 0; k < 12; k++) sparks.push({ x: h.x + h.face * 16, y: h.y - 22, vx: h.face * (20 + Math.random() * 50), vy: -20 - Math.random() * 40, life: 0, max: .5 + Math.random() * .3, col: [255, 200 + Math.random() * 50, 90] }); smoke.push({ x: h.x + h.face * 16, y: h.y - 22, vx: 0, vy: -14, life: 0, max: .8, size: 3 }); h.fizzle = .5; } else raBolt(h, .6); } // his power is running out
      h.fizzle = Math.max(0, (h.fizzle || 0) - dt); h.moanT = (h.moanT === undefined ? 1.5 : h.moanT) - dt; if (h.moanT <= 0 && !city.raSay) { h.moanT = 3 + Math.random() * 2.5; raSays(['Ngh...', 'Hah... hah...', 'N-no...', 'Mi... poder...', 'Ugh...'][Math.floor(Math.random() * 5)], false, .8); } return; } // weak, on the ground: only little fireballs
    const P = h.noon ? 1 : 0;
    if (!h.noon && h.hp / h.maxHp < .3) { raNoon(h); return; }
    switch (h.state) {
      case 'walk':
        h.pose = 'cross';
        if (h.cdDash <= 0 && al < 260) { h.state = 'dashWind'; h.st = 0; h.da = Math.atan2(ay, ax); break; }
        if (h.cdVolley <= 0) { h.state = 'call'; h.st = 0; h.volleys = (h.volleys || 0) + 1; h.volleyN = h.volleys % 3 === 0 ? (P ? 16 : 8) : (P ? 8 : 3); if (h.volleyN >= 8) raSays('¡¡Mira esto!!!', true, .7); break; }
        if (h.cdBolt <= 0 && al < 320) { h.state = 'bolt'; h.st = 0; break; }
        if (al < 110) { tvx = -ax / al * h.speed; tvy = -ay / al * h.speed; } else if (al > 190) { tvx = ax / al * h.speed; tvy = ay / al * h.speed; } else { tvx = -ay / al * h.speed * .5; tvy = ax / al * h.speed * .5; }
        break;
      case 'call': h.pose = 'raise'; if (h.st > .6 && !h.fired) { h.fired = true; raVolley(h, h.volleyN); } if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.fired = false; h.cdVolley = P ? 2.8 : 4.2; } break;
      case 'bolt': h.pose = 'cast'; if (h.st > .35 && !h.fired) { h.fired = true; raBolt(h, 1); } if (h.st > .6) { h.state = 'walk'; h.st = 0; h.fired = false; h.cdBolt = P ? 1.2 : 1.9; } break;
      case 'dashWind': h.pose = 'cross'; h.ballK = Math.min(1, h.st / .6); if (h.st < .45) h.da = Math.atan2(ay, ax); if (h.st > .75) { h.state = 'dash'; h.st = 0; h.hitD = false; sfx('fly'); } break; // he becomes a ball of fire...
      case 'dash': { { const want = Math.atan2(d.y - h.y, d.x - h.x); let df = want - h.da; while (df > Math.PI) df -= Math.PI * 2; while (df < -Math.PI) df += Math.PI * 2; if (!h.hitD) h.da += Math.max(-2.4 * dt, Math.min(2.4 * dt, df)); } // it follows you (but turns slowly: dodge at the last moment)
        const sp = P ? 440 : 380, ca = Math.cos(h.da), sa = Math.sin(h.da), nx = h.x + ca * sp * dt, ny = h.y + sa * sp * dt; h.ballK = 1; // ...and crashes into you
        if (!h.hitD && Math.hypot(d.x - h.x, d.y - h.y) < 24 && d.inv <= 0 && !d.fly) { h.hitD = true; hurtDragon({ x: h.x, y: h.y, dmg: raDmg(h, 30) }); nudge(d, ca, sa, 540, .42); shake = .7; burst(d.x, d.y - 6, 20, [255, 180, 60]); if (Math.random() < .55) raSays('¿Sorprendido?', false, 1); }
        h.scT = (h.scT || 0) - dt; if (h.scT <= 0) { h.scT = .04; scorch(h.x, h.y + 6, 10, 3.5); }
        if (Math.random() < .9) fire.push({ x: h.x + (Math.random() - .5) * 10, y: h.y - 14 + (Math.random() - .5) * 10, vx: -ca * 40, vy: -sa * 40 - 20, life: 0, max: .5, size: 6, hot: false });
        if (solidAt(nx + ca * 12, ny + sa * 12) || h.st > 1.5 || (h.hitD && h.st > .25)) { h.state = 'dashEnd'; h.st = 0; shake = Math.max(shake, .45); for (let k = 0; k < 26; k++) { const a = Math.random() * Math.PI * 2, s2 = 40 + Math.random() * 120; fire.push({ x: h.x, y: h.y - 10, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 30, life: 0, max: .6, size: 6, hot: false }); } break; }
        h.x = nx; h.y = ny; break; }
      case 'dashEnd': h.pose = 'cross'; h.ballK = Math.max(0, 1 - h.st / .4); if (h.st > .55) { h.state = 'walk'; h.st = 0; h.ballK = 0; h.cdDash = P ? 4.5 : 6.5; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    if (h.state === 'walk') { h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, 10); } else { h.vx *= .8; h.vy *= .8; }
  }
  function updateRaArena(h, dt) { // Ra in the arena: the same fire as in the desert, but the little sun at his side does the work
    const d = dragon; for (const k of ['cdVolley', 'cdDash', 'cdBolt', 'cdSun']) h[k] = Math.max(0, (h[k] || 0) - dt);
    if (h.sunRegrow) { h.sunK = Math.min(1, (h.sunK || 0) + dt / 1.2); if (h.sunK >= 1) h.sunRegrow = false; }
    const sk = h.sunK === undefined ? 1 : h.sunK, tx0 = h.x + h.face * (9 - 15 * sk), ty0 = h.y - (40 + 11 * sk) - (h.flyH || 0) + Math.sin((h.t || 0) * 2.2) * 3;
    if (h.sx === undefined) { h.sx = tx0; h.sy = ty0; } const fol = Math.min(1, dt * 5); h.sx += (tx0 - h.sx) * fol; h.sy += (ty0 - h.sy) * fol; /* the sun follows him */
    for (const f of h.sf || []) { f.t += dt; if (!f.boom && f.t >= f.dur) { f.boom = true; shake = Math.max(shake, .12); burst(f.tx, f.ty, 16, [255, 190, 70]); for (let k = 0; k < 14; k++) { const a = Math.random() * 6.283, s2 = 40 + Math.random() * 90; fire.push({ x: f.tx, y: f.ty - 4, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 20, life: 0, max: .5, size: 5, hot: false }); } vfx.push({ kind: 'ripple', x: f.tx, y: f.ty + 4, t: 0, max: .5, r: f.R * 2.2, col: '255,170,60' }); if (!d.dead && d.inv <= 0 && !d.fly && Math.hypot(d.x - f.tx, (d.y - f.ty) * 1.6) < f.R) { hurtDragon({ x: f.tx, y: f.ty, dmg: f.dmg }); nudge(d, Math.sign(d.x - f.tx) || 1, 0, 240, .2); } } }
    h.sf = (h.sf || []).filter(f => f.t < f.dur + .3);
    { const S = h.sun; if (S) { S.t += dt; const q = Math.min(1, S.t / S.dur); S.trail = S.trail || []; S.x = S.sx + (S.tx - S.sx) * q; S.y = S.sy + (S.ty - S.sy) * q - Math.sin(q * Math.PI) * 26; S.trail.unshift({ x: S.x, y: S.y }); if (S.trail.length > 8) S.trail.pop(); if (Math.random() < .8) fire.push({ x: S.x, y: S.y, vx: (Math.random() - .5) * 50, vy: (Math.random() - .5) * 50, life: 0, max: .45, size: 6, hot: false });
      if (q >= 1) { /* the sun lands: a wide blast, quicker and weaker than the desert's */ h.sun = null; shake = Math.max(shake, .5); sfx('brazier'); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: S.tx, y: S.ty + 6, t: -k * .1, max: .8, r: 170, col: '255,190,70' }); burst(S.tx, S.ty, 30, [255, 200, 80]); for (let k = 0; k < 40; k++) { const a = Math.random() * 6.283, s2 = 50 + Math.random() * 150; fire.push({ x: S.tx, y: S.ty - 4, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 25, life: 0, max: .7, size: 7, hot: false }); } (h.scorch = h.scorch || []).push({ x: S.tx, y: S.ty, t: 0 }); for (let k = 0; k < 8; k++) smoke.push({ x: S.tx + (Math.random() - .5) * 40, y: S.ty, vx: (Math.random() - .5) * 60, vy: -20, life: 0, max: 1.1, size: 6 });
        if (!d.dead && d.inv <= 0 && !d.fly && Math.hypot(d.x - S.tx, (d.y - S.ty) * 1.5) < 80) { hurtDragon({ x: S.tx, y: S.ty, dmg: 100 * (h.noon ? 1.35 : 1) }); nudge(d, Math.sign(d.x - S.tx) || 1, 0, 330, .3); }
        h.sunGone = false; h.sunK = 0; h.sunRegrow = true; } } }
    for (const q of h.scorch || []) q.t += dt; if (h.scorch) h.scorch = h.scorch.filter(q => q.t < 5);
    for (const b of h.fb || []) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.hit && !d.dead && d.inv <= 0 && !d.fly && Math.hypot(d.x - b.x, d.y - 6 - b.y) < 12 + b.r) { b.hit = true; hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); burst(b.x, b.y, 10, [255, 190, 70]); } }
    h.fb = (h.fb || []).filter(b => b.t < 2.2 && !b.hit && !solidAt(b.x, b.y));
    if (h.lock || h.dying || h.hidden) { h.vx = h.vy = 0; return; }
    if (d.dead) { h.vx *= .8; h.vy *= .8; return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; let tvx = 0, tvy = 0;
    if (h.state !== 'dash' && h.state !== 'dashWind') h.face = ax > 0 ? 1 : -1;
    if (!h.noon && h.hp / h.maxHp < .3) { h.noon = true; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.sx, y: h.sy + 6, t: -k * .1, max: .9, r: 120, col: '255,210,90' }); burst(h.sx, h.sy, 30, [255, 220, 120]); } /* his sun blazes brighter: no words */
    const P = h.noon ? 1 : 0;
    switch (h.state) {
      case 'walk':
        h.pose = 'cross';
        if (h.hp / h.maxHp < .35 && h.cdSun <= 0 && al < 420 && !h.sunGone && !h.sunRegrow) { h.state = 'sunWind'; h.st = 0; h.sunBig = 0; break; } /* his final skill: he throws the sun */
        if (h.cdDash <= 0 && al < 260) { h.state = 'dashWind'; h.st = 0; h.da = Math.atan2(ay, ax); break; }
        if (h.cdVolley <= 0) { h.state = 'call'; h.st = 0; h.volleys = (h.volleys || 0) + 1; h.volleyN = h.volleys % 3 === 0 ? (P ? 10 : 7) : (P ? 5 : 3); break; }
        if (h.cdBolt <= 0 && al < 320) { h.state = 'bolt'; h.st = 0; break; }
        if (al < 110) { tvx = -ax / al * h.speed; tvy = -ay / al * h.speed; } else if (al > 190) { tvx = ax / al * h.speed; tvy = ay / al * h.speed; } else { tvx = -ay / al * h.speed * .5; tvy = ax / al * h.speed * .5; }
        break;
      case 'call': h.pose = 'raise'; if (h.st > .6 && !h.fired) { h.fired = true; for (let k = 0; k < h.volleyN; k++) { const off = k === 0 ? [0, 0] : [(Math.random() - .5) * (P ? 240 : 170), (Math.random() - .5) * (P ? 150 : 110)]; let tx = d.x + off[0] + (d.vx || 0) * .4, ty = d.y + off[1] + (d.vy || 0) * .4; if (solidAt(tx, ty)) { tx = d.x; ty = d.y; } (h.sf = h.sf || []).push({ sx: h.sx, sy: h.sy, tx, ty, t: -k * (P ? .09 : .13), dur: 1.1 + Math.random() * .25, R: P ? 44 : 32, dmg: 26 * (P ? 1.35 : 1) }); } sfx('fly'); } if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.fired = false; h.cdVolley = P ? 2.8 : 4.2; } break;
      case 'sunWind': h.pose = 'raise'; h.sunBig = Math.min(1, h.st / .6); if (h.st < .45) { h.sunTx = d.x + (d.vx || 0) * .35; h.sunTy = d.y + (d.vy || 0) * .35; } if (Math.random() < dt * 30) sparks.push({ x: h.sx + (Math.random() - .5) * 60, y: h.sy + (Math.random() - .5) * 60, vx: 0, vy: 0, life: 0, max: .4, col: [255, 210, 90] });
        if (h.st > .7) { h.state = 'sunEnd'; h.st = 0; let tx = h.sunTx, ty = h.sunTy; if (solidAt(tx, ty)) { tx = d.x; ty = d.y; } h.sun = { sx: h.sx, sy: h.sy, x: h.sx, y: h.sy, tx, ty, t: 0, dur: .55 }; h.sunGone = true; h.sunBig = 0; h.cdSun = h.noon ? 8.5 : 10; sfx('fly'); } break; /* faster and weaker than the desert's: the little sun is hurled at you */
      case 'sunEnd': h.pose = 'cross'; if (h.st > .6) { h.state = 'walk'; h.st = 0; } break;
      case 'bolt': h.pose = 'cast'; if (h.st > .35 && !h.fired) { h.fired = true; const oy = h.y - 15 - (h.flyH || 0), bx = d.x - h.x, by = d.y - 6 - oy, bl = Math.hypot(bx, by) || 1; (h.fb = h.fb || []).push({ x: h.x + h.face * 12, y: oy, vx: bx / bl * 200, vy: by / bl * 200, t: 0, dmg: 13 * (P ? 1.35 : 1), r: 6 }); sfx('fire'); } if (h.st > .6) { h.state = 'walk'; h.st = 0; h.fired = false; h.cdBolt = P ? 1.2 : 1.9; } break;
      case 'dashWind': h.pose = 'cross'; h.ballK = Math.min(1, h.st / .6); if (h.st < .45) h.da = Math.atan2(ay, ax); if (h.st > .75) { h.state = 'dash'; h.st = 0; h.hitD = false; sfx('fly'); } break;
      case 'dash': { { const want = Math.atan2(d.y - h.y, d.x - h.x); let df = want - h.da; while (df > Math.PI) df -= Math.PI * 2; while (df < -Math.PI) df += Math.PI * 2; if (!h.hitD) h.da += Math.max(-2.4 * dt, Math.min(2.4 * dt, df)); }
        const sp = P ? 440 : 380, ca = Math.cos(h.da), sa = Math.sin(h.da), nx = h.x + ca * sp * dt, ny = h.y + sa * sp * dt; h.ballK = 1;
        if (!h.hitD && Math.hypot(d.x - h.x, d.y - h.y) < 24 && d.inv <= 0 && !d.fly) { h.hitD = true; hurtDragon({ x: h.x, y: h.y, dmg: 30 * (P ? 1.35 : 1) }); nudge(d, ca, sa, 540, .42); shake = .7; burst(d.x, d.y - 6, 20, [255, 180, 60]); }
        if (Math.random() < .9) fire.push({ x: h.x + (Math.random() - .5) * 10, y: h.y - 14 + (Math.random() - .5) * 10, vx: -ca * 40, vy: -sa * 40 - 20, life: 0, max: .5, size: 6, hot: false });
        if (solidAt(nx + ca * 12, ny + sa * 12) || h.st > 1.5 || (h.hitD && h.st > .25)) { h.state = 'dashEnd'; h.st = 0; shake = Math.max(shake, .45); for (let k = 0; k < 26; k++) { const a = Math.random() * Math.PI * 2, s2 = 40 + Math.random() * 120; fire.push({ x: h.x, y: h.y - 10, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 30, life: 0, max: .6, size: 6, hot: false }); } break; }
        h.x = nx; h.y = ny; break; }
      case 'dashEnd': h.pose = 'cross'; h.ballK = Math.max(0, 1 - h.st / .4); if (h.st > .55) { h.state = 'walk'; h.st = 0; h.ballK = 0; h.cdDash = P ? 4.5 : 6.5; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    if (h.state === 'walk') { h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, 10); } else { h.vx *= .8; h.vy *= .8; }
  }
  function drawSmall(h, fn, time) { if (!h.arenaSmall) { fn(h, time); return; } ctx.save(); ctx.translate(h.x, h.y); ctx.scale(.75, .75); ctx.translate(-h.x, -h.y); fn(h, time); ctx.restore(); } // the demigods of the arena are a little smaller
  function drawRaArena(h, time) { // Ra, his little sun that follows him, the fireballs he calls down and the ones he throws
    ctx.save();
    if (h.state === 'sunWind' && h.sunTx !== undefined) { const q = Math.min(1, h.st / .7), pulse = .6 + .4 * Math.sin(time * 20); ctx.save(); ctx.translate(h.sunTx, h.sunTy); ctx.scale(1, .55); ctx.fillStyle = `rgba(255,110,30,${.08 + .22 * q})`; ctx.beginPath(); ctx.arc(0, 0, 80 * (.4 + .6 * q), 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,200,90,${.4 + .4 * pulse})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 80, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    for (const f of h.sf || []) { if (f.boom) continue; const q = Math.max(0, f.t) / f.dur, pulse = .6 + .4 * Math.sin(time * 18); ctx.save(); ctx.translate(f.tx, f.ty); ctx.scale(1, .55); ctx.fillStyle = `rgba(255,120,40,${.08 + .22 * q})`; ctx.beginPath(); ctx.arc(0, 0, f.R * (.3 + .7 * q), 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,190,80,${.4 + .4 * pulse})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, f.R, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    drawSmall(h, drawRa, time);
    for (const q of h.scorch || []) { const al = Math.min(1, (5 - q.t) / 2); ctx.save(); ctx.translate(q.x, q.y); ctx.scale(1, .55); ctx.fillStyle = `rgba(30,18,12,${.5 * al})`; ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,150,50,${.4 * al * Math.max(0, 1 - q.t / 2.5)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    { const S = h.sun; if (S) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; (S.trail || []).forEach((q, i) => { const a = .5 * (1 - i / 8); const g = ctx.createRadialGradient(q.x, q.y, 1, q.x, q.y, 22 - i * 1.5); g.addColorStop(0, `rgba(255,220,120,${a})`); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, 22 - i * 1.5, 0, Math.PI * 2); ctx.fill(); }); const gl = ctx.createRadialGradient(S.x, S.y, 4, S.x, S.y, 50); gl.addColorStop(0, 'rgba(255,230,140,.6)'); gl.addColorStop(1, 'rgba(255,150,40,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(S.x, S.y, 50, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; const co = ctx.createRadialGradient(S.x - 5, S.y - 5, 1, S.x, S.y, 20); co.addColorStop(0, '#fffbe0'); co.addColorStop(.55, '#ffd25a'); co.addColorStop(1, '#ff9a2a'); ctx.fillStyle = co; ctx.beginPath(); ctx.arc(S.x, S.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const f of h.sf || []) { if (f.boom || f.t < 0) continue; const q = Math.min(1, f.t / f.dur), x = f.sx + (f.tx - f.sx) * q, y = f.sy + (f.ty - f.sy) * q * q; const g = ctx.createRadialGradient(x, y, 1, x, y, 16); g.addColorStop(0, 'rgba(255,250,200,.95)'); g.addColorStop(.4, 'rgba(255,180,60,.7)'); g.addColorStop(1, 'rgba(255,100,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); }
    for (const b of h.fb || []) { const g = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, 14); g.addColorStop(0, 'rgba(255,250,210,.95)'); g.addColorStop(.45, 'rgba(255,190,70,.7)'); g.addColorStop(1, 'rgba(255,100,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 14, 0, Math.PI * 2); ctx.fill(); }
    // the little sun
    const sk0 = h.sunK === undefined ? 1 : h.sunK, sk = sk0 * sk0 * (3 - 2 * sk0), R = (9 + (h.noon ? 6 : 0)) * sk * (1 + .9 * (h.sunBig || 0));
    if (R > .5 && h.sx !== undefined && h.state !== 'dead' && !h.sunGone) { const x = h.sx, y = h.sy, tt = time; const gl = ctx.createRadialGradient(x, y, R * .4, x, y, R * 3.6); gl.addColorStop(0, `rgba(255,220,120,${.55 * sk})`); gl.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, R * 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(x, y); ctx.rotate(tt * .9); ctx.fillStyle = 'rgba(255,210,100,.6)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(-R * .22, -R * 1.05); ctx.lineTo(0, -R * (1.7 + .25 * Math.sin(tt * 6 + i))); ctx.lineTo(R * .22, -R * 1.05); ctx.fill(); } ctx.restore();
      ctx.globalCompositeOperation = 'source-over'; const co = ctx.createRadialGradient(x - R * .25, y - R * .25, 1, x, y, R); co.addColorStop(0, '#fffbe0'); co.addColorStop(.55, '#ffd25a'); co.addColorStop(1, '#ff9a2a'); ctx.fillStyle = co; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,240,180,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, R * 1.25, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }
  function drawFrost(h, k, a) { // frost spreading from her over the whole floor of the arena
    const e = 1 - Math.pow(1 - k, 3), R = 430 * e; ctx.save(); ctx.beginPath(); ctx.rect(1 * TILE, 1 * TILE, 32 * TILE, 12 * TILE); ctx.clip();
    ctx.save(); ctx.translate(h.x, h.y + 8); ctx.scale(1, .5); ctx.fillStyle = `rgba(185,222,255,${.4 * a})`; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(235,246,255,${.85 * a})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = `rgba(240,250,255,${.6 * a})`; ctx.lineWidth = 1.4; for (let i = 0; i < 26; i++) { const ang = i / 26 * Math.PI * 2 + hash(i, 9) * .2, r1 = R * (.25 + hash(i, 10) * .5); ctx.beginPath(); ctx.moveTo(Math.cos(ang) * 30, Math.sin(ang) * 30); ctx.lineTo(Math.cos(ang + .05) * r1, Math.sin(ang + .05) * r1); ctx.stroke(); } /* cracks of ice running outward */
    ctx.fillStyle = `rgba(215,238,255,${.8 * a})`; for (let i = 0; i < 46; i++) { const ang = i / 46 * Math.PI * 2, len = (16 + (i % 4) * 9) * e; ctx.save(); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(R - 4, -5); ctx.lineTo(R + len, 0); ctx.lineTo(R - 4, 5); ctx.closePath(); ctx.fill(); ctx.restore(); } ctx.restore();
    ctx.fillStyle = `rgba(245,252,255,${.7 * a})`; for (let i = 0; i < 90; i++) { const ang = hash(i, 21) * Math.PI * 2, r = Math.sqrt(hash(i, 22)) * R * .95, x = h.x + Math.cos(ang) * r, y = h.y + 8 + Math.sin(ang) * r * .5, q = .6 + .4 * Math.sin(performance.now() / 300 + i); ctx.fillRect(x - 3 * q, y - .6, 6 * q, 1.2); ctx.fillRect(x - .6, y - 3 * q, 1.2, 6 * q); } /* sparkling ice crystals */
    ctx.restore();
  }
  function drawColdEntry() { // frost spreading over the floor and a snowstorm
    const c = cine; if (!c || !c.coldIn) return; const h = c.coldIn, V = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE }, t = c.t, k = Math.max(0, Math.min(1, (t - .1) / 2.1)), a = Math.min(1, t * 2, (3.5 - t) * 2);
    drawFrost(h, k, a);
    ctx.save(); ctx.fillStyle = `rgba(235,246,255,${.55 * a})`; for (let i = 0; i < 70; i++) { const sx = V.x + ((hash(i, 3) * V.w + t * (220 + hash(i, 4) * 160)) % (V.w + 60)) - 30, sy = V.y + ((hash(i, 5) * V.h + t * (90 + hash(i, 6) * 80)) % V.h); ctx.fillRect(sx, sy, 2.5, 2.5); ctx.fillRect(sx - 4, sy + 1, 4, 1); } ctx.restore();
  }
  function drawDivineEntry() { // columns of light, one for each god
    const c = cine; if (!c || !c.divineIn) return; const V = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE }, ST = c.divStart || .5; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    c.divineIn.forEach((h, i) => { const t0 = ST - .4 + i * .4, q = (c.t - t0) / 1.9; if (q < 0 || q > 1) return; const col = (c.divCols && c.divCols[i]) || ['255,220,120', '255,248,210', '255,230,150'], a = Math.min(1, q * 5, (1 - q) * 3), w = 30 * (.75 + .25 * Math.sin(c.t * 20)), g = ctx.createLinearGradient(h.x - w, 0, h.x + w, 0); g.addColorStop(0, `rgba(${col[0]},0)`); g.addColorStop(.5, `rgba(${col[1]},${.6 * a})`); g.addColorStop(1, `rgba(${col[0]},0)`); ctx.fillStyle = g; ctx.fillRect(h.x - w, V.y - 20, w * 2, h.y - V.y + 24);
      ctx.save(); ctx.translate(h.x, h.y + 10); ctx.scale(1, .5); ctx.strokeStyle = `rgba(${col[2]},${a})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 34 + 10 * Math.sin(c.t * 10), 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); });
    ctx.restore();
  }
