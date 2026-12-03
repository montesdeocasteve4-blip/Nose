  // ===================== The pirate ship and the Kraken =====================
  function updateCannon(h, dt, tg, dx, dy, dist) {
    h.vx = h.vy = 0;
    if (!tg) return;
    h.aim = Math.atan2(dy, dx);
    if (h.state === 'walk' && h.cd <= 0 && dist < 380) { h.state = 'aim'; h.st = 0; }
    if (h.state === 'aim') {
      if (Math.random() < .5) sparks.push({ x: h.x - Math.cos(h.aim) * 10, y: h.y - 12, vx: 0, vy: -30, life: 0, max: .3, col: [255, 200, 80] }); // the fuse
      if (h.st > 1) {
        const mx = h.x + Math.cos(h.aim) * 16, my = h.y - 4 + Math.sin(h.aim) * 10;
        arrows.push({ x: mx, y: my, vx: Math.cos(h.aim) * 200, vy: Math.sin(h.aim) * 200, life: 0, dmg: h.dmg * buffMul(h), ball: true, cannon: true });
        for (let k = 0; k < 8; k++) smoke.push({ x: mx, y: my, vx: Math.cos(h.aim) * 40 + (Math.random() - .5) * 30, vy: -20 + (Math.random() - .5) * 20, life: 0, max: .9, size: 6 });
        vfx.push({ kind: 'flash', x: mx, y: my, t: 0, max: .2, r: 30, col: '255,200,90' }); shake = Math.max(shake, .15); sfx('hit');
        h.state = 'recover'; h.st = 0; h.cd = 2.8; h.kick = .25;
      }
    } else if (h.state === 'recover' && h.st > .5) { h.state = 'walk'; h.st = 0; }
    h.kick = Math.max(0, (h.kick || 0) - dt);
  }
  function updateBrute(h, dt, tg, dx, dy, dist) { // a wide, long cleave with his huge cutlass
    h.cdCleave = Math.max(0, (h.cdCleave || 0) - dt);
    if (h.state === 'walk' && tg && h.cdCleave <= 0 && dist < 82) { h.state = 'cleaveWind'; h.st = 0; h.ca = Math.atan2(dy, dx); h.face = dx > 0 ? 1 : -1; }
    if (h.state === 'cleaveWind') {
      h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r);
      if (h.st > .65) {
        h.state = 'cleave'; h.st = 0;
        for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y, od = Math.hypot(ox, oy); let da = Math.atan2(oy, ox) - h.ca; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
          if (od < 80 && Math.abs(da) < 1.15) { const src = { x: h.x, y: h.y, dmg: h.dmg * 1.4 * buffMul(h) }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, ox, oy, 240, .12); } }
        vfx.push({ kind: 'crescent', x: h.x + Math.cos(h.ca) * 10, y: h.y - 4, face: Math.cos(h.ca) >= 0 ? 1 : -1, t: 0, max: .4, seed: Math.random() }); shake = Math.max(shake, .3); sfx('claw');
      }
      return true;
    }
    if (h.state === 'cleave') { h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r); if (h.st > .4) { h.state = 'walk'; h.st = 0; h.cdCleave = 4; } return true; }
    return false;
  }
  function drawPirate(h) {
    if (h.type === 'brute' && h.state === 'cleaveWind') { const k = Math.min(1, h.st / .65); ctx.fillStyle = `rgba(255,40,40,${.12 + k * .28})`; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.arc(h.x, h.y, 80, h.ca - 1.15, h.ca + 1.15); ctx.closePath(); ctx.fill(); } // where the cleave will land // striped sailors with cutlasses, a huge bellied brute, and the cannons
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4);
    if (h.type === 'cannon') {
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
      const a = h.aim !== undefined ? h.aim : 0, k = h.kick || 0;
      ctx.fillStyle = C('#6a4220'); ctx.fillRect(-11, -2, 22, 8); ctx.fillStyle = C('#3a2410'); ctx.beginPath(); ctx.arc(-7, 6, 4, 0, Math.PI * 2); ctx.arc(7, 6, 4, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(0, -3); ctx.rotate(a); ctx.translate(-k * 12, 0);
      ctx.fillStyle = C('#26262e'); ctx.beginPath(); ctx.roundRect(-8, -4.5, 24, 9, 4); ctx.fill(); ctx.fillStyle = C('#3e3e48'); ctx.fillRect(13, -5.5, 4, 11); ctx.fillStyle = '#0a0a0c'; ctx.beginPath(); ctx.arc(17, 0, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // the gunner behind it, with his torch
      const gx = -Math.cos(a) * 13, gy = -Math.sin(a) * 6 - 2;
      ctx.translate(gx, gy); ctx.scale(Math.cos(a) >= 0 ? 1 : -1, 1);
      ctx.fillStyle = '#2a2a30'; ctx.fillRect(-3, 2, 2.4, 5); ctx.fillRect(.6, 2, 2.4, 5);
      ctx.fillStyle = C('#e8e8e8'); ctx.fillRect(-4, -6, 8, 9); ctx.fillStyle = C('#2a5a9a'); for (let y = -5; y < 3; y += 3) ctx.fillRect(-4, y, 8, 1.4);
      ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(0, -9, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#c0302a'); ctx.fillRect(-3.8, -12.6, 7.6, 2.4);
      ctx.fillStyle = '#5a3a1a'; ctx.fillRect(4, -10, 1.4, 8); if (h.state === 'aim') { ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.arc(4.7, -11, 1.8, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    } else {
      const brute = h.type === 'brute', sc = brute ? 1.6 : 1.15;
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9 * sc, 6.5 * sc, 2.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
      ctx.scale(h.face * sc, sc);
      if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -6); }
      const step = Math.hypot(h.vx, h.vy) > 6 ? Math.sin(h.t * 12) * 2 : 0, stripe = ['#c0302a', '#2a5a9a', '#2a2a30'][h.look || 0];
      ctx.fillStyle = C('#2a2420'); ctx.fillRect(-3 + step, 3, 2.6, 6); ctx.fillRect(.6 - step, 3, 2.6, 6);
      if (brute) { // the big belly
        ctx.fillStyle = C('#e8e0d0'); ctx.beginPath(); ctx.ellipse(.5, -1, 7, 6.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C('#d8a880'); ctx.beginPath(); ctx.ellipse(2, 1, 4.5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#4a2a1a'); ctx.fillRect(-6.5, 3, 13.5, 2);
        ctx.fillStyle = C('#d8a880'); ctx.beginPath(); ctx.arc(.5, -9, 4.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C('#3a2414'); ctx.beginPath(); ctx.moveTo(-2, -7); ctx.quadraticCurveTo(1, -1, 4.5, -7); ctx.lineTo(4.5, -6); ctx.quadraticCurveTo(1, -3, -2, -6); ctx.fill(); // beard
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2, -10.2, 1, 1.2); ctx.fillStyle = C('#3a6a8a'); ctx.fillRect(-5.5, -1, 2, 3); // a tattoo
      } else {
        ctx.fillStyle = C('#f2f2f2'); ctx.beginPath(); ctx.roundRect(-4.5, -5, 9, 9, 2.5); ctx.fill();
        ctx.fillStyle = C(stripe); for (let y = -4; y < 4; y += 2.6) ctx.fillRect(-4.5, y, 9, 1.2);
        ctx.fillStyle = C('#4a2a1a'); ctx.fillRect(-4.5, 2.6, 9, 1.6);
        ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(.4, -9, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C(stripe === '#2a2a30' ? '#c0302a' : stripe); ctx.beginPath(); ctx.arc(.4, -10, 4.4, Math.PI, 0); ctx.fill(); ctx.fillRect(-5, -10.5, 2.4, 4); // bandana
        ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.2, -9.4, 1, 1.3);
        if (h.look === 1) { ctx.fillRect(1.4, -10.4, 3, 2.6); ctx.fillRect(-3, -10.6, 5, .6); } // eyepatch
        ctx.fillStyle = C('#5a3a1a'); ctx.fillRect(-.5, -6.4, 3.4, 1.2); // a scruffy moustache
      }
      // the cutlass
      const sw = h.state === 'cleaveWind' ? -2 : h.state === 'cleave' ? 1.3 : h.state === 'windup' ? -1.4 : h.state === 'swing' ? .9 : .3;
      ctx.save(); ctx.translate(3.5, -2); ctx.rotate(sw); ctx.fillStyle = C('#c89020'); ctx.fillRect(0, -1.5, 3, 3); ctx.fillStyle = C('#e0e6ee'); ctx.beginPath(); ctx.moveTo(3, -1.2); ctx.quadraticCurveTo(10, -3, brute ? 15 : 12, 0); ctx.lineTo(3, 1.2); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.restore();
      if (!dead && !h.icon) { const w = brute ? 30 : 22, k = Math.max(0, h.hp / h.maxHp), top = h.y - (brute ? 40 : 30); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, top, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, top + 1, w * k, 3); }
      if (!dead && h.state === 'windup' && !h.icon) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - (brute ? 46 : 36)); }
      return;
    }
    if (!dead && !h.icon) { const w = 22, k = Math.max(0, h.hp / h.maxHp); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - 26, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - 25, w * k, 3); }
  }
  // ---------- the Kraken ----------
  function spawnKraken(x, y, small) { // the head and its arms, each with its own life
    spawnHero('kraken', x, y); const h = heroes[heroes.length - 1];
    h.small = small; if (small) { h.hp = h.maxHp = 2520; h.r = 20; h.dmg = 30; }
    h.rise = small ? 1 : 0; h.lx = 0; h.ly = 0;
    const bases = small ? [[-1, -.3], [1.05, -.2], [0, .9]].map(([a, b]) => [x + a * 50, y + b * 26]) : [[61, 2.3], [69.6, 4.3], [62.5, 9.8], [68, 8.4]].map(([a, b]) => [a * TILE, b * TILE]);
    for (const [bx, by] of bases) {
      spawnHero('krakenArm', bx, by); const a = heroes[heroes.length - 1];
      Object.assign(a, { bx, by, head: h, reach: small ? 140 : 175, tipX: bx, tipY: by + (small ? (by < y ? -1 : 1) : (by < 5 * TILE ? 1 : -1)) * (small ? 50 : 75), small });
      if (small) { a.hp = a.maxHp = 520; a.r = 12; a.dmg = arena && arena.v2 ? 21 : 26; } // (the Boss Arena kraken hits a bit softer, like the others)
      h.arms.push(a);
    }
    return h;
  }
  const krakenPrey = () => arena || endless ? [] : heroes.filter(o => (o.type === 'pirate' || o.type === 'brute' || o.type === 'cannon') && o.state !== 'dead');
  function hitXY(h, x, y) { // where a hit lands on a foe: for the Kraken, anywhere on its huge head
    if (h.cmoB) return cmoHitXY(h, x, y);
    if (h.hitFn) return h.hitFn(h, x, y); // (a boss with its own shape: the Leviathan's head and neck)
    if (h.type === 'olyGate') { const yc = Math.max(OLY_Y0, Math.min(OLY_Y1, y)); return [OLY_GX + olySk(yc), yc]; } // the gate: anywhere along its bars
    if (h.type !== 'kraken' || h.icon) return [h.x, h.y];
    const sc = h.small ? .42 : 1.02, cx = h.ox || h.x, cy = (h.oy || h.y) - 92 * sc, rx = 112 * sc, ry = 118 * sc, nx = (x - cx) / rx, ny = (y - cy) / ry, L = Math.hypot(nx, ny);
    return L <= 1 ? [x, y] : [cx + nx / L * rx, cy + ny / L * ry];
  }
  function krakenHit(src, x, y, rad, dmg, knock) {
    for (const o of krakenPrey()) if (Math.hypot(o.x - x, o.y - y) < rad) { o.hp -= dmg; o.hurtFlash = .25; if (!o.anchored) { o.vx += (o.x - x) * 4; o.vy += (o.y - y) * 4; } if (o.hp <= 0) killHero(o); }
    for (const o of flechaEnemies()) if (Math.hypot(o.x - x, o.y - y) < rad) {
      const s2 = { x: src.x, y: src.y, dmg: dmg * buffMul(src) };
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon(s2); } else hurtMinion(o, s2);
      if (knock) nudge(o, o.x - x || 1, o.y - y, knock, .12);
    }
  }
  function updateKrakenArm(h, dt, tg) {
    h.cdA -= dt; h.vx = h.vy = 0;
    const up = h.small ? (h.by < h.head.y ? -1 : 1) : (h.by < 5 * TILE ? 1 : -1); // toward the deck (or away from the pool)
    const idleTip = () => [h.bx + Math.sin(h.t * 1.3 + h.bx) * h.reach * .35, h.by + up * h.reach * (.5 + Math.sin(h.t * .9 + h.by) * .12)];
    if (h.state === 'idle' || h.state === 'walk') {
      h.state = 'idle';
      const [ix, iy] = idleTip(); h.tipX += (ix - h.tipX) * Math.min(1, dt * 3); h.tipY += (iy - h.tipY) * Math.min(1, dt * 3);
      let prey = tg; for (const o of krakenPrey()) if (!prey || Math.hypot(o.x - h.bx, o.y - h.by) < Math.hypot(prey.x - h.bx, prey.y - h.by)) prey = o; // it grabs at whatever is closest, pirates too
      if (prey && h.cdA <= 0 && Math.hypot(prey.x - h.bx, prey.y - h.by) < h.reach) { h.state = 'wind'; h.st = 0; h.tx = prey.x; h.ty = prey.y; h.prey = prey; }
    } else if (h.state === 'wind') { // the tip rises high above you
      const pr = h.prey && h.prey.state !== 'dead' ? h.prey : tg; if (pr && h.st < .4) { h.tx = pr.x; h.ty = pr.y; }
      h.tipX += (h.tx - h.tipX) * Math.min(1, dt * 6); h.tipY += (h.ty - 70 - h.tipY) * Math.min(1, dt * 6);
      if (h.st > .8) { // ...and lashes down
        h.state = 'slam'; h.st = 0; h.tipX = h.tx; h.tipY = h.ty;
        krakenHit(h, h.tx, h.ty, h.small ? 26 : 34, h.dmg, 220); shake = Math.max(shake, h.small ? .2 : .35);
        burst(h.tx, h.ty, 16, [150, 200, 255]); vfx.push({ kind: 'ripple', x: h.tx, y: h.ty, t: 0, max: .5, r: 60, col: '150,200,255' });
      }
    } else if (h.state === 'slam') { if (h.st > .45) { h.state = 'idle'; h.st = 0; h.cdA = 2.2 + Math.random() * 1.2; } }
    // it can be hit along its body
    h.x = h.bx + (h.tipX - h.bx) * .45; h.y = h.by + (h.tipY - h.by) * .45;
  }
  function updateKraken(h, dt, tg) {
    for (const k of ['cdSlam', 'cdUlt']) h[k] = Math.max(0, h[k] - dt);
    h.vx = h.vy = 0; h.rise = 1;
    if (h.small && tg && !cine && h.state !== 'dead') { const ax = tg.x - h.x, ay = tg.y - h.y, al = Math.hypot(ax, ay) || 1; if (al > 110) { const mx = ax / al * 14 * dt, my = ay / al * 14 * dt; // in the arena it creeps toward its rival, arms and all
        if (!solidAt(h.x + mx * 8, h.y + my * 8)) { h.x += mx; h.y += my; for (const a of h.arms || []) { a.bx += mx; a.by += my; a.x += mx; a.y += my; a.tipX += mx; a.tipY += my; } } } }
    if (tg) { const tx = Math.max(-1, Math.min(1, (tg.x - h.x) / 220)), ty = Math.max(-1, Math.min(1, (tg.y - (h.y - 40)) / 160)); h.lx += (tx - h.lx) * Math.min(1, dt * 1.6); h.ly += (ty - h.ly) * Math.min(1, dt * 1.6); } // its eyes slowly follow you
    const armsUp = h.arms.some(a => a.state !== 'dead');
    const guard = !h.small && armsUp && h.hp <= h.maxHp * .3 + .5;
    if (guard && !h.guard) { h.guard = true; shake = .5; say('🛡️ ¡El Kraken se protege! Derriba sus brazos para dañarlo', '#ffb04a', true); }
    if (!guard && h.guard) { h.guard = false; say('¡Su escudo cayó! ¡Ataca la cabeza!', '#ffd34a', true); }
    if (!armsUp && !h.exposed) { h.exposed = true; shake = .6; if (!arena) say('¡Cayeron sus brazos! ¡Ataca la cabeza!', '#ffd34a', true); }
    switch (h.state) {
      case 'idle': case 'walk':
        h.state = 'idle';
        if (!tg) break;
        if (h.cdUlt <= 0) { h.state = 'ultWind'; h.st = 0; if (!arena) say('👁️ ¡Los ojos del Kraken brillan!', '#ff5a7a', true); break; }
        if (h.cdSlam <= 0) { h.state = 'gWind'; h.st = 0; h.gx = tg.x; h.gy = tg.y; }
        break;
      case 'gWind': // the shadow of a giant tentacle over you
        if (tg && h.st < .7) { h.gx += (tg.x - h.gx) * Math.min(1, dt * 5); h.gy += (tg.y - h.gy) * Math.min(1, dt * 5); }
        if (h.st > 1.15) {
          h.state = 'gSlam'; h.st = 0; const R = h.small ? 44 : 60;
          krakenHit(h, h.gx, h.gy, R, h.dmg * 1.6, 300); shake = h.small ? .45 : .8; if (navigator.vibrate) navigator.vibrate(80);
          shocks.push({ x: h.gx, y: h.gy + 6, t: 0 }); burst(h.gx, h.gy, 30, [140, 110, 90]); splashes.push({ x: h.gx, y: h.gy + 4, t: 0, big: true });
          vfx.push({ kind: 'scar', x: h.gx, y: h.gy, face: 1, t: 0, max: 1.4 });
        }
        break;
      case 'gSlam': if (h.st > .7) { h.state = 'idle'; h.st = 0; h.cdSlam = h.exposed ? 4 : h.small ? 5 : 7; } break;
      case 'ultWind': if (h.st > 1.3) { // the ship goes under... or, in the arena, a whirlpool opens under its rival
          h.state = 'ult'; h.st = 0; h.tick = 0; shake = .6; sfx('portal');
          if (h.small) h.pool = { x: tg ? tg.x : h.x, y: tg ? tg.y : h.y, t: 0 };
          else if (city) city.flood = .01;
        }
        break;
      case 'ult':
        h.tick -= dt; shake = Math.max(shake, h.small ? .08 : .2);
        if (h.tick <= 0) {
          h.tick = .5;
          if (h.small) { if (h.pool) krakenHit(h, h.pool.x, h.pool.y, 62, h.dmg * .45, 0); }
          else { for (const o of flechaEnemies()) if (!(o === dragon && dragon.fly)) { const s2 = { x: o.x, y: o.y + 1, dmg: h.dmg * .32 }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(s2); } else hurtMinion(o, s2); } for (const o of krakenPrey()) { o.hp -= h.dmg * .32; o.hurtFlash = .2; if (o.hp <= 0) killHero(o); } }
        }
        if (h.pool) h.pool.t += dt;
        if (h.st > 3.6) { h.state = 'idle'; h.st = 0; h.cdUlt = h.exposed ? 12 : 16; h.pool = null; if (city) city.flood = -1; }
        break;
    }
  }
  function drawTentacle(bx, by, tx, ty, r0, t, wob, alpha, taper) { // a thick tapered crimson tentacle with pale suckers
    taper = taper === undefined ? .82 : taper;
    const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const cx = (bx + tx) / 2 + nx * wob, cy = (by + ty) / 2 + ny * wob - L * .15;
    const P = []; for (let i = 0; i <= 18; i++) { const k = i / 18, u = 1 - k; P.push([u * u * bx + 2 * u * k * cx + k * k * tx, u * u * by + 2 * u * k * cy + k * k * ty, r0 * (1 - k * taper)]); }
    ctx.save(); ctx.globalAlpha *= alpha;
    for (const [x, y, r] of P) { ctx.fillStyle = '#05080a'; ctx.beginPath(); ctx.arc(x, y, r + 1.8, 0, Math.PI * 2); ctx.fill(); }
    for (const [x, y, r] of P) { const g = ctx.createRadialGradient(x - r * .3, y - r * .4, 0, x, y, r); g.addColorStop(0, '#5a6e6a'); g.addColorStop(.6, '#26332f'); g.addColorStop(1, '#0c1414'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    for (let i = 2; i < P.length - 1; i += 2) { const [x, y, r] = P[i]; ctx.fillStyle = '#c8b8a4'; ctx.beginPath(); ctx.arc(x + nx * r * .45, y + ny * r * .45, r * .3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a4a42'; ctx.beginPath(); ctx.arc(x + nx * r * .45, y + ny * r * .45, r * .14, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = 'rgba(170,210,200,.3)'; ctx.lineWidth = Math.max(1, r0 * .12); ctx.beginPath(); P.forEach(([x, y, r], i) => { const X = x - nx * r * .45, Y = y - ny * r * .45; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke(); // a wet sheen
    ctx.restore();
  }
  function drawKrakenArm(h) {
    if (h.hidden) return;
    if (h.head && h.head.guard && h.state !== 'dead') { // the game points at the arms
      const p = .5 + Math.sin(h.t * 6) * .5; ctx.strokeStyle = `rgba(255,70,60,${.5 + p * .5})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(h.x, h.y + 6, 26 + p * 6, 11 + p * 3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('⚔️', h.x, h.y - 34 - p * 6);
    }
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, r0 = h.small ? 12 : 30;
    const a = dead ? Math.max(0, 1 - h.deadT / 1.4) : 1;
    // the water churning where it comes out
    ctx.fillStyle = `rgba(8,24,36,${.6 * a})`; ctx.beginPath(); ctx.ellipse(h.bx, h.by + 4, r0 * 1.8, r0 * .8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(200,235,255,${.5 * a})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(h.bx, h.by + 4, r0 * 1.8 + Math.sin(h.t * 4) * 2, r0 * .8, 0, 0, Math.PI * 2); ctx.stroke();
    const tx = dead ? h.bx + (h.tipX - h.bx) * a : h.tipX, ty = dead ? h.by + (h.tipY - h.by) * a : h.tipY;
    if (h.state === 'wind' && !dead) { ctx.fillStyle = 'rgba(255,40,60,.25)'; ctx.beginPath(); ctx.ellipse(h.tx, h.ty + 6, (h.small ? 26 : 34), (h.small ? 10 : 13), 0, 0, Math.PI * 2); ctx.fill(); }
    drawTentacle(h.bx, h.by, tx, ty, r0, h.t, Math.sin(h.t * 2.2 + h.bx) * (h.small ? 16 : 26), a);
    if (fl) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(h.x, h.y, r0 * 1.6, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    if (!dead && !h.icon && !h.small) { const w = 34, k = Math.max(0, h.hp / h.maxHp); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.bx - w / 2 - 1, h.by + 12, w + 2, 5); ctx.fillStyle = '#c03a4a'; ctx.fillRect(h.bx - w / 2, h.by + 13, w * k, 3); }
  }
  function drawDeckBreak(x, y, sc, t) {
    const W = 118 * sc, Hh = 30;
    // cracks running out across the deck
    ctx.strokeStyle = 'rgba(25,12,4,.85)'; ctx.lineCap = 'round';
    for (let k = 0; k < 12; k++) {
      const a = Math.PI * (k / 11) + .05 + Math.sin(k * 7) * .08; let px = x + Math.cos(a) * W * .9, py = y + 8 + Math.sin(a) * Hh * .9;
      ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(px, py);
      for (let j = 1; j <= 4; j++) { px += Math.cos(a) * 16 + Math.sin(k * 3 + j * 5) * 7; py += Math.sin(a) * 10 + Math.cos(k * 5 + j * 3) * 5; ctx.lineTo(px, py); if (j === 2) { ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a + .9) * 12, py + Math.sin(a + .9) * 8); ctx.moveTo(px, py); } }
      ctx.stroke();
    }
    // the broken hole: with the Kraken in it, its body fading into the shadow below; without it, the dark depths
    const K = city && city.kraken, body = K && (K.state !== 'dead' || K.deadT < 2.5) && (K.rise || 0) > .15;
    const hg = ctx.createRadialGradient(x, y + 2, 4, x, y + 8, W);
    if (body) { hg.addColorStop(0, '#3a4a46'); hg.addColorStop(.45, '#1a2422'); hg.addColorStop(.8, '#070b0b'); hg.addColorStop(1, '#010202'); }
    else { hg.addColorStop(0, '#0e2236'); hg.addColorStop(.6, '#050c16'); hg.addColorStop(1, '#010306'); }
    ctx.fillStyle = hg; ctx.beginPath();
    for (let k = 0; k <= 28; k++) { const a = k / 28 * Math.PI * 2, r = 1 + Math.sin(k * 2.7) * .12 + (k % 3 === 0 ? .1 : 0); ctx.lineTo(x + Math.cos(a) * W * r, y + 8 + Math.sin(a) * Hh * r); }
    ctx.closePath(); ctx.fill();
    if (body) { ctx.fillStyle = 'rgba(150,140,120,.35)'; for (const [ox, oy, r] of [[-40, 4, 4], [30, 12, 3.5], [-6, 16, 3], [60, 2, 3]]) { ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill(); } } // barnacles on the body down there
    // splintered plank ends sticking out of the rim
    for (let k = 0; k < 18; k++) {
      const a = k / 18 * Math.PI * 2 + Math.sin(k) * .1, ex = x + Math.cos(a) * W * 1.04, ey = y + 8 + Math.sin(a) * Hh * 1.04;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(a + Math.PI / 2 + Math.sin(k * 5) * .5);
      ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(3, -12 - (k % 3) * 4); ctx.lineTo(0, -8); ctx.lineTo(-2, -15 - (k % 2) * 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4a2a12'; ctx.fillRect(-5, -1, 10, 2); ctx.restore();
    }
    ctx.lineCap = 'butt';
  }
  function drawKraken(h) { // the colossal head: a crimson mantle, heavy brows and two huge eyes that follow you
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, t = h.t;
    const sc = h.icon ? 1 : h.small ? .42 : 1.02, glow = h.state === 'ultWind' || h.state === 'ult', rise = h.icon || h.rise === undefined ? 1 : h.rise;
    if (cine && cine.krakenIn === h) { const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
      for (const b of cine.bolts || []) if (b.t < .4) { ctx.strokeStyle = `rgba(235,245,255,${1 - b.t / .4})`; ctx.lineWidth = 3; ctx.beginPath(); let x = b.x, y = v.y; ctx.moveTo(x, y); while (y < h.y) { x += (Math.random() - .5) * 30; y += 18 + Math.random() * 16; ctx.lineTo(x, Math.min(y, h.y)); } ctx.stroke(); }
      if (cine.flash > 0) { ctx.fillStyle = `rgba(230,240,255,${cine.flash * .4})`; ctx.fillRect(v.x, v.y, v.w, v.h); } }
    if (h.pool) { const p = h.pool, k = Math.min(1, p.t * 3); ctx.save(); ctx.fillStyle = `rgba(20,60,120,${.5 * k})`; ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 62 * k, 26 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(200,235,255,${.6 * k})`; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, (20 + i * 16) * k, (8 + i * 6) * k, 0, t * (4 + i), t * (4 + i) + 4); ctx.stroke(); } ctx.restore(); }
    if (h.state === 'gWind' && !dead) { // the shadow of a giant tentacle, and the tentacle coming down
      const k = Math.min(1, h.st / 1.15), R = h.small ? 44 : 60;
      ctx.fillStyle = `rgba(80,0,20,${.2 + k * .35})`; ctx.beginPath(); ctx.ellipse(h.gx, h.gy + 6, R * (.5 + k * .5), R * .4 * (.5 + k * .5), 0, 0, Math.PI * 2); ctx.fill();
      drawTentacle((h.ox || h.x) + 40 * sc, (h.oy || h.y) - 50 * sc, h.gx, h.gy - 150 * (1 - k) - 40, h.small ? 18 : 42, t, 40, .95);
    }
    if (h.state === 'gSlam' && !dead) drawTentacle((h.ox || h.x) + 40 * sc, (h.oy || h.y) - 50 * sc, h.gx, h.gy, h.small ? 18 : 42, t, 30, Math.max(0, 1 - h.st / .7));
    const HX = h.ox || h.x, HY = h.oy || h.y;
    // in the arena: its pool (which can open up out of nothing), drawn before the head so the head sinks into it
    const pk = h.poolK === undefined ? 1 : h.poolK, pdie = dead ? Math.max(0, 1 - Math.max(0, h.deadT - 1.6) / 1.2) : 1;
    if (h.small && !h.icon && pk > 0) { ctx.save(); ctx.translate(HX, HY); ctx.scale(sc * pk * pdie, sc * pk * pdie); ctx.fillStyle = 'rgba(15,40,80,.8)'; ctx.beginPath(); ctx.ellipse(0, 6, 175, 68, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(200,235,255,.45)'; ctx.lineWidth = 4; for (const r of [175, 120]) { ctx.beginPath(); ctx.ellipse(0, 6, r + Math.sin(t * 3 + r) * 5, r * .39, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
    ctx.save(); ctx.translate(HX, HY);
    if (!h.small && !h.icon) { ctx.beginPath(); ctx.rect(-400, -600, 800, 600); ctx.ellipse(0, 8, 118 * sc, 30, 0, 0, Math.PI * 2); ctx.clip(); } // it rises up out of the hole (and fills it)
    if (h.small && !h.icon) { ctx.beginPath(); ctx.rect(-400, -600, 800, 600 + 6 * sc); ctx.ellipse(0, 6 * sc, 175 * sc * pk, 68 * sc * pk, 0, 0, Math.PI * 2); ctx.clip(); } // in the arena it rises from (and sinks into) its pool
    if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / (h.small ? 2.2 : 4)); ctx.translate(0, h.deadT * (h.small ? 60 : 55)); } // it sinks back down
    ctx.translate(0, (1 - rise) * (h.small ? 140 : 260));
    ctx.scale(sc, sc);
    ctx.translate(0, Math.sin(t * 1.4) * 4);
    if (!h.icon) { ctx.rotate(Math.sin(t * 1.1) * .05); ctx.translate(Math.sin(t * .8) * 5, 0); } // its head sways, slowly but visibly
    const F = c => fl ? '#fff' : c;
    // the mantle: a rotting grey-green dome, scarred and crusted with barnacles
    const g = ctx.createRadialGradient(-24, -120, 10, 0, -60, 135); g.addColorStop(0, F('#4a5c58')); g.addColorStop(.55, F('#1c2624')); g.addColorStop(1, F('#080c0c'));
    const bot = h.small || h.icon ? 0 : 34; // on the ship its body keeps going, down into the crack
    ctx.fillStyle = '#020404'; ctx.beginPath(); ctx.ellipse(0, -60, 100, 112, 0, Math.PI, 0); ctx.lineTo(100, 8 + bot); ctx.quadraticCurveTo(0, 28 + bot, -100, 8 + bot); ctx.closePath(); ctx.fill();
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -60, 96, 108, 0, Math.PI, 0); ctx.lineTo(96, 6 + bot); ctx.quadraticCurveTo(0, 24 + bot, -96, 6 + bot); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,195,185,.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-86, -40); ctx.bezierCurveTo(-96, -120, -54, -162, 0, -166); ctx.stroke(); // a cold, wet sheen
    ctx.strokeStyle = 'rgba(170,150,140,.35)'; ctx.lineWidth = 2.5; for (const [x0, y0, x1, y1] of [[-60, -150, -32, -110], [40, -158, 70, -118], [-86, -40, -60, -64], [62, -40, 86, -70]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); } // old scars
    ctx.strokeStyle = 'rgba(130,10,20,.5)'; ctx.lineWidth = 1.2; for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(sx * 40, -36); ctx.quadraticCurveTo(sx * (58 + k * 6), -56 - k * 10, sx * (72 + k * 7), -40 - k * 16); ctx.stroke(); } // veins
    for (const [x, y, r] of [[-62, -112, 6], [-55, -106, 4], [-68, -102, 3.5], [52, -138, 5], [58, -131, 3.5], [74, -54, 6], [67, -48, 4], [-12, -150, 4], [-6, -145, 3]]) { ctx.fillStyle = '#8a8a7e'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#2a2a24'; ctx.beginPath(); ctx.arc(x, y, r * .45, 0, Math.PI * 2); ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; // small extra eyes along the mantle, blinking
    for (const [x, y, ph] of [[-80, -70, 0], [80, -70, 1.3], [-46, -138, 2.1], [48, -142, 3.4], [0, -156, 4.4]]) { const a = Math.max(0, Math.sin(t * 1.4 + ph)); ctx.fillStyle = `rgba(255,60,30,${.25 + a * .6})`; ctx.beginPath(); ctx.ellipse(x, y, 4, 1.8 * a + .4, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    // two huge eyes that follow you
    const lx = (h.lx || 0) * 7, ly = (h.ly || 0) * 4;
    for (const sx of [-1, 1]) {
      const ex = sx * 44, ey = -20;
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(ex, ey, 28, 22, sx * .18, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const hg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 46); hg.addColorStop(0, 'rgba(255,150,40,.25)'); hg.addColorStop(1, 'rgba(255,60,10,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(ex, ey, 46, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const eg = ctx.createRadialGradient(ex + lx, ey + ly, 0, ex + lx, ey + ly, 22); eg.addColorStop(0, glow ? '#fff8c0' : '#ffe680'); eg.addColorStop(.6, glow ? '#ff8030' : '#e8b020'); eg.addColorStop(1, glow ? '#ff2a10' : '#8a5a10');
      ctx.fillStyle = eg; ctx.beginPath(); ctx.ellipse(ex, ey, 23, 17, sx * .18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(140,0,0,.5)'; ctx.lineWidth = 1; for (let k = 0; k < 5; k++) { const a = k * 1.25; ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 22, ey + Math.sin(a) * 15); ctx.lineTo(ex + Math.cos(a) * 13, ey + Math.sin(a) * 8); ctx.stroke(); }
      ctx.fillStyle = '#120204'; ctx.beginPath(); ctx.ellipse(ex + lx, ey + ly, glow ? 1.8 : 3.4, 14, 0, 0, Math.PI * 2); ctx.fill(); // a slit pupil, looking at you
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(ex - 8 + lx * .3, ey - 7, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = F('#141c1a'); ctx.beginPath(); ctx.ellipse(ex, ey - 15, 29, 9, sx * .2, Math.PI, 0); ctx.fill(); // a heavy lid
      if (glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 64); gg.addColorStop(0, 'rgba(255,90,40,.55)'); gg.addColorStop(1, 'rgba(255,40,20,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(ex, ey, 64, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    }
    if (!h.small && !h.icon) { const sg = ctx.createLinearGradient(0, 22, 0, 58); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = sg; ctx.fillRect(-100, 22, 200, 40); } // only the very bottom, deep in the crack, is in shadow
    if (h.guard && !dead) { // a shimmering shield of water: hit its arms!
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = .35 + Math.sin(t * 5) * .12;
      ctx.strokeStyle = `rgba(140,210,255,${a + .2})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -60, 110, 122, 0, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = `rgba(100,170,255,${a * .35})`; ctx.beginPath(); ctx.ellipse(0, -60, 110, 122, 0, Math.PI, 0); ctx.lineTo(110, 10); ctx.lineTo(-110, 10); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    if (h.small && !h.icon) { ctx.fillStyle = 'rgba(220,240,255,.75)'; for (let k = -5; k <= 5; k++) { const x = k * 19, y = 10 + Math.sin(t * 4 + k) * 3; ctx.beginPath(); ctx.ellipse(x, y, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill(); } } // foam around it, in its pool
    ctx.restore();
    if (rise < 1 && !h.small && Math.random() < .6) sparks.push({ x: HX + (Math.random() - .5) * 200, y: HY, vx: (Math.random() - .5) * 200, vy: -100 - Math.random() * 150, life: 0, max: .8, col: Math.random() < .5 ? [120, 80, 40] : [200, 235, 255] });
    if (glow && !dead && Math.random() < .4) sparks.push({ x: HX + (Math.random() - .5) * 120 * sc, y: HY - 100 * sc, vx: 0, vy: -40, life: 0, max: .6, col: [255, 70, 40] });
  }
  // ---------- the ship's story: the captain... and what lives under the ship ----------
  function updateKrakenScene(dt) {
    if (cine && cine.krakenIn) { // the arena: a pool opens up, thunder strikes, the Kraken rises
      const h = cine.krakenIn, c = cine; h.t += dt;
      h.poolK = Math.min(1, c.t / 1.1); if (Math.random() < .4 && c.t < 1.2) splashDrops(h.x + (Math.random() - .5) * 60 * h.poolK, h.y, 2, 120);
      c.bolts = c.bolts || []; c.flash = Math.max(0, (c.flash || 0) - dt * 3);
      for (const bt of [1.2, 1.7, 2.3]) if (c.t > bt && !c.bolts.some(b => b.at === bt)) { c.bolts.push({ at: bt, x: h.x + (Math.random() - .5) * 120, t: 0 }); c.flash = 1; shake = Math.max(shake, .4); sfx('brazier'); }
      for (const b of c.bolts) b.t += dt;
      if (c.t > 2.4) { h.rise = Math.min(1, (c.t - 2.4) / 1.2); shake = Math.max(shake, .25); if (Math.random() < .5) splashDrops(h.x + (Math.random() - .5) * 70, h.y, 2, 200); }
      if (h.rise >= 1 && !c.said) { c.said = true; for (const a of h.arms) a.hidden = false; shake = .7; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: -k * .15, max: 1, r: 200, col: '120,170,255' }); say('¡EL KRAKEN!', '#ff5a7a', true); }
      return;
    }
    if (!cine || !cine.kraken || !city || !city.captain) return;
    const C = city.captain, c = cine;
    // the captain: everything says HE is the final boss
    if (city.capTitle !== undefined) city.capTitle += dt;
    if (city.capDrain) city.capBar = Math.max(0, city.capBar - dt * 1.4);
    if (c.t > .3 && !c.k1) { c.k1 = true; city.capTitle = 0; city.capBar = 1; city.flash = 1; sfx('brazier'); C.say = 2.2; C.line = '¡Arrr! Nadie aborda mi barco y vive.'; shake = .5; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: C.x, y: C.y, t: -k * .15, max: 1, r: 140, col: '255,60,40' }); floatTxt(C.x - 50, C.y - 30, '¡CAPITÁN!'); floatTxt(C.x + 50, C.y - 40, '¡CAPITÁN!'); }
    if (c.t > 2.6 && !c.k2) { c.k2 = true; C.state = 'walk'; C.sword = true; C.say = 1.9; C.line = '¡Prepárate, lagartija!'; city.flash = 1; shake = .45; vfx.push({ kind: 'flash', x: C.x, y: C.y - 20, t: 0, max: .5, r: 90, col: '255,90,60' }); burst(C.x + C.face * 10, C.y - 20, 24, [255, 200, 120]); } // he draws his cutlass: lightning answers
    if (C.state === 'walk') { C.x -= 16 * dt; C.t += dt; }
    // ...until the whole ship shakes
    if (c.t > 4.6 && c.t < 7) shake = Math.max(shake, .35 + (c.t - 4.6) * .2);
    if (c.t > 4.6 && !c.k3) { c.k3 = true; C.state = 'idle'; sfx('portal'); if (navigator.vibrate) navigator.vibrate([90, 40, 160]); }
    if (c.t > 5.1 && !c.k4) { c.k4 = true; C.say = 1.6; C.line = '¿Q-qué...? ¿Qué es eso?'; C.face = 1; }
    // a tentacle comes out of the sea and takes the captain
    if (c.t > 6.2 && c.t < 8.4) c.grab = Math.min(1, (c.t - 6.2) / .6);
    if (c.t > 6.8 && !c.k6) { c.k6 = true; city.capDrain = true; C.state = 'grabbed'; C.say = 2; C.line = '¡¡NO!! ¡¡SUÉLTAME, BESTIA!!'; }
    if (C.state === 'grabbed') {
      const k = Math.min(1, (c.t - 6.8) / 1.5); C.x = 66 * TILE + k * .5 * TILE; C.y = 6 * TILE - Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * 3 * TILE - Math.max(0, k - .6) * 5 * TILE;
      if (k >= 1) { C.state = 'gone'; splashes.push({ x: 66.5 * TILE, y: 1.4 * TILE, t: 0, big: true }); shake = .6; }
    }
    // the sky goes black... and it bursts up through the deck
    if (c.t > 8.6) { city.storm = Math.max(city.storm || 0, Math.min(1, (c.t - 8.6) / 1.2)); const k = Math.min(1, (c.t - 8.6) / 1.4), e = k * k * (3 - 2 * k); c.x = 62 * TILE + e * 3.5 * TILE; c.y = 6 * TILE - e * 2.6 * TILE; }
    if (c.t > 9 && !c.k7) { city.flash = 1; c.k7 = true; shake = .5; }
    if (c.t > 9.6 && !c.k8) {
      c.k8 = true; city.kraken = spawnKraken(65.5 * TILE, 5.15 * TILE, false); city.kraken.ox = 65.5 * TILE; city.kraken.oy = 3.9 * TILE; city.crack = { x: 65.5 * TILE, y: 3.9 * TILE, sc: 1.02 }; city.spawned = true; shake = 1.2;
      for (let x = 62; x <= 68; x++) for (const y of [3, 4]) if (grid[y] && grid[y][x] === 0) { grid[y][x] = 1; city.holeCells = (city.holeCells || []).concat([[x, y]]); } // the hole can't be walked on
      for (let k = 0; k < 70; k++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, sp = 100 + Math.random() * 260; sparks.push({ x: 65.5 * TILE + (Math.random() - .5) * 120, y: 3.9 * TILE, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 1, col: Math.random() < .6 ? [120, 80, 40] : [200, 235, 255] }); }
      splashes.push({ x: 65.5 * TILE, y: 4 * TILE, t: 0, big: true });
      if (navigator.vibrate) navigator.vibrate([120, 60, 240]); sfx('brazier');
    }
    const K = city.kraken;
    if (K && K.rise < 1) { K.rise = Math.min(1, K.rise + dt / 1.6); K.t += dt; shake = Math.max(shake, .5); if (K.rise >= 1) { city.flash = 1; say('¡¡EL KRAKEN!!', '#ff3a2a', true); } }
  }
  function drawStorm(time) { // rain slanting across the view, and the lightning
    const k = city.storm || 0; if (k < .02) return;
    const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    ctx.strokeStyle = `rgba(190,210,230,${.35 * k})`; ctx.lineWidth = 1;
    ctx.beginPath(); for (let i = 0; i < 90 * k; i++) { const sx = v.x + ((i * 97 + time * 600) % (v.w + 60)) - 30, sy = v.y + ((i * 53 + time * 900 + i * i) % (v.h + 60)) - 30; ctx.moveTo(sx, sy); ctx.lineTo(sx - 5, sy + 16); } ctx.stroke();
    if (city.bolt) { const b = city.bolt; ctx.strokeStyle = `rgba(240,245,255,${1 - b.t / .35})`; ctx.lineWidth = 3; ctx.beginPath(); let x = b.x, y = v.y; ctx.moveTo(x, y); while (y < v.y + v.h * .45) { x += (Math.random() - .5) * 40; y += 20 + Math.random() * 20; ctx.lineTo(x, y); } ctx.stroke(); }
    if (city.flash > 0) { ctx.fillStyle = `rgba(230,240,255,${city.flash * .35})`; ctx.fillRect(v.x, v.y, v.w, v.h); }
  }
  function sayBubble(x, y, text, col) { // a speech bubble: long lines wrap, and it never leaves the screen
    ctx.font = 'bold 9px system-ui'; const words = text.split(' '), lines = []; let ln = '';
    for (const w of words) { if (ln && ctx.measureText(ln + ' ' + w).width > 130) { lines.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w; } lines.push(ln);
    const bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 10, bh = lines.length * 11 + 3;
    let bx = x - bw / 2, by = y - bh; if (view) { bx = Math.max(view.x + 4, Math.min(view.x + view.w - bw - 4, bx)); by = Math.max(view.y + 4, Math.min(view.y + view.h - bh - 4, by)); }
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 5); ctx.fill();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines.forEach((l, i) => ctx.fillText(l, bx + bw / 2, by + 7 + i * 11));
  }
  function drawCaptainScene(time) { // the captain, and the tentacle that takes him
    const C = city.captain, c = cine;
    if (c && c.kraken && C && c.t > .3 && c.t < 5.4 && C.state !== 'gone' && C.state !== 'grabbed') { // a dark red aura: he really looks like the final boss
      const p = .5 + Math.sin(time * 6) * .5; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(C.x, C.y - 12, 4, C.x, C.y - 12, 46 + p * 8); g.addColorStop(0, `rgba(255,50,30,${.35 + p * .15})`); g.addColorStop(1, 'rgba(120,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(C.x, C.y - 12, 54 + p * 8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = `rgba(255,60,40,${.4 + p * .3})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(C.x, C.y + 8, 22 + p * 6, 7 + p * 2, 0, 0, Math.PI * 2); ctx.stroke();
      if (Math.random() < .5) sparks.push({ x: C.x + (Math.random() - .5) * 30, y: C.y + 6, vx: (Math.random() - .5) * 10, vy: -40 - Math.random() * 30, life: 0, max: .8, col: [255, 90, 50] });
    }
    if (C && C.state === 'held' && city.kraken) { const K = city.kraken, a = Math.max(0, 1 - C.t0 / 3); drawTentacle((K.ox || K.x) + 70, (K.oy || K.y) + 14, C.x, C.y + 4, 24, time, 30 * Math.sin(time * 3), a); ctx.globalAlpha = a; }
    if (c && c.kraken && c.grab > 0 && C && C.state !== 'gone') { const tx = C.state === 'grabbed' ? C.x : 67 * TILE + (C.x - 67 * TILE) * c.grab, ty = C.state === 'grabbed' ? C.y + 4 : 1 * TILE + (C.y - 1 * TILE) * c.grab; drawTentacle(67.5 * TILE, -.5 * TILE, tx, ty, 22, time, 30 * Math.sin(time * 3), 1); }
    if (!C || C.state === 'gone') return;
    ctx.save(); ctx.translate(C.x, C.y); ctx.scale(C.face * 1.4, 1.4);
    if (C.state === 'grabbed' || C.state === 'held') ctx.rotate(Math.sin(time * 14) * .3);
    const step = C.state === 'walk' ? Math.sin(C.t * 6) : 0;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 7, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a2420'; ctx.fillRect(-3 + step * 1.5, 3, 2.6, 6); ctx.fillStyle = '#8a6a40'; ctx.fillRect(1 - step * 1.5, 3, 1.4, 6); // a peg leg
    ctx.fillStyle = '#a01e2a'; ctx.beginPath(); ctx.roundRect(-5.5, -6, 11, 11, 3); ctx.fill(); ctx.fillStyle = '#d4a020'; for (const y of [-3, 0, 3]) ctx.fillRect(1.6, y, 1.4, 1.4); ctx.fillRect(-5.5, 4, 11, 1.4);
    ctx.fillStyle = '#e8b88a'; ctx.beginPath(); ctx.arc(.5, -10, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-3.2, -9); ctx.quadraticCurveTo(.5, 0, 4.8, -9); ctx.lineTo(4, -7.6); ctx.quadraticCurveTo(.5, -3, -2.4, -7.6); ctx.closePath(); ctx.fill(); // black beard
    ctx.fillRect(1.6, -11.2, 1.2, 1.4);
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-9, -13); ctx.quadraticCurveTo(.5, -22, 10, -13); ctx.quadraticCurveTo(.5, -16, -9, -13); ctx.fill(); ctx.fillRect(-4.5, -18, 10, 5); // the big hat
    ctx.fillStyle = '#f2f2f2'; ctx.beginPath(); ctx.arc(.5, -16, 1.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#d4a020'; ctx.fillRect(-4.5, -13.6, 10, 1);
    ctx.fillStyle = '#c0c4cc'; ctx.beginPath(); ctx.arc(7.5, -1, 1.8, -1, 2.4); ctx.lineWidth = 1.4; ctx.strokeStyle = '#c0c4cc'; ctx.stroke(); // the hook
    if (C.sword && C.state !== 'grabbed') { ctx.save(); ctx.translate(-5, -2); ctx.rotate(-.9 + Math.sin(C.t * 4) * .15); ctx.fillStyle = '#d4a020'; ctx.fillRect(-1.5, -1.5, 3, 3); ctx.fillStyle = '#e0e6ee'; ctx.beginPath(); ctx.moveTo(-1, -1.2); ctx.quadraticCurveTo(-8, -4, -14, 0); ctx.lineTo(-1, 1.2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore();
    ctx.globalAlpha = 1;
    if (C.say > 0) sayBubble(C.x, C.y - 39, C.line, '#8a1a24');
  }
  function drawFlood(time) { // the Kraken drags the ship under: water over the whole deck
    if (!city.flood) return;
    if (city.flood > 0) city.flood = Math.min(1, city.flood + 1 / 60 / .6); else { city.flood = Math.min(0, city.flood + 1 / 60 / .8); if (city.flood > -.02) { city.flood = 0; return; } }
    const k = Math.abs(city.flood), v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    ctx.fillStyle = `rgba(30,90,170,${.42 * k})`; ctx.fillRect(v.x - 20, 2 * TILE - 6, v.w + 40, 8 * TILE + 8);
    ctx.strokeStyle = `rgba(210,240,255,${.6 * k})`; ctx.lineWidth = 2;
    for (let y = 2.5; y < 10; y += 1.2) { ctx.beginPath(); for (let x = v.x - 20; x < v.x + v.w + 20; x += 12) { const yy = y * TILE + Math.sin(x * .05 + time * 3 + y) * 4; if (x === v.x - 20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); } ctx.stroke(); }
  }
