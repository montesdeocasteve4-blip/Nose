  // ===================== The Ninja Village =====================
  let kunais = [];
  const ninjaHp = () => 55 + (wave - 1) * 9;
  function ninjaPuff(x, y, big) { // a smoke bomb
    for (let k = 0; k < (big ? 26 : 16); k++) smoke.push({ x: x + (Math.random() - .5) * (big ? 40 : 24), y: y - 6 + (Math.random() - .5) * 16, vx: (Math.random() - .5) * 70, vy: -10 - Math.random() * 30, life: 0, max: .9 + Math.random() * .5, size: big ? 9 : 7 });
    burst(x, y - 6, big ? 18 : 10, [210, 210, 220]);
  }
  function ninjaSpot(tg, rMin, rMax) { // a free place near the target, always inside the camera
    const v = view;
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, r = rMin + Math.random() * (rMax - rMin), x = tg.x + Math.cos(a) * r, y = tg.y + Math.sin(a) * r * .6;
      if (solidAt(x, y) || solidAt(x + 12, y) || solidAt(x - 12, y) || solidAt(x, y + 10) || solidAt(x, y - 10)) continue;
      if (v && (x < v.x + 24 || x > v.x + v.w - 24 || y < v.y + 40 || y > v.y + v.h - 40)) continue;
      return { x, y };
    }
    return null;
  }
  function ninjaStrike(h, range, dmg, knock) {
    const cx = h.x + h.face * 12;
    for (const o of flechaEnemies()) if (Math.hypot(o.x - cx, o.y - h.y) < range) {
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: dmg * buffMul(h) }); } else hurtMinion(o, { x: h.x, y: h.y, dmg: dmg * buffMul(h) });
      if (knock) nudge(o, o.x - h.x, o.y - h.y, knock, .12);
    }
  }
  function throwKunai(h, tg, boom, dmg, spread) {
    const sx = h.x + h.face * 8, sy = h.y - 8, a = Math.atan2(tg.y - 4 - sy, tg.x - sx) + (spread || 0);
    kunais.push({ x: sx, y: sy, vx: Math.cos(a) * 310, vy: Math.sin(a) * 310, t: 0, dmg, boom });
  }
  function kunaiBoom(k) {
    const r = k.boom === 2 ? 66 : 44, dmg = k.dmg * (k.boom === 2 ? 2.6 : 1.8);
    for (const o of flechaEnemies()) { const od = Math.hypot(o.x - k.x, o.y - k.y); if (od < r) {
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon({ x: k.x, y: k.y, dmg }); } else hurtMinion(o, { x: k.x, y: k.y, dmg });
      nudge(o, o.x - k.x, o.y - k.y, k.boom === 2 ? 240 : 170, .12);
    } }
    blasts.push({ x: k.x, y: k.y, t: 0 }); vfx.push({ kind: 'flash', x: k.x, y: k.y - 4, t: 0, max: .4, r: r + 10, col: '255,160,60' });
    burst(k.x, k.y, k.boom === 2 ? 30 : 18, [255, 170, 70]); shake = Math.max(shake, k.boom === 2 ? .45 : .25); sfx('hit');
  }
  function updateKunais(dt) {
    for (let i = kunais.length - 1; i >= 0; i--) {
      const k = kunais[i]; k.t += dt; k.x += k.vx * dt; k.y += k.vy * dt;
      if (k.boom && Math.random() < .6) sparks.push({ x: k.x - k.vx * .02, y: k.y - k.vy * .02, vx: 0, vy: -10, life: 0, max: .25, col: [255, 190, 80] });
      const hit = flechaEnemies().find(o => Math.hypot(o.x - k.x, o.y - 2 - k.y) < 12);
      if (hit) {
        if (k.boom) kunaiBoom(k);
        else if (hit === dragon) { if (dragon.inv <= 0) hurtDragon(k); }
        else hurtMinion(hit, k);
        kunais.splice(i, 1); continue;
      }
      if (solidAt(k.x, k.y) || k.t > 1.3) { if (k.boom) kunaiBoom(k); else sparks.push({ x: k.x, y: k.y, vx: 0, vy: -20, life: 0, max: .25, col: [220, 220, 230] }); kunais.splice(i, 1); }
    }
  }
  function drawKunais() {
    for (const k of kunais) {
      ctx.strokeStyle = 'rgba(220,230,255,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(k.x, k.y); ctx.lineTo(k.x - k.vx * .05, k.y - k.vy * .05); ctx.stroke();
      ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(Math.atan2(k.vy, k.vx));
      ctx.fillStyle = '#34343e'; ctx.fillRect(-7, -.8, 5, 1.6);
      ctx.strokeStyle = '#34343e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-8.6, 0, 1.6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#d0d8e4'; ctx.beginPath(); ctx.moveTo(-2, -2.3); ctx.lineTo(6, 0); ctx.lineTo(-2, 2.3); ctx.closePath(); ctx.fill();
      if (k.boom) { ctx.fillStyle = '#f2e8c8'; ctx.fillRect(-7.5, -3.4, 3.6, 6.8); ctx.fillStyle = '#c0302a'; ctx.fillRect(-7, -2.4, 2.6, .9); ctx.fillRect(-7, -.4, 2.6, .9); ctx.fillRect(-7, 1.6, 2.6, .9); if (k.boom === 2) { ctx.fillStyle = '#ffd34a'; ctx.fillRect(-7.5, -3.4, 3.6, 1); } }
      ctx.restore();
    }
  }
  function cornered(h) { let n = 0; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; if (solidAt(h.x + Math.cos(a) * 42, h.y + Math.sin(a) * 36)) n++; } return n >= 3; }
  function updateNinja(h, dt, tg, dx, dy, dist) {
    const elite = h.type === 'ninjaElite', boss = h.type === 'shinobi', real = boss && !h.fake && !h.clone;
    for (const k of ['cdKunai', 'cdSmoke', 'cdClone', 'cdUlt', 'pullT']) h[k] = Math.max(0, (h[k] || 0) - dt);
    if (h.trail) { h.trail.unshift({ x: h.x, y: h.y }); while (h.trail.length > (h.state === 'ult' ? 72 : 34)) h.trail.pop(); }
    if (h.state === 'ultWind') { // gathers blue energy that coils around him like a dragon
      h.vx *= .8; h.vy *= .8; if (tg) h.face = tg.x > h.x ? 1 : -1;
      if (Math.random() < .9) { const a = Math.random() * Math.PI * 2; sparks.push({ x: h.x + Math.cos(a) * 40, y: h.y - 12 + Math.sin(a) * 24, vx: -Math.cos(a) * 80, vy: -Math.sin(a) * 50, life: 0, max: .4, col: [90, 180, 255] }); }
      if (h.st > .9) { h.state = 'ult'; h.st = 0; h.ua = tg ? Math.atan2(tg.y - h.y, tg.x - h.x) : 0; h.uhit = new Map(); h.trail = []; shake = Math.max(shake, .7); sfx('brazier'); vfx.push({ kind: 'flash', x: h.x, y: h.y - 30, t: 0, max: .6, r: 140, col: '80,160,255' }); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: -k * .12, max: .8, r: 180, col: '90,170,255' }); }
      moveBody(h, dt, h.r); return;
    }
    if (h.state === 'ult') { // 4 seconds charging after you, wrapped in the Azure Dragon
      if (tg) { const want = Math.atan2(tg.y - h.y, tg.x - h.x); let da = want - h.ua; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; h.ua += Math.max(-2.4 * dt, Math.min(2.4 * dt, da)); }
      h.vx = Math.cos(h.ua) * 165; h.vy = Math.sin(h.ua) * 165; h.face = h.vx > 0 ? 1 : -1;
      const ox = h.x, oy = h.y; moveBody(h, dt, h.r);
      if (Math.hypot(h.x - ox, h.y - oy) < 165 * dt * .3) h.ua += Math.PI * .6; // bounces off walls
      for (const [o, t] of h.uhit) { if (t - dt <= 0) h.uhit.delete(o); else h.uhit.set(o, t - dt); }
      for (const o of flechaEnemies()) if (!h.uhit.has(o) && Math.hypot(o.x - h.x, o.y - h.y) < 32) {
        h.uhit.set(o, .5); const dmg = h.dmg * 1.3;
        if (o === dragon) { if (dragon.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg }); } else hurtMinion(o, { x: h.x, y: h.y, dmg });
        nudge(o, o.x - h.x, o.y - h.y, 240, .12); burst(o.x, o.y - 6, 10, [120, 200, 255]);
      }
      if (Math.random() < .7) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - 10 + (Math.random() - .5) * 20, vx: -h.vx * .2, vy: -h.vy * .2, life: 0, max: .5, col: [110, 190, 255] });
      shake = Math.max(shake, .12);
      if (h.st > 6) { h.state = 'recover'; h.st = -.6; h.cdUlt = 20; h.vx *= .2; h.vy *= .2; }
      return;
    }
    let tvx = 0, tvy = 0;
    if (h.state === 'draw') { // pulls out the big katana (in the arena, without a cinematic)
      h.vx *= .8; h.vy *= .8; h.drawK = Math.min(1, h.st / 1); h.immortal = .1; h.immHp = h.hp;
      if (h.st > 1.2) { h.state = 'walk'; h.st = 0; h.drawK = 1; }
      return;
    }
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    if (real && !h.katana && h.hp < h.maxHp * .3) { startKatana(h, tg); return; }
    switch (h.state) {
      case 'walk':
        if (real && h.cdUlt <= 0 && dist < 340) { h.state = 'ultWind'; h.st = 0; say('¡Danza del Dragón Azul!', '#6ac0ff', true); break; }
        if (real && h.cdClone <= 0 && !heroes.some(o => o.clone && o.master === h && o.state !== 'dead')) { h.state = 'cloneCast'; h.st = 0; break; }
        if (boss && h.cdSmoke <= 0 && dist < 70 && cornered(h)) { // cornered: a smoke bomb and a step to the side
          const px = -dy / dist, py = dx / dist; let moved = false;
          for (const sgn of Math.random() < .5 ? [1, -1] : [-1, 1]) { const nx = h.x + px * 110 * sgn, ny = h.y + py * 80 * sgn; if (!solidAt(nx, ny) && !solidAt(nx + 10, ny) && !solidAt(nx - 10, ny)) { ninjaPuff(h.x, h.y); h.x = nx; h.y = ny; ninjaPuff(h.x, h.y); moved = true; break; } }
          if (!moved) { const p = ninjaSpot(tg, 110, 170); if (p) { ninjaPuff(h.x, h.y); h.x = p.x; h.y = p.y; ninjaPuff(h.x, h.y); } }
          h.vx = h.vy = 0; h.cdSmoke = 3; h.state = 'recover'; h.st = .2; break;
        }
        if (elite && h.cdSmoke <= 0 && dist < 280) { // vanish, appear somewhere else in view, throw an exploding kunai
          ninjaPuff(h.x, h.y); const p = ninjaSpot(tg, 130, 210); if (p) { h.x = p.x; h.y = p.y; } ninjaPuff(h.x, h.y);
          h.vx = h.vy = 0; h.state = 'aim'; h.st = 0; h.boomNext = true; h.cdSmoke = 6 + Math.random() * 2; break;
        }
        if (h.katana) {
          if (dist < 130 && dist > 50 && h.cdKunai <= 0) { h.state = 'kwind'; h.st = 0; h.kdx = dx / dist; h.kdy = dy / dist; break; }
          if (dist > 46) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else { h.state = 'windup'; h.st = 0; }
          break;
        }
        if (h.ranged) { // keeps its distance and throws
          if (dist > 210) { tvx = dx / dist * h.speed * .8; tvy = dy / dist * h.speed * .8; } else if (dist < 110) { tvx = -dx / dist * h.speed * .8; tvy = -dy / dist * h.speed * .8; }
          if (h.cdKunai <= 0 && dist < 300) { h.state = 'aim'; h.st = 0; }
          break;
        }
        if (boss && h.cdKunai <= 0 && dist > 90 && dist < 300) { h.state = 'aim'; h.st = 0; break; }
        if (dist > 20) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else { h.state = 'windup'; h.st = 0; }
        break;
      case 'aim':
        h.vx *= .8; h.vy *= .8;
        if (h.st > .35) {
          if (boss) { // a fan of three; every fifth throw the middle one explodes, hard
            h.kn = (h.kn || 0) + 1; const big = real && h.kn % 5 === 0;
            for (const sp of [-.16, 0, .16]) throwKunai(h, tg, sp === 0 && big ? 2 : 0, h.dmg * .7, sp);
            if (big) say('¡Kunai explosivo!', '#ffb04a');
            h.cdKunai = 1.9;
          } else { throwKunai(h, tg, h.boomNext ? 1 : 0, h.dmg * (h.boomNext ? 1 : .8)); h.boomNext = false; h.cdKunai = h.ranged ? 1.7 : 3; }
          h.state = 'recover'; h.st = 0;
        }
        break;
      case 'windup':
        h.vx *= .6; h.vy *= .6;
        if (h.st > (h.katana ? .3 : .22)) {
          h.state = 'swing'; h.st = 0;
          ninjaStrike(h, h.katana ? 60 : 26, h.dmg * (h.katana ? 1.6 : 1), boss ? 260 : 110);
          if (h.katana) for (let k = -1; k <= 1; k++) vfx.push({ kind: 'thrust', x: h.x + h.face * 6, y: h.y - 10 + k * 8, a: (h.face > 0 ? 0 : Math.PI) + k * .3, len: 64, t: 0, max: .22 });
          sfx('claw');
        }
        break;
      case 'kwind': h.vx *= .7; h.vy *= .7; h.face = h.kdx > 0 ? 1 : -1; if (h.st > .35) { h.state = 'kcharge'; h.st = 0; h.khit = new Set(); } break;
      case 'kcharge': { // charges through you with the katana
        h.vx = h.kdx * 330; h.vy = h.kdy * 330; moveBody(h, dt, h.r);
        if (Math.random() < .8) sparks.push({ x: h.x - h.kdx * 10, y: h.y - 8, vx: -h.kdx * 40, vy: 0, life: 0, max: .3, col: [255, 120, 140] });
        for (const o of flechaEnemies()) if (!h.khit.has(o) && Math.hypot(o.x - h.x, o.y - h.y) < 40) {
          h.khit.add(o); if (o === dragon) { if (dragon.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.6 }); } else hurtMinion(o, { x: h.x, y: h.y, dmg: h.dmg * 1.6 });
          nudge(o, o.x - h.x, o.y - h.y, 280, .12);
        }
        if (h.st > .38) { h.state = 'recover'; h.st = 0; h.cdKunai = 2.4; vfx.push({ kind: 'thrust', x: h.x, y: h.y - 10, a: h.kdx > 0 ? Math.PI : 0, len: 70, t: 0, max: .25 }); }
        return;
      }
      case 'cloneCast': // a puff of smoke, and there are two of him
        h.vx *= .7; h.vy *= .7;
        if (h.st > .5) {
          const p = ninjaSpot(tg, 90, 170) || { x: h.x, y: h.y + 30 };
          spawnHero('shinobi', p.x, p.y); const c = heroes[heroes.length - 1];
          Object.assign(c, { clone: true, boss: false, master: h, cdUlt: 1e9, hp: ninjaHp(), maxHp: ninjaHp(), dmg: h.dmg * .7, face: h.face, cdClone: 1e9, cdKunai: 1.5 });
          if (h.katana) Object.assign(c, { katana: true, drawK: 1, speed: 96 }); // same life as any clone, but with a katana
          if (arena) { c.team = h.team; c.inv = 0; }
          ninjaPuff(p.x, p.y, true); ninjaPuff(h.x, h.y);
          h.cdClone = 11; h.state = 'recover'; h.st = 0;
        }
        break;
      case 'swing': if (h.st > .2) { h.state = 'recover'; h.st = 0; } break;
      case 'recover': if (h.st > (boss ? .35 : .5)) { h.state = 'walk'; h.st = 0; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8);
    if (Math.abs(h.vx) > 8 && h.state === 'walk') h.face = h.vx > 0 ? 1 : -1;
    moveBody(h, dt, h.r);
  }
  function startKatana(h, tg) { // below 30%: away from you, out comes the katana
    h.katana = true; h.speed = 96;
    ninjaPuff(h.x, h.y, true); const p = ninjaSpot(tg, 170, 230); if (p) { h.x = p.x; h.y = p.y; } ninjaPuff(h.x, h.y, true);
    h.vx = h.vy = 0; h.face = tg.x > h.x ? 1 : -1; h.state = 'draw'; h.st = 0; h.drawK = 0;
    for (const c of heroes) if (c.clone && c.master === h && c.state !== 'dead') { c.katana = true; c.drawK = 1; c.speed = 96; ninjaPuff(c.x, c.y, true); } // his clones draw katanas too
    if (!arena) { cine = { t: 0, x: h.x, y: h.y, len: 2.2, katana: h }; say('El Maestro desenvaina su katana...', '#ff6a6a', true); }
  }
  function hoodOff(x, y) { for (let k = 0; k < 10; k++) sparks.push({ x: x + (Math.random() - .5) * 10, y: y - 26 - Math.random() * 6, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 40, life: 0, max: .6, col: [255, 140, 40] }); }
  function ninjaVanish(h) { // decoys and clones don't die: they puff away
    if (h.fake && city && city.map === 'ninja' && !city.phase2) { // the decoy stays on the ground a second... then it was never him
      city.phase2 = true; h.state = 'dead'; h.deadT = .5; h.hp = 0; h.decoyDown = true; h.vx = h.vy = 0;
      for (const o of heroes) if (o !== h && o.state !== 'dead' && NINJAS.has(o.type)) { ninjaPuff(o.x, o.y); o.state = 'dead'; o.deadT = 9; }
      kunais = [];
      cine = { t: 0, x: h.x, y: h.y, x0: h.x, y0: h.y, len: 6.9, ninjaB: true, decoy: h };
      return;
    }
    h.state = 'dead'; h.deadT = 9; h.hp = 0; ninjaPuff(h.x, h.y, true);
    if (h.clone && arena && h.master && h.master.state !== 'dead') { // in the arena he reappears behind his rival
      const m = h.master, foe = heroes.find(o => o.main && o.team && o.team !== m.team && o.state !== 'dead');
      if (!m.unhood) { m.unhood = true; m.pullT = .6; hoodOff(m.x, m.y); }
      if (foe) { const bx = foe.x - (foe.face || 1) * 38; if (!solidAt(bx, foe.y)) { ninjaPuff(m.x, m.y); m.x = bx; m.y = foe.y; ninjaPuff(m.x, m.y, true); m.face = foe.x > m.x ? 1 : -1; if (!['draw', 'kcharge'].includes(m.state)) { m.state = 'windup'; m.st = 0; } } }
    }
  }
  function updateNinjaScenes(dt) {
    if (!cine) return;
    if (cine.ninjaA && !cine.spawned && cine.t > .9) { // the "master" appears in the middle in a puff of smoke
      cine.spawned = true; city.spawned = true;
      ninjaPuff(cine.x, cine.y, true); shake = .4;
      spawnHero('shinobi', cine.x, cine.y); const h = heroes[heroes.length - 1];
      const dw = Math.max(5, topWave), dHp = 2 * (70 + (dw - 1) * 12); // as tough as two basic soldiers of the last wave you reached
      Object.assign(h, { fake: true, cdUlt: 1e9, hp: dHp, maxHp: dHp, dmg: 16, face: -1, cdClone: 1e9 });
      say('¡El Maestro de las Sombras!', '#c8a0ff', true);
    }
    if (cine.ninjaB && city && city.watch) { // the real one, sitting on his chair, just watching you
      const W = city.watch;
      if (cine.t > 1 && cine.decoy && !cine.poof) { cine.poof = true; ninjaPuff(cine.decoy.x, cine.decoy.y, true); cine.decoy.deadT = 9; cine.decoy.decoyDown = false; } // ...and vanishes in smoke
      if (cine.t > 1.3) { const k = Math.min(1, (cine.t - 1.3) / 2.2), e = k * k * (3 - 2 * k); cine.x = cine.x0 + (67 * TILE - cine.x0) * e; cine.y = cine.y0 + (5.6 * TILE - cine.y0) * e; } // the camera drifts slowly to the chair
      if (cine.t > 2.6 && !cine.lit) { cine.lit = true; W.lit = true; const t = torches.find(t => t.chair); if (t) t.lit = true; }
      if (cine.t > 3.3 && W.state === 'sit') W.state = 'stand';
      if (cine.t > 3.6 && !W.unhood) { W.unhood = true; W.pullT = .6; hoodOff(W.x, W.y); }
      W.pullT = Math.max(0, (W.pullT || 0) - 1 / 60);
      if (cine.t > 4.4 && !cine.l2) { cine.l2 = true; W.say = 1.4; W.line = 'Interesante.'; }
      if (cine.t > 5.8 && W.state === 'stand') { W.state = 'leap'; }
      if (W.state === 'leap') {
        const k = Math.min(1, (cine.t - 5.8) / .7);
        W.x = W.x0 + (W.lx - W.x0) * k; W.y = W.y0 + (W.ly - W.y0) * k; W.jumpH = Math.sin(k * Math.PI) * 44;
        if (k >= 1) {
          W.state = 'gone'; W.jumpH = 0; shake = .5; ninjaPuff(W.lx, W.ly, true);
          spawnHero('shinobi', W.lx, W.ly); city.real = heroes[heroes.length - 1]; city.real.face = -1; city.real.unhood = true;
          say('¡El verdadero Maestro de las Sombras!', '#ff6a6a', true);
        }
      }
    }
    if (cine.katana) { // the katana slides out of its sheath
      const h = cine.katana; h.t += 1 / 60; h.drawK = Math.min(1, cine.t / 1.6);
      if (cine.t > 1.7 && Math.random() < .5) sparks.push({ x: h.x + h.face * 20, y: h.y - 30, vx: (Math.random() - .5) * 40, vy: -30, life: 0, max: .4, col: [255, 230, 230] });
      if (cine.t > 2.1) { h.st = 9; h.state = 'walk'; h.drawK = 1; }
    }
  }
  function drawNinjaChair(time) {
    const W = city.watch, cx = 69.5 * TILE + 3, cy = 5.6 * TILE;
    // the chair: dark lacquered wood, a tall back with a red cushion
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, cy + 10, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1410'; ctx.fillRect(cx - 2, cy - 30, 14, 34); ctx.fillStyle = '#3a1c14'; ctx.fillRect(cx - 12, cy - 4, 22, 6); ctx.fillRect(cx - 12, cy + 2, 3, 8); ctx.fillRect(cx + 7, cy + 2, 3, 8);
    ctx.fillStyle = '#8a1a24'; ctx.fillRect(cx, cy - 26, 10, 22); ctx.fillStyle = '#c89020'; ctx.fillRect(cx - 3, cy - 32, 16, 3);
    if (W.state === 'sit' || W.state === 'stand' || W.state === 'leap') {
      const f = { type: 'shinobi', boss: true, x: W.x, y: W.y + (W.state === 'sit' ? -2 : 0), face: -1, t: W.t, st: 0, vx: 0, vy: 0, state: 'walk', hurtFlash: 0, deadT: 0, hp: 1, maxHp: 1, sit: W.state === 'sit', shade: !W.lit, jumpH: W.jumpH, unhood: W.unhood, pullT: W.pullT };
      drawNinja(f);
    }
    if (W.say > 0 && W.state !== 'gone') {
      ctx.font = 'bold 9px system-ui'; const bw = ctx.measureText(W.line).width + 10, bx = Math.min(W.x - bw / 2, COLS * TILE - bw - 4);
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.roundRect(bx, W.y - 52 - W.jumpH, bw, 13, 5); ctx.fill();
      ctx.fillStyle = '#5a1a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(W.line, bx + bw / 2, W.y - 45 - W.jumpH);
    }
  }
  function drawAzure(h, time) { // a colossal serpent dragon of blue light, like the ones of Chinese myth: fangs, burning eyes, mane, claws, lightning
    const tr = h.trail; if (!tr || tr.length < 4) return;
    const P = []; // the body follows his path, rising above him and coiling in waves
    for (let i = 0; i < tr.length; i++) {
      const p = tr[i], q = tr[Math.max(0, i - 1)], o = tr[Math.min(tr.length - 1, i + 1)], a = Math.atan2(q.y - o.y, q.x - o.x) || 0;
      const k = 1 - i / tr.length, wob = Math.sin(time * 6 - i * .28) * 14 * Math.min(1, i / 8);
      P.push({ x: p.x - Math.sin(a) * wob, y: p.y - 30 - Math.cos(a) * wob * .7 - Math.sin(i * .2 + time * 3) * 6, a, k, r: 4 + 13 * Math.pow(k, .6) });
    }
    ctx.save();
    // a cold glow under the whole body
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < P.length; i += 3) { const p = P[i]; ctx.fillStyle = `rgba(40,110,255,${.08 + .1 * p.k})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
    // shadow on the ground
    ctx.fillStyle = 'rgba(0,10,40,.18)'; for (let i = 0; i < P.length; i += 4) ctx.fillRect(tr[i].x - P[i].r, tr[i].y + 6, P[i].r * 2, 4);
    // legs with claws, along the body
    for (const li of [8, 22, 38, 54]) if (P[li]) {
      const p = P[li], a = p.a, sw = Math.sin(time * 10 + li) * .5;
      for (const side of [1, -1]) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a + side * (1.6 + sw));
        ctx.strokeStyle = '#123a9a'; ctx.lineWidth = p.r * .55; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(p.r * 1.3, 0); ctx.lineTo(p.r * 1.9, p.r * .5 * side); ctx.stroke();
        ctx.strokeStyle = '#e8f4ff'; ctx.lineWidth = 1.4; for (const c of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(p.r * 1.9, p.r * .5 * side); ctx.lineTo(p.r * 2.4, p.r * .5 * side + c * 3); ctx.stroke(); }
        ctx.restore();
      }
    }
    // dark outline, then the scales, the pale belly and the spikes along the back (tail first)
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; ctx.fillStyle = '#071640'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 1.6, 0, Math.PI * 2); ctx.fill(); }
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i], a = p.a, nx = -Math.sin(a), ny = Math.cos(a);
      if (i % 2 === 0) { ctx.fillStyle = '#0c2f8a'; ctx.beginPath(); ctx.moveTo(p.x - nx * p.r * .6 - Math.cos(a) * p.r * .6, p.y - ny * p.r * .6 - Math.sin(a) * p.r * .6); ctx.lineTo(p.x - nx * p.r * 1.9, p.y - ny * p.r * 1.9); ctx.lineTo(p.x - nx * p.r * .6 + Math.cos(a) * p.r * .6, p.y - ny * p.r * .6 + Math.sin(a) * p.r * .6); ctx.fill(); ctx.fillStyle = '#6ab8ff'; ctx.fillRect(p.x - nx * p.r * 1.5 - .6, p.y - ny * p.r * 1.5 - .6, 1.2, 1.2); }
      const g = ctx.createRadialGradient(p.x - nx * p.r * .3, p.y - ny * p.r * .3, 0, p.x, p.y, p.r);
      g.addColorStop(0, '#4aa0ff'); g.addColorStop(.7, '#1d5fd8'); g.addColorStop(1, '#0d3290');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(160,220,255,.55)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.arc(p.x - Math.cos(a) * p.r * .2, p.y - Math.sin(a) * p.r * .2, p.r * .7, a - 1, a + 1); ctx.stroke(); // scale
      ctx.fillStyle = 'rgba(190,235,255,.85)'; ctx.beginPath(); ctx.ellipse(p.x + nx * p.r * .55, p.y + ny * p.r * .55, p.r * .45, p.r * .3, a, 0, Math.PI * 2); ctx.fill(); // belly
    }
    { // a flame tuft at the end of the tail
      const t = P[P.length - 1]; ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 4; k++) { ctx.fillStyle = `rgba(90,180,255,${.4 - k * .08})`; ctx.beginPath(); ctx.arc(t.x - Math.cos(t.a) * (6 + k * 5), t.y - Math.sin(t.a) * (6 + k * 5) + Math.sin(time * 12 + k) * 3, 6 - k, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over';
    }
    // lightning crackling around it
    ctx.strokeStyle = 'rgba(200,235,255,.9)'; ctx.lineWidth = 1.3;
    for (let n = 0; n < 3; n++) { if (Math.random() < .45) continue; const p = P[Math.floor(Math.random() * P.length)]; let x = p.x, y = p.y; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.random() - .5) * 26; y += (Math.random() - .5) * 26; ctx.lineTo(x, y); } ctx.stroke(); }
    // the head: huge, jaws open, fangs, burning eyes, mane and antlers
    const H = P[0], a = Math.atan2(h.vy, h.vx), jaw = .35 + Math.max(0, Math.sin(time * 7)) * .35, left = Math.cos(a) < 0;
    ctx.translate(H.x + Math.cos(a) * 6, H.y + Math.sin(a) * 4); ctx.rotate(a); if (left) ctx.scale(1, -1); ctx.scale(1.9, 1.9);
    // mane flowing back
    for (let k = 0; k < 6; k++) { const w = Math.sin(time * 8 + k * 1.7) * 5, w2 = Math.cos(time * 6 + k) * 4; ctx.strokeStyle = k % 2 ? '#7ac4ff' : '#e0f4ff'; ctx.lineWidth = 2.6 - k * .25; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-3, -6 + k * 1.8); ctx.bezierCurveTo(-10, -12 + k * 2 + w, -18, -2 + k * 2 - w, -24 - k * 3, -8 + k * 3.5 + w2); ctx.stroke(); }
    // antlers
    ctx.strokeStyle = '#f2f8ff'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, -7); ctx.quadraticCurveTo(-6, -18, -17, -20); ctx.moveTo(-6, -15); ctx.lineTo(-5, -22); ctx.moveTo(-11, -18); ctx.lineTo(-12, -25);
    ctx.moveTo(6, -7); ctx.quadraticCurveTo(0, -16, -8, -24); ctx.moveTo(-3, -18); ctx.lineTo(1, -24); ctx.stroke();
    // lower jaw (opens and closes) with fangs and a red tongue
    ctx.save(); ctx.translate(2, 3); ctx.rotate(jaw);
    ctx.fillStyle = '#0d3290'; ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(18, 1); ctx.lineTo(17, 5); ctx.lineTo(-1, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b8e4ff'; ctx.fillRect(-1, 3.4, 18, 1.6);
    ctx.fillStyle = '#c0203a'; ctx.beginPath(); ctx.moveTo(2, 1); ctx.quadraticCurveTo(12, -1, 20, 2 + Math.sin(time * 14) * 2); ctx.lineTo(19, 3); ctx.quadraticCurveTo(11, 2, 2, 2.5); ctx.fill();
    ctx.fillStyle = '#ffffff'; for (const fx of [5, 9, 13, 16]) { ctx.beginPath(); ctx.moveTo(fx, 1); ctx.lineTo(fx + 1, -3.4); ctx.lineTo(fx + 2, 1); ctx.fill(); }
    ctx.restore();
    // skull and upper jaw
    const skull = (o) => { ctx.beginPath(); ctx.moveTo(-6 - o, 4 + o); ctx.quadraticCurveTo(-8 - o, -6, -2, -9 - o); ctx.quadraticCurveTo(6, -12 - o, 11, -7 - o); ctx.quadraticCurveTo(18, -5 - o, 23 + o, -2.5); ctx.quadraticCurveTo(25 + o, 1, 22.5 + o, 3 + o * .5); ctx.closePath(); ctx.fill(); };
    ctx.fillStyle = '#071640'; skull(1.2);
    const g = ctx.createLinearGradient(0, -9, 0, 4); g.addColorStop(0, '#4aa0ff'); g.addColorStop(1, '#1546b8');
    ctx.fillStyle = g; skull(0);
    ctx.strokeStyle = 'rgba(160,220,255,.6)'; ctx.lineWidth = .7; for (const sx of [-2, 2, 6]) { ctx.beginPath(); ctx.arc(sx, -4, 3, -1.2, 1.2); ctx.stroke(); } // scales on the cheek
    ctx.fillStyle = '#ffffff'; for (const fx of [7, 11, 15, 19]) { ctx.beginPath(); ctx.moveTo(fx, 2.6); ctx.lineTo(fx + 1, 7); ctx.lineTo(fx + 2, 2.4); ctx.fill(); } // upper fangs
    ctx.fillStyle = '#071640'; ctx.beginPath(); ctx.ellipse(20, -1.6, 1.4, .8, 0, 0, Math.PI * 2); ctx.fill(); // nostril
    ctx.fillStyle = '#0a2a7a'; ctx.beginPath(); ctx.moveTo(1, -9.5); ctx.lineTo(13, -5.5); ctx.lineTo(12, -4); ctx.lineTo(0, -6.5); ctx.closePath(); ctx.fill(); // an angry brow
    // the eye: burning red, a slit pupil
    ctx.globalCompositeOperation = 'lighter'; const eg = ctx.createRadialGradient(8, -4, 0, 8, -4, 7); eg.addColorStop(0, 'rgba(255,220,120,1)'); eg.addColorStop(.35, 'rgba(255,60,30,.9)'); eg.addColorStop(1, 'rgba(255,30,10,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(8, -4, 7, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#ffdf6a'; ctx.beginPath(); ctx.ellipse(8, -4, 2.6, 1.6, -.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#300'; ctx.fillRect(7.7, -5.4, .8, 2.8);
    // long whiskers and a beard
    const w = Math.sin(time * 7) * 4;
    ctx.strokeStyle = '#d8f2ff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(20, 0); ctx.bezierCurveTo(30, 6 + w, 22, 16 - w, 36, 20 + w); ctx.moveTo(19, 1); ctx.bezierCurveTo(24, -8 - w, 14, -16 + w, 30, -20 - w); ctx.stroke();
    ctx.fillStyle = 'rgba(200,235,255,.9)'; ctx.beginPath(); ctx.moveTo(4, 6); ctx.quadraticCurveTo(0, 14 + w * .5, -6, 16); ctx.quadraticCurveTo(-1, 10, -2, 5); ctx.fill();
    ctx.lineCap = 'butt';
    ctx.restore();
  }
  function drawNinja(h) { // masked, wrapped in dark cloth; they sprint with their arms straight back
    if (h.state === 'dead' && h.deadT > 5) return;
    if (h.state === 'ult') drawAzure(h, h.t);
    if (h.state === 'ultWind') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { const r = 34 - h.st * 22 + k * 8; ctx.strokeStyle = `rgba(90,180,255,${.25 + h.st * .5})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(h.x, h.y - 12, Math.max(4, r), Math.max(2, r * .6), h.t * 4 + k, 0, Math.PI * 1.4); ctx.stroke(); } ctx.restore(); }
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0;
    const boss = h.type === 'shinobi', elite = h.type === 'ninjaElite', sh = !!h.shade, sc = boss ? 1.5 : elite ? 1.32 : 1.22;
    const sp = Math.hypot(h.vx, h.vy), run = sp > 30 && !h.sit, naruto = run && !h.ranged && (h.state === 'walk' || h.state === 'kcharge');
    const C = c => fl ? '#fff' : sh ? '#0c0a12' : c;
    const suit = C(boss ? '#2a1420' : elite ? '#17171c' : '#2b3040'), wrap = C(boss ? '#1a0a12' : elite ? '#0e0e12' : '#1c2029'), skin = C('#f0c49a');
    const scarf = sh ? null : boss ? '#b01e2e' : elite ? '#c0302a' : null;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead && !h.decoyDown) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9 * sc, 6.5 * sc, 2.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, -(h.jumpH || 0));
    ctx.scale(h.face * sc, sc);
    if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -6); }
    const step = run ? Math.sin(h.t * 18) : 0, wv = Math.sin(h.t * 10);
    if (h.sit) { // legs crossed on the chair
      ctx.fillStyle = wrap; ctx.fillRect(-2, 1, 8, 2.8); ctx.fillRect(4, 1, 2.6, 7); ctx.fillRect(-1, 3, 7, 2.4);
    } else { ctx.fillStyle = wrap; ctx.fillRect(-3 + step * 2.6, 3, 2.6, 6); ctx.fillRect(.6 - step * 2.6, 3, 2.6, 6); ctx.fillStyle = C('#0a0a0e'); ctx.fillRect(-3.4 + step * 2.6, 8, 3.4, 1.6); ctx.fillRect(.2 - step * 2.6, 8, 3.4, 1.6); }
    ctx.save(); ctx.translate(0, 3); ctx.rotate(naruto ? .5 : run ? .15 : 0); ctx.translate(0, -3);
    if (scarf) { ctx.strokeStyle = scarf; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-1, -6); ctx.quadraticCurveTo(-8, -6 + wv * 2, -14 - (run ? 5 : 0), -3 - wv * 2 + (run ? -3 : 2)); ctx.stroke(); }
    if (boss && h.unhood) { // the hood lies on his shoulders
      ctx.fillStyle = suit; ctx.beginPath(); ctx.ellipse(-1.5, -5.4, 4.6, 2.4, -.2, 0, Math.PI * 2); ctx.fill();
    } else if (boss) { ctx.fillStyle = C('#e8e8ee'); ctx.beginPath(); ctx.moveTo(-3, -12); ctx.quadraticCurveTo(-10, -12 + wv, -12 - (run ? 3 : 0), -6 + wv * 1.5); ctx.quadraticCurveTo(-7, -9, -3, -8); ctx.closePath(); ctx.fill(); } // long white ponytail
    if (naruto) { // arms straight back, like in the movies
      ctx.strokeStyle = suit; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-1, -3); ctx.lineTo(-10, -1.5); ctx.moveTo(1, -2); ctx.lineTo(-9, 1.5); ctx.stroke();
      ctx.fillStyle = skin; ctx.fillRect(-11.5, -2.6, 2, 2); ctx.fillRect(-10.5, .6, 2, 2);
      if (!h.katana) { ctx.fillStyle = C('#c8d0dc'); ctx.fillRect(-13.5, -1.6, 3, 1); } // a reversed dagger in one hand
    }
    ctx.fillStyle = suit; ctx.beginPath(); ctx.roundRect(-4.2, -5, 8.4, 9, 3); ctx.fill();
    ctx.fillStyle = C(boss ? '#7a1a24' : elite ? '#5a1a1a' : '#55556a'); ctx.fillRect(-4.2, 1, 8.4, 1.5);
    ctx.strokeStyle = wrap; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-3, -4.5); ctx.lineTo(3, 0); ctx.moveTo(3, -4.5); ctx.lineTo(-1, -1.5); ctx.stroke();
    // head: hood, a strip of skin for the eyes, headband
    const bare = boss && h.unhood;
    if (bare) { // the hood is off: face, a cloth over the mouth, wild orange hair
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(.4, -9, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(.4, -9, 4.5, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = suit; ctx.fillRect(-4.5, -8.4, 10, 6); ctx.restore();
      ctx.fillStyle = C('#ff7a1a'); ctx.beginPath(); ctx.moveTo(-4.6, -8.6);
      for (const [x, y] of [[-7.4, -11], [-4.4, -11.4], [-6.2, -15], [-2.4, -13.2], [-2, -17.4], [.8, -13.8], [2.6, -17.2], [3.6, -13.2], [6.4, -15], [5, -11]]) ctx.lineTo(x, y);
      ctx.lineTo(4.9, -9.6); ctx.quadraticCurveTo(.4, -12.6, -4.6, -8.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C('#ffb050'); ctx.beginPath(); ctx.moveTo(-1.6, -13); ctx.lineTo(-2, -16.4); ctx.lineTo(-.2, -13.4); ctx.fill(); ctx.beginPath(); ctx.moveTo(2.2, -13.4); ctx.lineTo(2.6, -16.2); ctx.lineTo(3.4, -13.2); ctx.fill();
    } else {
    ctx.fillStyle = suit; ctx.beginPath(); ctx.arc(.4, -9, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = skin; ctx.fillRect(-.6, -10.6, 5.2, 2.3);
    }
    if (sh) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,60,60,${.7 + Math.sin(h.t * 3) * .3})`; ctx.fillRect(2.2, -10.2, 1.4, 1.2); ctx.fillRect(.2, -10.2, 1.2, 1.1); ctx.restore(); }
    else { ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.4, -10.1, 1, 1.3); ctx.fillRect(.4, -10.1, .9, 1.2); if (boss || elite) { ctx.fillRect(2, -10.9, 1.8, .5); } }
    ctx.fillStyle = C(boss ? '#b01e2e' : '#3a3a48'); ctx.fillRect(-4, bare ? -12.2 : -13, 8.6, 1.7); ctx.fillStyle = C('#b8c0cc'); ctx.fillRect(1.6, bare ? -12.5 : -13.3, 2.6, 2.2);
    ctx.strokeStyle = C(boss ? '#b01e2e' : '#3a3a48'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(-8 - wv, -10.5 + wv); ctx.moveTo(-4, -12); ctx.lineTo(-7.5 + wv, -9 - wv * .5); ctx.stroke();
    if (!naruto) { // the front arm, with its weapon
      const a = h.pullT > 0 ? -2.6 + h.pullT : h.sit ? -1.9 : h.state === 'draw' ? -2.2 : h.state === 'windup' || h.state === 'kwind' ? -1.3 : h.state === 'swing' || h.state === 'kcharge' ? .8 : h.state === 'aim' ? -.5 : .35;
      ctx.save(); ctx.translate(2.5, -3); ctx.rotate(a);
      ctx.fillStyle = suit; ctx.fillRect(-1, -1.2, 6.5, 2.4); ctx.fillStyle = skin; ctx.fillRect(5.2, -1.1, 2, 2.2);
      if (h.sit) {} // chin on his hand, watching
      else if (h.katana) { const L = 26 * (h.drawK === undefined ? 1 : h.drawK);
        ctx.fillStyle = C('#1a1a1a'); ctx.fillRect(4, -1, 5, 2); ctx.fillStyle = C('#c89020'); ctx.fillRect(8.6, -2.2, 1.4, 4.4);
        ctx.fillStyle = C('#e8eef4'); ctx.beginPath(); ctx.moveTo(10, -1); ctx.lineTo(10 + L, -1.8); ctx.lineTo(10 + L + 2, -.4); ctx.lineTo(10, 1); ctx.closePath(); ctx.fill();
        if (!sh) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(12, -1, L - 3, .5); }
      } else if (h.state === 'aim' || h.ranged) { ctx.fillStyle = C('#c8d0dc'); ctx.beginPath(); ctx.moveTo(7, -1.6); ctx.lineTo(12, 0); ctx.lineTo(7, 1.6); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = C('#3a2a1a'); ctx.fillRect(6.5, -.8, 2.4, 1.6); ctx.fillStyle = C('#d0d8e4'); ctx.beginPath(); ctx.moveTo(8.8, -1.2); ctx.lineTo(15, -.2); ctx.lineTo(8.8, 1); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
    if (h.katana && h.drawK < 1 && !sh) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,230,230,${.5 + Math.sin(h.t * 20) * .3})`; ctx.beginPath(); ctx.arc(8, -26 * h.drawK, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    ctx.restore(); ctx.restore();
    if (h.katana && !dead && !sh) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,60,80,${.35 + Math.sin(h.t * 8) * .15})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 16, 5, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    if (!dead && !sh && !boss && !h.icon) { const w = 22, k = Math.max(0, h.hp / h.maxHp), top = h.y - (elite ? 36 : 34); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, top, w + 2, 5); ctx.fillStyle = elite ? '#ff7a3a' : '#e8364f'; ctx.fillRect(h.x - w / 2, top + 1, w * k, 3); }
    if (!dead && h.state === 'windup' && !h.icon) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - (boss ? 46 : 39)); }
  }
