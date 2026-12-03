  // ---------- Boss: La Flecha ----------
  let rains = [], bombs = [];
  function flechaEnemies() { const e = minions.filter(m => m.state !== 'dead'); if (!dragon.dead) e.push(dragon); return e; }
  function updateFlecha(h, dt, tg, dx, dy, dist) {
    h.cdShot = Math.max(0, h.cdShot - dt); h.cdSuper = Math.max(0, h.cdSuper - dt); h.cdRain = Math.max(0, h.cdRain - dt); h.cdTp = Math.max(0, h.cdTp - dt);
    if (!h.cloak && h.hp < h.maxHp * 0.3) { h.cloak = true; burst(h.x, h.y - 10, 30, [120, 255, 190]); say('¡La Flecha se envuelve en su capa!'); }
    // cornered: teleport to the other side and leave a bomb behind
    const close = flechaEnemies().filter(e => Math.hypot(e.x - h.x, e.y - h.y) < 48).length;
    const piled = minions.filter(m => m.state !== 'dead' && Math.hypot(m.x - h.x, m.y - h.y) < 80).length;
    h.cornerT = close ? h.cornerT + dt : 0;
    if (h.cdTp <= 0 && (close >= 2 || h.cornerT > 1.2 || piled >= 3)) {
      bombs.push({ x: h.x, y: h.y, t: 0 });
      burst(h.x, h.y - 8, 20, [120, 255, 190]);
      // jump to the far side of what you can see (never off screen)
      const v = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
      const x0 = Math.max(2 * TILE, v.x + 30), x1 = Math.min((COLS - 2) * TILE, v.x + v.w - 30);
      const y0 = Math.max(2 * TILE, v.y + 40), y1 = Math.min((FLOOR_ROWS() - 1.6) * TILE, v.y + v.h - 24);
      h.x = dragon.x < (x0 + x1) / 2 ? x1 - Math.random() * 30 : x0 + Math.random() * 30;
      h.y = y0 + Math.random() * Math.max(0, y1 - y0); h.vx = h.vy = 0;
      burst(h.x, h.y - 8, 20, [120, 255, 190]);
      h.cdTp = 8; h.cornerT = 0; h.state = 'walk'; h.st = 0;
      return;
    }
    let tvx = 0, tvy = 0;
    const slow = h.burn > 0 ? 0.7 : 1;
    const shoot = (sp, dmg, extra) => {
      const ox = h.x + h.face * 14, oy = h.y - 8;
      const tx = tg ? tg.x : ox + h.face, ty = tg ? tg.y - 2 : oy, al = Math.hypot(tx - ox, ty - oy) || 1;
      arrows.push(Object.assign({ x: ox, y: oy, vx: (tx - ox) / al * sp, vy: (ty - oy) / al * sp, life: 0, dmg: dmg * buffMul(h), pierce: true, magic: true }, extra || {}));
    };
    switch (h.state) {
      case 'walk':
        if (!tg) break;
        if (h.cdRain <= 0) { h.state = 'rain'; h.st = 0; }
        else if (h.cdSuper <= 0 && dist < 340) { h.state = 'super'; h.st = 0; }
        else if (h.cdShot <= 0 && dist < 320) { h.state = 'aim'; h.st = 0; }
        if (dist > 200) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
        else if (dist < 130) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
        break;
      case 'aim':
        if (tg && dist < 130) { tvx = -dx / dist * h.speed * 0.3; tvy = -dy / dist * h.speed * 0.3; }
        if (h.st > 0.4) { shoot(430, h.dmg); h.state = 'recover'; h.st = 0; h.cdShot = 1.0; }
        break;
      case 'super':
        if (h.st > 0.9) { shoot(320, 30, { big: true, knock: 380 }); shake = .2; h.state = 'recover'; h.st = 0; h.cdSuper = 7; }
        break;
      case 'rain':
        if (h.st > 0.7) {
          for (let i = 0; i < 8; i++) rains.push({ phase: 'up', x: h.x + (Math.random() - .5) * 16, y: h.y - 14, t: -i * 0.07 });
          h.state = 'recover'; h.st = 0; h.cdRain = 12;
        }
        break;
      case 'recover': if (h.st > 0.3) { h.state = 'walk'; h.st = 0; } break;
    }
    h.vx += (tvx * slow - h.vx) * Math.min(1, dt * 8);
    h.vy += (tvy * slow - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }
  function nudge(o, dx, dy, power, time) {
    const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    if (o === dragon && !o.type) { if (o.fly) return; o.pushT = Math.max(o.pushT || 0, time || 0.1); o.pvx = ux * power; o.pvy = uy * power; }
    else { o.vx = (o.vx || 0) + ux * power; o.vy = (o.vy || 0) + uy * power; if (city && city.map === 'arena' && city.athena) { const kv = Math.min(330, power * 1.7); o.kbx = ux * kv; o.kby = uy * kv; o.kbT = .16; } } /* Athena's blows shove a little */
  }
  function updateFlechaFx(dt) {
    // arrows shot into the sky fall where their targets were standing when they were fired
    for (let i = rains.length - 1; i >= 0; i--) {
      const r = rains[i]; r.t += dt;
      if (r.t < 0) continue;
      if (r.phase === 'up') {
        r.y -= 420 * dt;
        if (r.t > 0.5) {
          const e = r.friendly ? heroes.filter(h => h.state !== 'dead' && !h.static && Math.hypot(h.x - r.ox, h.y - r.oy) < 300) : flechaEnemies();
          if (!e.length) { rains.splice(i, 1); continue; }
          const tg = e[Math.floor(Math.random() * e.length)];
          r.phase = 'mark'; r.t = 0; r.tx = tg.x + (Math.random() - .5) * 10; r.ty = tg.y + (Math.random() - .5) * 8;
        }
      } else if (r.phase === 'mark' && r.t > 0.6) { r.phase = 'fall'; r.t = 0; }
      else if (r.phase === 'fall' && r.t > 0.3 && r.friendly) {
        for (const h of heroes) if (h.state !== 'dead' && Math.hypot(h.x - r.tx, h.y - r.ty) < 18) { h.hp -= taken(h, r.dmg, true); h.hurtFlash = .2; if (!h.static) { h.vx += (h.x - r.tx) * 4; h.vy += 60; } if (h.hp <= 0) killHero(h); }
        burst(r.tx, r.ty, 8, [120, 255, 190]); rains.splice(i, 1);
      }
      else if (r.phase === 'fall' && r.t > 0.3) {
        const d = dragon;
        if (!d.dead && d.inv <= 0 && Math.hypot(d.x - r.tx, d.y - r.ty) < (r.rad || 16)) { hurtDragon({ x: r.tx, y: r.ty - 10, dmg: r.dmgv || 14 }); nudge(d, (d.x - r.tx) || (Math.random() - .5), (d.y - r.ty) || 1, 130, 0.09); }
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - r.tx, m.y - r.ty) < (r.rad || 16)) { hurtMinion(m, { x: r.tx, y: r.ty - 10, dmg: r.dmgv || 14 }); nudge(m, (m.x - r.tx) || (Math.random() - .5), (m.y - r.ty) || 1, 110); }
        burst(r.tx, r.ty, r.rad ? 18 : 8, r.rad ? [190, 140, 255] : [120, 255, 190]); if (r.rad) vfx.push({ kind: 'ripple', x: r.tx, y: r.ty, t: 0, max: .4, r: r.rad, col: '190,140,255' });
        rains.splice(i, 1);
      }
    }
    for (let i = shocks.length - 1; i >= 0; i--) { shocks[i].t += dt; if (shocks[i].t > 0.5) shocks.splice(i, 1); }
    for (let i = blasts.length - 1; i >= 0; i--) { blasts[i].t += dt; if (blasts[i].t > 0.45) blasts.splice(i, 1); }
    // the little bomb: almost no damage, but throws everyone away
    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i]; b.t += dt;
      if (b.t > 0.35) {
        const d = dragon;
        const push = (o, sp) => { const ax = o.x - b.x, ay = o.y - b.y, al = Math.hypot(ax, ay) || 1; o.vx = ax / al * sp; o.vy = ay / al * sp; };
        if (!d.dead && Math.hypot(d.x - b.x, d.y - b.y) < 70) { if (d.inv <= 0) hurtDragon({ x: b.x, y: b.y, dmg: 4 }); push(d, 420); }
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - b.x, m.y - b.y) < 70) { hurtMinion(m, { x: b.x, y: b.y, dmg: 4 }); push(m, 480); m.flung = 0.45; }
        burst(b.x, b.y - 4, 50, [255, 200, 90]); burst(b.x, b.y - 4, 30, [255, 120, 40]); shake = Math.max(shake, .45);
        blasts.push({ x: b.x, y: b.y, t: 0 });
        for (let k = 0; k < 14; k++) fire.push({ x: b.x, y: b.y - 4, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 200 - 40, life: 0, max: .45, size: 4, hot: false });
        for (let k = 0; k < 6; k++) smoke.push({ x: b.x, y: b.y, vx: (Math.random() - .5) * 40, vy: -25, life: 0, max: .8, size: 6 });
        bombs.splice(i, 1);
      }
    }
  }
  function drawFlechaFx() {
    for (const r of rains) {
      if (r.t < 0) continue;
      if (r.phase === 'up') { ctx.strokeStyle = '#9affd0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + 12); ctx.stroke(); }
      else {
        const k = r.phase === 'mark' ? r.t / 0.6 : 1;
        ctx.strokeStyle = `rgba(255,70,70,${.4 + k * .5})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(r.tx, r.ty + 8, (r.rad ? r.rad : 14) - k * 4, (r.rad ? r.rad * .36 : 5) - k * 1.5, 0, 0, Math.PI * 2); ctx.stroke();
        if (r.phase === 'fall') {
          const y = r.ty - 200 + 200 * (r.t / 0.3);
          ctx.strokeStyle = '#9affd0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(r.tx, y - 14); ctx.lineTo(r.tx, y); ctx.stroke();
          ctx.fillStyle = '#e8fff4'; ctx.beginPath(); ctx.moveTo(r.tx - 3, y - 2); ctx.lineTo(r.tx, y + 4); ctx.lineTo(r.tx + 3, y - 2); ctx.closePath(); ctx.fill();
        }
      }
    }
    for (const bl of blasts) { // bright flash and a ring of smoke
      const k = bl.t / 0.45;
      const g = ctx.createRadialGradient(bl.x, bl.y - 4, 2, bl.x, bl.y - 4, 30 + 50 * k);
      g.addColorStop(0, `rgba(255,250,210,${1 - k})`); g.addColorStop(.4, `rgba(255,170,60,${.8 * (1 - k)})`); g.addColorStop(1, 'rgba(255,90,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bl.x, bl.y - 4, 30 + 50 * k, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(255,220,150,${1 - k})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bl.x, bl.y + 4, 70 * k + 6, 26 * k + 3, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (const sh of shocks) {
      const k = sh.t / 0.5;
      ctx.strokeStyle = `rgba(200,160,90,${1 - k})`; ctx.lineWidth = 4 * (1 - k) + 1;
      ctx.beginPath(); ctx.ellipse(sh.x, sh.y, 140 * k, 50 * k, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (const b of bombs) {
      ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill();
      if (Math.floor(b.t * 20) % 2) { ctx.fillStyle = '#ffcf4a'; ctx.fillRect(b.x + 2, b.y - 6, 2, 2); }
    }
  }

  // ---------- Boss: the Champion ----------
  function bossHit(h, range, dmg0, knock, falloff) {
    dmg0 *= buffMul(h);
    const d = dragon, cx = h.x + h.face * 14, cy = h.y;
    // with falloff, the farther from the blade the less it hurts (down to 40%)
    const at = (x, y) => falloff ? dmg0 * (1 - 0.6 * Math.min(1, Math.hypot(x - cx, y - cy) / range)) : dmg0;
    let dmg;
    if (!d.dead && d.inv <= 0 && Math.hypot(d.x - cx, d.y - cy) < range) {
      dmg = at(d.x, d.y);
      hurtDragon({ x: h.x, y: h.y, dmg }); bossLeech(h, dmg);
      if (knock) { const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; d.vx += ax / al * knock; d.vy += ay / al * knock; }
    }
    for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - cx, m.y - cy) < range) { dmg = at(m.x, m.y); hurtMinion(m, { x: h.x, y: h.y, dmg }); bossLeech(h, dmg); }
  }
