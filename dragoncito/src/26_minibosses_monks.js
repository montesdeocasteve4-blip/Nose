  // ---------- Elite goblin (mini-boss) ----------
  let shocks = [], blasts = [];
  function updateElite(h, dt) {
    const d = dragon;
    h.cdSlam = Math.max(0, h.cdSlam - dt); h.cdPunch = Math.max(0, h.cdPunch - dt); h.cdRoar = Math.max(0, h.cdRoar - dt);
    const foes = flechaEnemies();
    let near = null, nd = 1e9;
    for (const e of foes) { const ed = Math.hypot(e.x - h.x, e.y - h.y); if (ed < nd) { nd = ed; near = e; } }
    let tvx = 0, tvy = 0;
    const hit = (o, dmg, knock) => {
      if (o === d) { if (d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg }); } else hurtMinion(o, { x: h.x, y: h.y, dmg });
      if (knock) { const ax = o.x - h.x, ay = o.y - h.y, al = Math.hypot(ax, ay) || 1; o.vx = ax / al * knock; o.vy = ay / al * knock; if (o !== d) o.flung = 0.4; }
    };
    // always walking to your gold (a bit slower while attacking); nothing can push it back
    {
      // first to your chest; once it has your gold, off to the exit on the right
      const leaving = h.carryGold > 0;
      const gx = leaving ? (COLS - 1.6) * TILE : GOLD_X + 18, gy = leaving ? 4 * TILE : GOLD_Y;
      const ax = gx - h.x, ay = gy - h.y, al = Math.hypot(ax, ay) || 1;
      if (leaving && h.x > (COLS - 2) * TILE) {
        say(`¡El duende élite escapó con ${h.carryGold} de oro!`, '#ff6a5a', true);
        for (let k = 0; k < 10; k++) smoke.push({ x: h.x, y: h.y - 6, vx: (Math.random() - .5) * 40, vy: -20, life: 0, max: .8, size: 7 });
        h.carryGold = 0; h.state = 'dead'; h.deadT = 1.6; return;
      }
      if (!leaving && al < 26) {
        if (gold > 0) {
          say('¡El duende élite se lleva todo tu oro!', '#ff6a5a');
          h.carryGold += gold; gold = 0; chestOpen = 1.2;
        }
      } else {
        const k = h.state === 'walk' ? 1 : 0.6;
        tvx = ax / al * h.speed * k; tvy = ay / al * h.speed * k;
        if (h.state === 'walk' && Math.abs(ax) > 2) h.face = ax > 0 ? 1 : -1;
      }
    }
    switch (h.state) {
      case 'walk': {
        if (h.cdRoar <= 0) { h.state = 'roar'; h.st = 0; break; }
        if (h.cdSlam <= 0 && foes.some(e => Math.hypot(e.x - h.x, e.y - h.y) < 120)) { h.state = 'slam'; h.st = 0; break; }
        if (h.cdPunch <= 0 && near && nd < 34) { h.state = 'punch'; h.st = 0; h.face = near.x > h.x ? 1 : -1; break; }
        break;
      }
      case 'slam': // hits the ground: everyone nearby gets hurt, more the closer they are
        if (h.st > 0.8) {
          for (const e of foes) { const ed = Math.hypot(e.x - h.x, e.y - h.y); if (ed < 140) hit(e, 30 * (1 - ed / 140) + 4, 0); }
          shocks.push({ x: h.x, y: h.y + 6, t: 0 }); shake = .4;
          h.state = 'recover'; h.st = 0; h.cdSlam = 7;
        }
        break;
      case 'punch':
        if (h.st > 0.45) {
          if (near && Math.hypot(near.x - (h.x + h.face * 14), near.y - h.y) < 40) hit(near, h.dmg, 320);
          shake = Math.max(shake, .15);
          h.state = 'recover'; h.st = 0; h.cdPunch = 2.5;
        }
        break;
      case 'roar': // calls even more goblins
        if (Math.random() < .5) sparks.push({ x: h.x + h.face * 12, y: h.y - 22, vx: h.face * 80, vy: (Math.random() - .5) * 60, life: 0, max: .4, col: [180, 255, 120] });
        if (h.st > 0.9) {
          for (let k = 0; k < 4; k++) {
            const gx = Math.max(1.6 * TILE, Math.min((COLS - 1.6) * TILE, h.x + (Math.random() - .5) * 80)), gy = Math.max(1.9 * TILE, Math.min((FLOOR_ROWS() - 1.5) * TILE, h.y + (Math.random() - .5) * 60));
            spawnHero('goblin', gx, gy);
          }
          shake = .3; say('¡El duende élite ruge y llama a más duendes!');
          h.state = 'recover'; h.st = 0; h.cdRoar = 14;
        }
        break;
      case 'recover': if (h.st > 0.4) { h.state = 'walk'; h.st = 0; } break;
    }
    const slow = h.burn > 0 ? 0.8 : 1;
    h.vx = tvx * slow; h.vy = tvy * slow; // direct: knock-backs never move it
    moveBody(h, dt, h.r);
  }

  // ---------- Goblin raid ----------
  function updateGoblin(h, dt) {
    const d = dragon;
    let tvx = 0, tvy = 0;
    if (!h.carry && !h.looted) {
      // run for the chest
      const ax = GOLD_X - h.x, ay = GOLD_Y - h.y, al = Math.hypot(ax, ay) || 1;
      if (al < 16) {
        h.looted = true;
        if (gold > 0) { gold--; h.carry = true; h.stealT = 30; chestOpen = 0.8; }
      } else { tvx = ax / al * h.speed; tvy = ay / al * h.speed; }
    } else {
      // run around everywhere
      h.roamT -= dt;
      if (h.roamT <= 0 || Math.hypot(h.rx - h.x, h.ry - h.y) < 10) {
        h.roamT = 0.8 + Math.random() * 1.2;
        h.rx = (1.6 + Math.random() * (COLS - 3.2)) * TILE; h.ry = (1.8 + Math.random() * (ROWS - 3.6)) * TILE;
      }
      const ax = h.rx - h.x, ay = h.ry - h.y, al = Math.hypot(ax, ay) || 1;
      tvx = ax / al * h.speed; tvy = ay / al * h.speed;
    }
    // stab whatever gets too close
    if (h.cd <= 0) {
      if (!d.dead && d.inv <= 0 && Math.hypot(d.x - h.x, d.y - h.y) < 20) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg }); h.cd = 0.8; h.stab = .15; }
      else for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - h.x, m.y - h.y) < 18) { hurtMinion(m, h); h.cd = 0.8; h.stab = .15; break; }
    }
    h.stab = Math.max(0, (h.stab || 0) - dt);
    if (h.carry) {
      h.stealT -= dt;
      if (h.stealT <= 0) { // it got away with your coin
        h.carry = false; h.state = 'dead'; h.deadT = 1.6;
        for (let k = 0; k < 6; k++) smoke.push({ x: h.x, y: h.y - 4, vx: (Math.random() - .5) * 30, vy: -20, life: 0, max: .7, size: 4 });
        say('¡Un duende escapó con una moneda!');
        return;
      }
    }
    if (Math.abs(tvx) > 2) h.face = tvx > 0 ? 1 : -1;
    const slow = h.burn > 0 ? 0.6 : 1;
    h.vx += (tvx * slow - h.vx) * Math.min(1, dt * 10);
    h.vy += (tvy * slow - h.vy) * Math.min(1, dt * 10);
    moveBody(h, dt, h.r);
  }

  // ---------- Boss: El Señor de las Mareas (trident) ----------
  let puddles = [], splashes = [];
  function makePuddle(x, y, life, multi) {
    // never in the middle of a wall
    if (solidAt(x, y)) return;
    puddles.push({ x, y, t: 0, life, multi, next: 0.8, bite: 0 });
  }
  // ---------- Temple monks and the Shaolin master ----------
  function monkHit(h, x, y, range, dmg, knock) {
    for (const o of flechaEnemies()) if (Math.hypot(o.x - x, o.y - y) < range) {
      if (o === dragon) { if (dragon.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg }); } else hurtMinion(o, { x: h.x, y: h.y, dmg });
      if (knock) { const ax = o.x - h.x, ay = o.y - h.y, al = Math.hypot(ax, ay) || 1; o.vx += ax / al * knock; o.vy += ay / al * knock; }
    }
  }
  function nearestInView(h) {
    const v = view; let best = null, bd = 1e9;
    for (const o of flechaEnemies()) { if (v && (o.x < v.x || o.x > v.x + v.w || o.y < v.y || o.y > v.y + v.h)) continue; const od = Math.hypot(o.x - h.x, o.y - h.y); if (od < bd) { bd = od; best = o; } }
    return [best, bd];
  }
  function updateMonk(h, dt, tg, dx, dy, dist) {
    let tvx = 0, tvy = 0;
    const slow = h.burn > 0 ? 0.6 : 1;
    if (tg && Math.abs(dx) > 2 && !['jump', 'kick'].includes(h.state)) h.face = dx > 0 ? 1 : -1;
    if (h.type === 'monkAir') { // meditates and throws blasts of air from afar
      if ((h.state === 'sit' || h.state === 'walk') && tg && dist < 260 && h.cd <= 0) { h.state = 'aim'; h.st = 0; }
      if (h.state === 'aim' && h.st > 0.6) {
        if (tg) arrows.push({ x: h.x + h.face * 8, y: h.y - 6, vx: dx / dist * 200, vy: dy / dist * 200, life: 0, dmg: h.dmg * buffMul(h), ball: true, air: true });
        h.state = 'recover'; h.st = 0; h.cd = 2.2;
      }
      if (h.state === 'recover' && h.st > 0.4) { h.state = 'sit'; h.st = 0; }
      h.vx *= 0.8; h.vy *= 0.8; moveBody(h, dt, h.r);
      return;
    }
    if (h.type === 'monkFist') { // wakes up, pumps up his muscles and comes punching
      h.pumpT = Math.max(0, h.pumpT - dt);
      if (h.state === 'sit') { if (tg && (dist < 170 || h.hp < h.maxHp)) { h.state = 'pump'; h.st = 0; } }
      else if (h.state === 'pump') { if (h.st > 0.8) { h.pumpT = 8; h.state = 'walk'; h.st = 0; burst(h.x, h.y - 10, 16, [255, 140, 80]); } }
      else if (h.state === 'walk') {
        if (tg && dist > 22) { const sp = h.speed * (h.pumpT > 0 ? 1.35 : 1) * slow; tvx = dx / dist * sp; tvy = dy / dist * sp; }
        else if (tg) { h.state = 'windup'; h.st = 0; }
      }
      else if (h.state === 'windup') { if (h.st > 0.35) { monkHit(h, h.x + h.face * 12, h.y, 24, h.dmg * (h.pumpT > 0 ? 1.6 : 1) * buffMul(h), h.pumpT > 0 ? 140 : 60); h.state = 'swing'; h.st = 0; } }
      else if (h.state === 'swing') { if (h.st > 0.15) { h.state = 'recover'; h.st = 0; } }
      else if (h.state === 'recover') { if (h.st > 0.45) { h.state = 'walk'; h.st = 0; } }
    }
    if (h.type === 'shaolin') {
      h.cdJump = Math.max(0, h.cdJump - dt); h.cdMed = Math.max(0, h.cdMed - dt);
      // below 30%: deep meditation, immortal while a giant Buddha statue fires beams of light
      if (!h.statueDone && h.hp < h.maxHp * 0.3 && h.state !== 'jump') {
        h.statueDone = true; h.state = 'zen'; h.st = 0; h.immortal = 10; h.immHp = h.hp; h.statueT = 10; h.rayT = 1.2; h.jumpH = 0;
        say('¡El Monje Shaolin medita y se vuelve inmortal!', '#ffd27a', true); shake = .5;
      }
      if (h.statueT > 0) {
        h.statueT -= dt; h.statueA = Math.min(1, h.statueA + dt);
        h.rayT -= dt;
        if (h.rayT <= 0 && h.statueA > .8) {
          const foes = flechaEnemies(), t = foes[Math.floor(Math.random() * foes.length)];
          if (t) { const ex = h.x, ey = h.y - 95, ax = t.x - ex, ay = t.y - 4 - ey, al = Math.hypot(ax, ay) || 1; rays.push({ x1: ex, y1: ey, dx: ax / al, dy: ay / al, len: 380, t: 0, hit: false }); }
          h.rayT = 1.1;
        }
        h.metT = (h.metT || 0.6) - dt;
        if (h.metT <= 0) { // meteors: a red mark on the ground shows where each one will fall
          const foes = flechaEnemies(), t = foes[Math.floor(Math.random() * foes.length)];
          if (t) qmeteors.push({ x: t.x + (Math.random() - .5) * 30, y: t.y + (Math.random() - .5) * 20, t: 0 });
          h.metT = 0.8;
        }
        if (h.statueT <= 0) { h.state = 'walk'; h.st = 0; h.statueFade = 1.8; h.fast = 1 / 1.3; say('¡El Monje Shaolin ataca más rápido!', '#ffb04a'); }
      } else if (h.statueFade > 0) { h.statueFade -= dt; h.statueA = Math.max(0, h.statueFade / 1.8); }
      switch (h.state) {
        case 'zen': h.vx = h.vy = 0; return; // rooted: nothing moves him
        case 'walk': {
          if (!tg) break;
          if (h.cdMed <= 0) { h.state = 'medit'; h.st = 0; h.qiT = 0.6; break; }
          const [jt, jd] = nearestInView(h);
          if (h.cdJump <= 0 && jt && jd > 60 && jd < 320) { h.state = 'jump'; h.st = 0; h.jx0 = h.x; h.jy0 = h.y; h.jx1 = jt.x; h.jy1 = jt.y; h.face = jt.x > h.x ? 1 : -1; break; }
          if (dist > 26) { tvx = dx / dist * h.speed * slow; tvy = dy / dist * h.speed * slow; } else { h.state = 'windup'; h.st = 0; }
          break;
        }
        case 'windup': if (h.st > 0.3 * (h.fast || 1)) { monkHit(h, h.x + h.face * 16, h.y, 30, h.dmg * buffMul(h), 120); h.state = 'kick'; h.st = 0; } break;
        case 'kick': if (h.st > 0.22 * (h.fast || 1)) { h.state = 'recover'; h.st = 0; } break;
        case 'recover': if (h.st > 0.35 * (h.fast || 1)) { h.state = 'walk'; h.st = 0; } break;
        case 'jump': { // leaps onto the closest enemy in sight
          const k = Math.min(1, h.st / 0.6);
          h.x = h.jx0 + (h.jx1 - h.jx0) * k; h.y = h.jy0 + (h.jy1 - h.jy0) * k; h.jumpH = Math.sin(k * Math.PI) * 60; h.vx = h.vy = 0;
          if (k >= 1) { h.jumpH = 0; monkHit(h, h.x, h.y, 48, 20 * buffMul(h), 180); shocks.push({ x: h.x, y: h.y + 6, t: 0 }); shake = .35; h.state = 'recover'; h.st = 0; h.cdJump = 6; }
          return;
        }
        case 'medit': // a Buddha appears above him and throws spheres of Qi
          h.qiT -= dt;
          if (h.qiT <= 0) {
            const foes = flechaEnemies(), t = foes[Math.floor(Math.random() * foes.length)];
            if (t) { const ox = h.x, oy = h.y - 52, ax = t.x - ox, ay = t.y - 4 - oy, al = Math.hypot(ax, ay) || 1; arrows.push({ x: ox, y: oy, vx: ax / al * 210, vy: ay / al * 210, life: 0, dmg: 14, ball: true, qi: true }); }
            h.qiT = 0.45;
          }
          if (h.st > 5) { h.state = 'walk'; h.st = 0; h.cdMed = 12; }
          break;
      }
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }
  function drawBuddha(x, y, s, a, eyes, t) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createRadialGradient(0, -14, 2, 0, -14, 24);
    g.addColorStop(0, 'rgba(255,230,150,.7)'); g.addColorStop(1, 'rgba(255,200,80,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -14, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b830'; ctx.strokeStyle = '#a87818'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, 8, 15, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -2, 10, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f0c848'; ctx.beginPath(); ctx.ellipse(0, 4, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b830'; ctx.beginPath(); ctx.arc(0, -17, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -25, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-8.5, -19, 2, 7); ctx.fillRect(6.5, -19, 2, 7);
    if (eyes) {
      for (const ex of [-2.5, 2.5]) {
        const eg = ctx.createRadialGradient(ex, -17, 0, ex, -17, 3.5);
        eg.addColorStop(0, '#fff'); eg.addColorStop(.5, `rgba(255,250,210,${.7 + Math.sin(t * 8) * .2})`); eg.addColorStop(1, 'rgba(255,240,180,0)');
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, -17, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    } else { ctx.strokeStyle = '#8a5a10'; ctx.beginPath(); ctx.moveTo(-4, -17); ctx.lineTo(-1, -17); ctx.moveTo(1, -17); ctx.lineTo(4, -17); ctx.stroke(); }
    ctx.restore();
  }
  function drawMonk(h) {
    const boss = h.type === 'shaolin';
    if (boss && h.statueA > 0) drawBuddha(h.x, h.y - 40, 3.2, h.statueA * .85, true, h.t);
    ctx.save(); ctx.translate(h.x, h.y);
    if (h.state === 'dead') ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, -(h.jumpH || 0));
    const sc = boss ? 1.35 : h.pumpT > 0 ? 1.25 : 1;
    ctx.scale(sc * h.face, sc);
    if (h.state === 'dead') { ctx.translate(0, 8); ctx.rotate(-Math.min(1, h.deadT * 3) * Math.PI / 2); ctx.translate(0, -8); }
    const flash = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0;
    const robe = flash ? '#fff' : boss ? '#f0a020' : h.type === 'monkAir' ? '#e07a20' : '#c8601a';
    const skin = flash ? '#fff' : h.pumpT > 0 ? '#e8a880' : '#f2c8a0';
    const sit = h.type === 'monkAir' || h.state === 'sit' || h.state === 'medit' || h.state === 'zen' || h.state === 'perch';
    const moving = Math.hypot(h.vx, h.vy) > 8, step = moving ? Math.sin(h.t * 12) * 2 : 0;
    if (sit) { ctx.fillStyle = robe; ctx.beginPath(); ctx.ellipse(0, 8, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = skin; ctx.fillRect(-7, 9, 3, 2); ctx.fillRect(4, 9, 3, 2); }
    else if (boss && h.state === 'kick') {
      ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-3, 5, 3, 7);
      ctx.save(); ctx.translate(1, 5); ctx.rotate(-1.2); ctx.fillStyle = robe; ctx.fillRect(0, -1.5, 14, 3.5); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(13, -1.5, 3, 3.5); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(4, 2, 18, -1.6, 0.4); ctx.stroke();
    } else { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6); }
    ctx.fillStyle = robe; ctx.beginPath(); ctx.roundRect(-6, -5, 12, 12, 3); ctx.fill();
    ctx.fillStyle = boss ? '#c0392b' : '#8a3a10';
    ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(-4, -5); ctx.lineTo(6, 5); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
    ctx.fillRect(-6, 3, 12, 1.6);
    if (h.pumpT > 0 || h.state === 'pump') { // bulging muscles
      const k = h.state === 'pump' ? Math.min(1, h.st / 0.6) : 1;
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(-8, -2, 2.5 + k * 2, 0, Math.PI * 2); ctx.arc(8, -2, 2.5 + k * 2, 0, Math.PI * 2); ctx.fill();
      if (h.state === 'swing') { ctx.fillRect(6, -3, 10, 4); }
    } else if (h.type === 'monkAir' && h.state === 'aim') {
      ctx.fillStyle = skin; ctx.fillRect(5, -3, 6, 2.5);
      ctx.strokeStyle = 'rgba(220,250,255,.85)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(13, -2, 2 + h.st * 6, 0, Math.PI * 1.5); ctx.stroke();
    } else if (sit) { ctx.fillStyle = skin; ctx.fillRect(-1.5, -3, 3, 5); } // hands in prayer
    else { ctx.fillStyle = skin; ctx.fillRect(4, -2, h.state === 'swing' ? 10 : 4, 3); }
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(-1.5, -12.5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1b1b';
    if (sit && h.state !== 'aim') { ctx.fillRect(1.5, -10, 2, .8); ctx.fillRect(4, -10, 1.5, .8); } else { ctx.fillRect(2, -10.5, 1.5, 2); }
    if (h.pumpT > 0) { ctx.fillStyle = '#7a1d1d'; ctx.fillRect(1, -12.5, 3, .9); }
    if (boss) { ctx.fillStyle = '#8a4a2a'; for (const fx of [-2, 0, 2]) ctx.fillRect(fx, -14.5, .9, .9); ctx.fillStyle = '#5a2a14'; for (let i = 0; i < 5; i++) ctx.fillRect(-4 + i * 2, -5, 1.4, 1.4); }
    ctx.restore();
    if (boss && h.state === 'medit') drawBuddha(h.x, h.y - 48, 1, Math.min(1, h.st * 2) * .9, false, h.t);
    if (h.immortal > 0 && h.state !== 'dead') { ctx.strokeStyle = `rgba(255,220,120,${.5 + Math.sin(h.t * 10) * .2})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(h.x, h.y - 14, 20, 26, 0, 0, Math.PI * 2); ctx.stroke(); }
    if (h.icon || h.state === 'dead') return;
    if (!boss) {
      const w = 24, by = h.y - (h.pumpT > 0 ? 36 : 30);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 5);
      ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * Math.max(0, h.hp / h.maxHp), 3);
    }
    if (['windup', 'aim', 'pump'].includes(h.state) || (boss && h.state === 'medit' && h.st < .5)) {
      ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - (boss ? 48 : 36) - (h.jumpH || 0));
    }
  }
  let rays = [];
  let qmeteors = [];
