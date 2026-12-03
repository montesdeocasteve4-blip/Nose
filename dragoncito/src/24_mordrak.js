  // ===================== Mordrak, the Chained Terror =====================
  function beastHit(h, x, y, range, dmg, knock) {
    for (const o of flechaEnemies()) { const od = Math.hypot(o.x - x, o.y - y); if (od < range) {
      const src = { x: h.x, y: h.y, dmg: dmg * buffMul(h) };
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
      if (knock) nudge(o, o.x - h.x, o.y - h.y, knock, .12);
    } }
  }
  function updateBeast(h, dt, tg, dx, dy, dist) {
    for (const k of ['cdChain', 'cdPounce', 'cdRoar', 'cdSummon']) h[k] = Math.max(0, h[k] - dt);
    h.dizzyImm = Math.max(0, (h.dizzyImm || 0) - dt);
    if (h.dizzy > 0) { // dazed: staggers around in circles, open to attacks
      h.dizzy -= dt; h.jumpH = 0; h.state = 'walk'; h.st = 0;
      const a = h.t * 2.6; h.vx += (Math.cos(a) * 26 - h.vx) * Math.min(1, dt * 3); h.vy += (Math.sin(a) * 14 - h.vy) * Math.min(1, dt * 3);
      if (Math.abs(h.vx) > 4) h.face = h.vx > 0 ? 1 : -1;
      moveBody(h, dt, h.r); return;
    }
    if (!h.enraged && h.hp < h.maxHp * 0.4) { h.enraged = true; h.speed = 60; shake = .7; vfx.push({ kind: 'flash', x: h.x, y: h.y - 30, t: 0, max: .6, r: 110, col: '255,60,30' }); say('¡Mordrak rompe sus cadenas y enloquece!', '#ff5a3a', true); }
    const sp = h.enraged ? .7 : 1, foes = flechaEnemies();
    let tvx = 0, tvy = 0;
    if (Math.random() < .08) smoke.push({ x: h.x + h.face * 34, y: h.y - 34, vx: h.face * 15, vy: -12, life: 0, max: 1, size: 4 }); // breath steaming from its nostrils
    switch (h.state) {
      case 'walk':
        if (!tg) break;
        if (Math.abs(dx) > 3) h.face = dx > 0 ? 1 : -1;
        if (h.cdSummon <= 0) { h.state = 'summon'; h.st = 0; break; }
        if (h.cdRoar <= 0 && dist < 220) { h.state = 'roar'; h.st = 0; break; }
        if (h.cdChain <= 0 && (foes.filter(o => Math.hypot(o.x - h.x, o.y - h.y) < 110).length >= 2 || dist < 85)) { h.state = 'chainWind'; h.st = 0; break; }
        if (h.cdPounce <= 0 && dist > 90 && dist < 320) { h.state = 'pounceWind'; h.st = 0; h.px0 = h.x; h.py0 = h.y; h.px1 = tg.x; h.py1 = tg.y; break; }
        if (dist > 40) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else { h.state = 'swipeWind'; h.st = 0; }
        break;
      case 'swipeWind': if (h.st > .45 * sp) { // a huge claw swipe
        h.state = 'swipe'; h.st = 0; beastHit(h, h.x + h.face * 30, h.y - 4, 48, h.dmg, 260); shake = Math.max(shake, .3);
        for (let k = -1; k <= 1; k++) vfx.push({ kind: 'thrust', x: h.x + h.face * 6, y: h.y - 22 + k * 9, a: (h.face > 0 ? 0 : Math.PI) + k * .25 + .5 * h.face, len: 56, t: 0, max: .22 });
      } break;
      case 'swipe': if (h.st > .3 * sp) { h.state = 'recover'; h.st = 0; } break;
      case 'chainWind': if (h.st > .5) { h.state = 'chain'; h.st = 0; h.tick = 0; } break;
      case 'chain': // whirls its broken chains around itself
        h.tick -= dt;
        if (h.tick <= 0) { h.tick = .25; beastHit(h, h.x, h.y, 96, 18, 150); }
        if (h.st > 1.5) { h.state = 'recover'; h.st = 0; h.cdChain = 9; }
        break;
      case 'pounceWind': h.vx *= .8; h.vy *= .8; if (h.st > .5) { h.state = 'pounce'; h.st = 0; } break;
      case 'pounce': { // leaps onto its prey
        const k = Math.min(1, h.st / .55);
        const nx = h.px0 + (h.px1 - h.px0) * k, ny = h.py0 + (h.py1 - h.py0) * k;
        if (!solidAt(nx, ny)) { h.x = nx; h.y = ny; }
        h.jumpH = Math.sin(k * Math.PI) * 50; h.vx = h.vy = 0;
        if (k >= 1) { h.jumpH = 0; beastHit(h, h.x, h.y, 72, 45, 280); shocks.push({ x: h.x, y: h.y + 8, t: 0 }); shake = .55; burst(h.x, h.y + 6, 30, [120, 90, 80]); h.state = 'recover'; h.st = 0; h.cdPounce = h.enraged ? 5 : 7; }
        return;
      }
      case 'roar': // a roar of terror: your minions run away in fear
        if (h.st > .35 && !h.roared) {
          h.roared = true; shake = .6; sfx('brazier');
          for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: -k * .12, max: .9, r: 200, col: '255,80,60' });
          for (const m of [dragon, ...minions]) if (m && !m.dead && m.state !== 'dead' && Math.hypot(m.x - h.x, m.y - h.y) < 230) { if (m.team) { interrupt(m); m.frozen = Math.max(m.frozen || 0, m.boss ? .7 : 1.2); } else if (m !== dragon) m.fear = 1.6; }
        }
        if (h.st > 1.1) { h.state = 'recover'; h.st = 0; h.roared = false; h.cdRoar = h.enraged ? 9 : 13; }
        break;
      case 'summon': // drags out the little horrors of its dungeon (weak: they give you energy back)
        if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 80, y: h.y + 10, vx: 0, vy: -40, life: 0, max: .6, col: [90, 40, 120] });
        if (h.st > .9) {
          for (let k = 0; k < (h.enraged ? 4 : 3); k++) { const a = k / 3 * Math.PI * 2 + Math.random(), r = 50 + Math.random() * 20; let x = h.x + Math.cos(a) * r, y = h.y + Math.sin(a) * r * .6; if (solidAt(x, y)) { x = h.x; y = h.y + 20; } spawnHero('spawnling', x, y); burst(x, y - 6, 12, [80, 30, 110]); }
          h.state = 'recover'; h.st = 0; h.cdSummon = h.enraged ? 8 : 11;
        }
        break;
      case 'recover': if (h.st > .5 * sp) { h.state = 'walk'; h.st = 0; } break;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 6); h.vy += (tvy - h.vy) * Math.min(1, dt * 6);
    moveBody(h, dt, h.r);
  }
  function drawBeast(h) { // a hulking, chained horror: black-violet fur, ram horns, four burning eyes, a maw of fangs
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0;
    const moving = Math.hypot(h.vx, h.vy) > 8, stp = moving ? Math.sin(h.t * 6) : 0, br = Math.sin(h.t * 2.5) * .8;
    const open = ['roar', 'swipeWind', 'swipe', 'summon'].includes(h.state) ? (h.state === 'roar' ? 1 : .6) : .15 + Math.max(0, Math.sin(h.t * 1.3)) * .15;
    const F = c => fl ? '#fff' : c;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 10, 46, 11, 0, 0, Math.PI * 2); ctx.fill();
    if (h.state === 'chain') { // the chains whirling around it
      for (let k = 0; k < 2; k++) { const a0 = h.t * 14 + k * Math.PI;
        for (let i = 0; i < 14; i++) { const a = a0 + i * .1, r = 30 + i * 4.5; ctx.fillStyle = i % 2 ? '#7a7680' : '#5a5660'; ctx.beginPath(); ctx.ellipse(Math.cos(a) * r, Math.sin(a) * r * .45 - 6, 3.4, 2.2, a, 0, Math.PI * 2); ctx.fill(); } }
    }
    if (h.enraged && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -24, 10, 0, -24, 70); g.addColorStop(0, `rgba(255,60,30,${.2 + Math.sin(h.t * 10) * .08})`); g.addColorStop(1, 'rgba(255,40,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -24, 70, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    ctx.translate(0, -(h.jumpH || 0));
    ctx.scale(h.face * 2.3, 2.3);
    if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 1.5) * .5); ctx.translate(0, -6); }
    const crouch = h.state === 'pounceWind' ? 2.5 : 0;
    ctx.translate(0, crouch);
    // chain trailing from the near wrist
    ctx.fillStyle = '#5a5660';
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(9 - i * 3.4, 9.5 + Math.sin(h.t * 4 + i) * .4, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill(); }
    // far legs
    ctx.fillStyle = F('#1c1520'); ctx.fillRect(-11 - stp, 1, 4.5, 9); ctx.fillRect(5 + stp, 0, 4, 9);
    // the hunched body
    ctx.fillStyle = F('#2b2232'); ctx.beginPath(); ctx.ellipse(-2, -6 + br * .3, 14.5, 10.5, -.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = F('#3c3044'); ctx.beginPath(); ctx.ellipse(1, -1.5, 9, 5.5, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = F('#1d1622'); ctx.beginPath(); ctx.moveTo(-15, -6); // shaggy fur along the back
    for (let i = 0; i <= 8; i++) { const x = -15 + i * 2.9, y = -12 - Math.sin(i / 8 * Math.PI) * 6; ctx.lineTo(x, y - (i % 2 ? 3 : 0)); }
    ctx.lineTo(9, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = F('#d9cfba'); for (const [x, y] of [[-10, -15], [-5, -18.5], [0, -19.5], [5, -17]]) { ctx.beginPath(); ctx.moveTo(x - 1.6, y + 3); ctx.lineTo(x, y - 3); ctx.lineTo(x + 1.6, y + 3); ctx.closePath(); ctx.fill(); } // bone spikes
    // near legs
    ctx.fillStyle = F('#241c2a'); ctx.fillRect(-8 + stp, 1, 5, 10); ctx.fillStyle = F('#d9cfba'); ctx.fillRect(-8.5 + stp, 10, 1.4, 1.6); ctx.fillRect(-5.5 + stp, 10, 1.4, 1.6);
    // the near arm, long, knuckles to the ground, a broken shackle on the wrist
    const armA = h.state === 'swipeWind' ? -1.4 : h.state === 'swipe' ? .9 : -.25 - stp * .08;
    ctx.save(); ctx.translate(6, -8); ctx.rotate(armA);
    ctx.fillStyle = F('#2f2536'); ctx.beginPath(); ctx.roundRect(-2.5, -1, 5.5, 17, 2.5); ctx.fill();
    ctx.fillStyle = '#8a8690'; ctx.fillRect(-3, 11, 6.5, 2.6); ctx.fillStyle = '#5a5660'; ctx.fillRect(-3, 12.2, 6.5, .6);
    ctx.fillStyle = F('#e8e0cc'); for (const x of [-2, 0.4, 2.8]) { ctx.beginPath(); ctx.moveTo(x - .8, 16); ctx.quadraticCurveTo(x + 1.6, 18, x + .8, 20.5); ctx.lineTo(x + .6, 16); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // the head, low and forward
    ctx.save(); ctx.translate(13, -7 + br * .4); if (h.state === 'roar') ctx.rotate(Math.sin(h.t * 30) * .06);
    ctx.fillStyle = F('#2f2536'); ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 6.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = F('#3e3146'); ctx.beginPath(); ctx.ellipse(4.5, 1, 4.5, 3.6, 0, 0, Math.PI * 2); ctx.fill(); // snout
    // ram horns curling back
    ctx.strokeStyle = F('#cfc3a8'); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-2, -5); ctx.bezierCurveTo(-9, -12, -14, -4, -9, 0); ctx.bezierCurveTo(-6, 2, -5, -2, -7, -3); ctx.stroke();
    ctx.strokeStyle = 'rgba(90,80,60,.6)'; ctx.lineWidth = .6; for (let i = 0; i < 5; i++) { const a = -2.4 + i * .5; ctx.beginPath(); ctx.moveTo(-9 + Math.cos(a) * 3.6, -5 + Math.sin(a) * 3.6); ctx.lineTo(-9 + Math.cos(a) * 5, -5 + Math.sin(a) * 5); ctx.stroke(); }
    ctx.lineCap = 'butt';
    // the maw: jaw drops open, rows of fangs, drool
    const jaw = 1 + open * 4;
    ctx.fillStyle = '#4a0810'; ctx.beginPath(); ctx.moveTo(1, 2); ctx.lineTo(9.5, 1); ctx.lineTo(9, 2 + jaw); ctx.lineTo(1, 3 + jaw * .6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = F('#3a2c40'); ctx.beginPath(); ctx.moveTo(0, 3 + jaw * .6); ctx.lineTo(9.5, 2 + jaw); ctx.lineTo(8, 4.5 + jaw); ctx.lineTo(0, 5 + jaw * .6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2ead6';
    for (let i = 0; i < 4; i++) { const x = 2.2 + i * 2; ctx.beginPath(); ctx.moveTo(x, 1.6); ctx.lineTo(x + .7, 3.6 + (i === 3 ? 1 : 0)); ctx.lineTo(x + 1.4, 1.5); ctx.fill(); ctx.beginPath(); ctx.moveTo(x, 2.4 + jaw); ctx.lineTo(x + .7, .6 + jaw); ctx.lineTo(x + 1.4, 2.3 + jaw); ctx.fill(); }
    if (open > .3) { ctx.strokeStyle = 'rgba(220,230,210,.7)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(4, 3); ctx.quadraticCurveTo(4.6, 5 + jaw * .5, 4, 6 + jaw); ctx.stroke(); }
    ctx.fillStyle = '#120a14'; ctx.fillRect(7.5, -1.2, 1.4, 1); // nostril
    // four burning eyes
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [ex, ey, sz] of [[2.6, -3.2, 1.2], [5.6, -2.6, 1.1], [2, -1.2, .9], [4.8, -.7, .85]]) {
      const er = sz * (h.enraged ? 4.2 : 3.2), g = ctx.createRadialGradient(ex, ey, 0, ex, ey, er);
      g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.35, h.enraged ? 'rgba(255,60,30,.95)' : 'rgba(255,140,30,.9)'); g.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
    ctx.restore();
    if (h.dizzy > 0 && !dead) for (let k = 0; k < 4; k++) { const a = h.t * 5 + k * Math.PI / 2; ctx.fillStyle = '#ffd34a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('★', h.x + h.face * 26 + Math.cos(a) * 16, h.y - 46 + Math.sin(a) * 5); }
    if (h.state === 'roar' && !dead && Math.random() < .5) sparks.push({ x: h.x + h.face * 40, y: h.y - 28 - (h.jumpH || 0), vx: h.face * (60 + Math.random() * 80), vy: (Math.random() - .5) * 60, life: 0, max: .5, col: [255, 120, 60] });
  }
  function drawSpawnling(h) { // the little horrors from the dungeon: hunched, black, glowing eyes
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, stp = Math.hypot(h.vx, h.vy) > 8 ? Math.sin(h.t * 16) : 0;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 7, 7, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face, 1);
    ctx.fillStyle = fl ? '#fff' : '#1c1520'; ctx.fillRect(-4 + stp, 2, 2.2, 5); ctx.fillRect(1.5 - stp, 2, 2.2, 5);
    ctx.fillStyle = fl ? '#fff' : '#2b2232'; ctx.beginPath(); ctx.ellipse(0, -1, 6, 5, -.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(4, -4, 3.6, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9cfba'; ctx.beginPath(); ctx.moveTo(-2, -5.5); ctx.lineTo(-1, -9); ctx.lineTo(0, -5.5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1.5, -6.5); ctx.lineTo(2.6, -9.5); ctx.lineTo(3.5, -6.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ff9a2a'; ctx.fillRect(5, -5, 1.4, 1.2); ctx.fillRect(6.6, -4.4, 1.1, 1);
    ctx.fillStyle = '#f2ead6'; ctx.fillRect(5.4, -2.4, .8, 1.2); ctx.fillRect(6.6, -2.4, .8, 1.2);
    ctx.restore();
    if (!dead) { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 9, h.y - 17, 18, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - 8, h.y - 16, 16 * Math.max(0, h.hp / h.maxHp), 2); }
  }
