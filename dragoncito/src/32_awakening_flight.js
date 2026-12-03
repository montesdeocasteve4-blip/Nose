  // ---------- Dragon Awakening ----------
  const METEOR_DMG = 45; // (how many hits charge it, and how many fireballs it throws, depend on its level: see awakeHits)
  let craters = [];
  function addHit() { sfx('hit'); if (!awake) dragon.hits = Math.min(awakeHits(), dragon.hits + 1); }
  function startAwakening() {
    const d = dragon;
    d.hits = 0;
    awake = { t: 0, x: d.x, y: d.y - 12, y0: d.y - 12 };
    shake = .3;
    say('¡Despertar del dragón!');
    if (navigator.vibrate) navigator.vibrate([40, 40, 80]);
  }
  function updateAwakening(dt) {
    if (awake) {
      awake.t += dt;
      awake.y = awake.y0 - 120 * Math.min(1, awake.t / 0.7);
      for (let i = 0; i < 3; i++) fire.push({ x: awake.x + (Math.random() - .5) * 8, y: awake.y + 6, vx: (Math.random() - .5) * 30, vy: 40 + Math.random() * 30, life: 0, max: .35, size: 3, hot: false });
      if (awake.t >= 0.75) {
        // the big fireball bursts into many smaller ones that hunt the heroes
        const live = heroes.filter(h => h.state !== 'dead' && h.state !== 'down' && !h.watcher);
        const L = awakeLv(), fin = finR2(), n = fin ? 16 : L >= 2 ? 10 : 8; // level 1: 8 fireballs; level 2 and 3: 10 (blue at level 3)
        for (let i = 0; i < n; i++) {
          const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.35;
          meteors.push({ x: awake.x, y: awake.y, vx: Math.cos(a) * 160, vy: Math.sin(a) * 160, t: 0, blue: L >= 3, fin, target: live.length ? live[i % live.length] : null });
        }
        burst(awake.x, awake.y, 40, L >= 3 ? [120, 190, 255] : [255, 200, 80]); shake = .35;
        awake = null;
      }
    }
    for (const h of heroes) if (h.aBurnT > 0 && h.state !== 'dead') { // the blue fire of the level 3 ulti keeps burning: 10% of the fireball's base damage per second, for 3 s
      h.aBurnT -= dt; h.hp -= taken(h, h.aBurnD * dt, true); if (Math.random() < .35) sparks.push({ x: h.x + (Math.random() - .5) * 12, y: h.y - 6 - Math.random() * 14, vx: 0, vy: -40, life: 0, max: .4, col: [110, 180, 255] }); if (h.hp <= 0) killHero(h); }
    for (let i = craters.length - 1; i >= 0; i--) { craters[i].t += dt; if (craters[i].t > 3) craters.splice(i, 1); }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]; m.t += dt;
      if (!m.target || m.target.state === 'dead') {
        let best = 1e9; m.target = null;
        for (const h of heroes) if (h.state !== 'dead' && !h.watcher) { const hd = Math.hypot(h.x - m.x, h.y - m.y); if (hd < best) { best = hd; m.target = h; } }
      }
      if (m.t > 0.25 && m.target) { // steer toward the target, faster over time
        const ax = m.target.x - m.x, ay = (m.target.y - 6) - m.y, al = Math.hypot(ax, ay) || 1;
        const sp = 240 + m.t * 260;
        m.vx += (ax / al * sp - m.vx) * Math.min(1, dt * 6); m.vy += (ay / al * sp - m.vy) * Math.min(1, dt * 6);
      } else { m.vy += 60 * dt; }
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (Math.random() < .7) fire.push({ x: m.x, y: m.y, vx: -m.vx * .1, vy: -m.vy * .1, life: 0, max: m.fin ? .45 : .3, size: m.fin ? 8 : 3, hot: false, lv: m.blue ? 3 : 1 });
      const hit = m.target && Math.hypot(m.target.x - m.x, m.target.y - 6 - m.y) < (m.fin ? 22 : 12);
      if (hit || m.t > 2.5) {
        const dmg = METEOR_DMG * dmgMul() * (m.blue ? 1.2 : 1) * (m.fin ? 4 : 1);
        for (const h of heroes) if (h.state !== 'dead') {
          const hd = Math.hypot(h.x - m.x, h.y - 6 - m.y);
          if (hd < (m.fin ? 54 : 30)) {
            { const md = taken(h, (h === m.target ? dmg : dmg * 0.5) * ((h.boss || h.mini || h.type === 'herc' || h.type === 'achil' || h.type === 'ares' || h.type === 'apollo') && !m.fin ? 0.3 : 1), true); h.hp -= md; endlessLeech(md); } h.hurtFlash = .25; if (h.burn <= 0) h.fireSrc = 'awake'; h.burn = Math.max(h.burn, .3); if (m.blue) { h.aBurnT = 3; h.aBurnD = METEOR_DMG * dmgMul() * .1; }
            if (h.hp <= 0) killHero(h);
          }
        }
        burst(m.x, m.y, m.fin ? 36 : 18, m.blue ? [110, 180, 255] : [255, 170, 60]);
        for (let k = 0; k < 4; k++) smoke.push({ x: m.x, y: m.y, vx: (Math.random() - .5) * 30, vy: -20, life: 0, max: .8, size: 5 });
        shake = Math.max(shake, .15);
        meteors.splice(i, 1);
      }
    }
  }
  function drawAwakening() {
    if (awake) {
      const r = 8 + Math.min(1, awake.t / 0.7) * 10;
      const g = ctx.createRadialGradient(awake.x, awake.y, 1, awake.x, awake.y, r * 1.8);
      g.addColorStop(0, '#fffbe0'); g.addColorStop(.4, '#ffb03a'); g.addColorStop(1, 'rgba(255,80,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(awake.x, awake.y, r * 1.8, 0, Math.PI * 2); ctx.fill();
    }
    for (const m of meteors) {
      const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, 9);
      if (m.blue) { g.addColorStop(0, '#f0fbff'); g.addColorStop(.45, '#4aa8ff'); g.addColorStop(1, 'rgba(30,90,255,0)'); } else { g.addColorStop(0, '#fff6c0'); g.addColorStop(.45, '#ff9a2a'); g.addColorStop(1, 'rgba(255,60,20,0)'); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x, m.y, 9, 0, Math.PI * 2); ctx.fill();
    }
  }
  // ---------- Flight: a short hop on its little wings onto the nearest enemy you can see ----------
  const FLY_CD = 6; // (the base one; the dragon's own depends on the level of its flight: flyCdMax)
  function drawCraters() { for (const c of craters) { const a = c.t > 2.2 ? Math.max(0, 1 - (c.t - 2.2) / .8) : Math.min(1, c.t * 8); ctx.save(); ctx.globalAlpha = a; ctx.translate(c.x, c.y + 8); ctx.fillStyle = 'rgba(20,14,10,.5)'; ctx.beginPath(); ctx.ellipse(0, 0, c.r, c.r * .45, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 2, c.r * .68, c.r * .28, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(150,120,90,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, c.r, c.r * .45, 0, Math.PI, 6.3); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1.2; for (let k = 0; k < 7; k++) { const an = k * .9 + c.x; ctx.beginPath(); ctx.moveTo(Math.cos(an) * c.r * .9, Math.sin(an) * c.r * .4); ctx.lineTo(Math.cos(an) * c.r * 1.35, Math.sin(an) * c.r * .62); ctx.stroke(); } ctx.restore(); } }
  function startFly() {
    if (cmoOn()) { cmoFlyKey(); return; }
    sfx('fly');
    const d = dragon, v = view;
    let tg = null, best = 1e9;
    for (const h of heroes) {
      if (h.state === 'dead' || h.state === 'down' || h.state === 'sit' || h.watcher || (h.type === 'ra' && (h.desperate === 1 || h.hidden)) || (h.rise > 0 && h.type !== 'kraken') || h.descend > 0 || h.dormant || (h.type === 'krakenArm' && h.small)) continue;
      if (v && (h.x < v.x || h.x > v.x + v.w || h.y < v.y || h.y > v.y + v.h)) continue;
      const hd = Math.hypot(h.x - d.x, h.y - d.y) * (h.type === 'kraken' ? .4 : 1); if (hd < best) { best = hd; tg = h; } // the Kraken's head is the favourite target
    }
    if (!tg) { say('No hay enemigos a la vista', '#cfe9ff'); return; }
    d.fly = { t: 0, x0: d.x, y0: d.y, tg, x1: tg.x, y1: tg.y };
    d.flyCd = flyCdMax(); d.face = tg.x > d.x ? 1 : -1;
  }
  function updateFly(d, dt) {
    const f = d.fly; f.t += dt;
    if (f.tg.state !== 'dead') { f.x1 = f.tg.x; f.y1 = f.tg.y; }
    const k = Math.min(1, f.t / (olyPw('fly') ? .3 : .5));
    d.x = f.x0 + (f.x1 - f.x0) * k; d.y = f.y0 + (f.y1 - f.y0) * k;
    d.vx = (f.x1 - f.x0) * 2; d.vy = (f.y1 - f.y0) * 2; // keeps the wings flapping
    d.flyH = Math.sin(k * Math.PI) * 46;
    if (k < 1) return;
    // crash landing: area damage
    d.fly = null; d.flyH = 0; d.vx = d.vy = 0; d.inv = 0.5; // 0.5 s more of safety after landing
    freeDragon(d); // the target may have been standing right against a wall or a tree
    const FL = flyLv(), area = 58 * (FL >= 3 ? 1.25 : 1), dmg = 40 * dmgMul() * (olyPw('fly') ? 1.2 : 1) * (FL >= 3 ? 1.3 : FL >= 2 ? 1.2 : 1); // level 2: +20% damage; level 3: +30% damage, +25% area and a crater
    if (FL >= 3) craters.push({ x: d.x, y: d.y, r: 34, t: 0 });
    for (const h of heroes) if (h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && (([hx, hy]) => Math.hypot(hx - d.x, hy - d.y))(hitXY(h, d.x, d.y)) < area + (h.type === 'kraken' ? h.r : 0)) {
      { const ld = (h.type === 'zeus' && h.eagle && !h.defeated && !h.untouchable && !h.lock) ? dmg * .3 * (h.p2on ? .9 : 1) : taken(h, dmg, false); h.hp -= ld; endlessLeech(ld); if (h.type === 'zeus' && h.eagle) floatTxt(h.x, h.y - 60, '-' + Math.round(ld)); } h.hurtFlash = .25; addHit(); interrupt(h);
      if (h.state !== 'zen' && h.type !== 'goblinElite') { const kp = h.boss ? 150 : 260, ax = h.x - d.x, ay = h.y - d.y, al = Math.hypot(ax, ay) || 1; h.vx += ax / al * kp; h.vy += ay / al * kp; }
      if (h.hp <= 0) killHero(h);
    }
    shocks.push({ x: d.x, y: d.y + 8, t: 0 }); shake = .4;
    burst(d.x, d.y + 6, 24, [200, 170, 120]);
    if (navigator.vibrate) navigator.vibrate(40);
  }
  const CLAW_CD = 1.0, CLAW_RANGE = 36, CLAW_DMG = 22;
  function scratch() {
    const d = dragon; athenaOnClaw();
    d.clawCd = clawCdMax(); d.claw = 0.22; d.lunge = 0.12; sfx('claw');
    d.dash = 0.12;
    if (navigator.vibrate) navigator.vibrate(25);
    const px = d.x + d.dirX * 14, py = d.y + d.dirY * 10;
    for (const c of citizens) if (c.down <= 0 && Math.hypot(c.x - px, c.y - py) < clawRange()) { // knocked over, gets back up and runs
      c.down = 1.2; c.burnT = 0; const ax = c.x - d.x, ay = c.y - d.y, al = Math.hypot(ax, ay) || 1; c.vx = ax / al * 160; c.vy = ay / al * 160;
    }
    clawHit(false);
    if ((endless && endless.b.claw2) || olyPw('claw')) d.claw2T = olyPw('claw') ? .13 : .18; // "Garra doble": a second, real scratch right after
  }
  function clawHit(second) {
    const d = dragon, px = d.x + d.dirX * 14, py = d.y + d.dirY * 10;
    if (second) { d.claw = 0.22; d.lunge = 0.1; sfx('claw'); }
    for (const h of heroes) {
    if (h.state === 'dead' || h.state === 'down' || h.watcher || h.untouchable) continue;
    if ((([hx, hy]) => Math.hypot(hx - px, hy - py))(hitXY(h, px, py)) < clawRange()) {
      { const cd = taken(h, dsAny() ? DSD.dmg * 1.6 : CLAW_DMG * clawDmgMul() * dmgMul() * (olyPw('claw') ? 1.3 : 1), false); h.hp -= cd; endlessLeech(cd); } h.hurtFlash = .25; addHit();
      const ax = h.x - d.x, ay = h.y - d.y, al = Math.hypot(ax, ay) || 1;
      h.vx += ax / al * 200; h.vy += ay / al * 200;
      if (h.cn && mode === 'cenit') { h.cnKx = (h.cnKx || 0) + ax / al * 46; h.cnKy = (h.cnKy || 0) + ay / al * 30; } // (Cenit hovers and ignores pushes, so the claw nudges him back a little: you can feel it landing)
      // a good scratch interrupts his sword swing
      interrupt(h);
      burst(h.x, h.y - 6, 10, [255, 255, 255]);
      shake = Math.max(shake, .12);
      if (h.hp <= 0) killHero(h);
    }
    }
  }

  function hurtDragon(h) {
    if (!arena && !dragon.dead && !dragon.fly && skDodge()) { floatTxt(dragon.x, dragon.y - 30, '¡Esquivó!'); burst(dragon.x, dragon.y - 8, 10, [255, 190, 235]); return; } // (the unicorn skin: 5% to evade)
    { const T = tmap(); if (T && T.onHurt && T.onHurt(h)) return; } // (a map can take over the blow: Death decides when you fall)
    if (arena) { if (dragon.team) arenaDamage(dragon, h.dmg, h); return; }
    if (dragon.fly) return; // can't be hit while flying
    sfx('hurt');
    const d = dragon;
    d.hp = Math.max(0, d.hp - h.dmg * (d.shieldT > 0 ? .8 : 1) * (dgOn() && city && city.gb && city.gb.drT > 0 ? .5 : 1) * miniRes() * (endless ? (1 - endless.b.armor) * (1 - (endless.b.slow || 0)) : 1)); // (infinite mode: the armor upgrade, and time slowed: enemies hit 20% less)
    if (endless && d.hp <= 0) { endlessFall(); return; }
    if (dgOn() && city && city.gb && city.gb.dsk && city.gb.dsk.has('second') && !city.gb.dsec && d.hp > 0 && d.hp < d.maxHp * .25) { city.gb.dsec = true; d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .4); floatTxt(d.x, d.y - 26, '¡segundo aire!'); burst(d.x, d.y - 6, 12, [120, 255, 160]); } // (your skill Segundo aire)
    d.inv = 0.7;
    shake = 0.25;
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1;
    d.vx += ax / al * 220; d.vy += ay / al * 220;
    burst(d.x, d.y - 4, 10, [255, 255, 255]);
    if (navigator.vibrate) navigator.vibrate(60);
    if (d.hp <= 0 && dgOn() && city && city.gb) { if (city.gb.al.some(a => !a.dead && !a.hl)) dgDragonFell(); else { d.hp = 0; d.dead = true; d.hidden = true; dgTeamLost(); } return; } // (in a guild mission you only lose when the whole team has fallen, and then you go back to town)
    if (d.hp <= 0) {
      d.dead = true; state = 'lost';
      setTimeout(() => {
        overText.textContent = mode !== 'dungeon' ? `Caíste en ${mode === 'temple' ? 'el templo' : mode === 'school' ? 'la escuela de magia' : mode === 'island' ? 'la isla' : 'la ciudad'}. Derrotaste ${kills} ${kills === 1 ? 'héroe' : 'héroes'}.` : `Llegaste a la oleada ${wave}. Derrotaste ${kills} ${kills === 1 ? 'héroe' : 'héroes'} y guardaste ${gold} monedas de oro.`;
        const fc = document.getElementById('fromCheck');
        fc.hidden = true;
        startOverDragon();
        document.getElementById('overChips').innerHTML = `<span>🌊 Oleada ${wave}</span><span>⭐ Nv ${Math.max(1, up.lv || 1)}</span><span>⚔️ ${kills}</span><span>🪙 ${gold}</span>`;
        over.style.display = 'flex';
      }, 1200);
    }
  }

  let ovAnim = 0;
  function startOverDragon() { const cvO = document.getElementById('ovDragon'); if (!cvO) return; const id = ++ovAnim, t0 = performance.now(); const loop = () => { if (id !== ovAnim || over.style.display === 'none') return; try { drawOverDragon(cvO, (performance.now() - t0) / 1000); } catch (e) { return; } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  // The same little dragon as in the game (same shapes, colours and outline), lying hurt on the ground: sad eye, a tear, claw cuts as part of its skin, a plaster
  function drawHurtDragon(c, t, rot) {
    const breath = Math.sin(t * 1.6) * .5, green = '#4fbf5a', dark = '#2f8a3f', belly = '#f5d48a', bellyLine = '#d9ad5a', red = '#e8573c';
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    c.translate(0, 10); c.rotate(rot); c.translate(0, -10);
    // tail (limp)
    c.fillStyle = green; c.strokeStyle = dark; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-8, 4); c.quadraticCurveTo(-18, 8, -22, 5); c.lineTo(-18, 7); c.quadraticCurveTo(-13, 10, -6, 9); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = red; c.beginPath(); c.moveTo(-22, 5); c.lineTo(-27, 3); c.lineTo(-24, 9); c.closePath(); c.fill();
    // wings, drooping
    const wing = (ox, oy, s2, col, sag) => { c.fillStyle = col; c.strokeStyle = dark; c.lineWidth = 1.3; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox - 6 * s2, oy - 7 * s2 + sag); c.lineTo(ox - 2 * s2, oy - 4 * s2 + sag * .6); c.lineTo(ox - 9 * s2, oy - 3 * s2 + sag * .8); c.lineTo(ox - 3 * s2, oy); c.lineTo(ox - 7 * s2, oy + 2 * s2); c.lineTo(ox - 1, oy + 2); c.closePath(); c.fill(); c.stroke(); };
    wing(-1, -3, 1.1, '#3ea34c', 3);
    // legs
    c.fillStyle = dark; c.beginPath(); c.ellipse(-5, 11, 4, 3, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(5, 11, 4, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-8, 12, 1.5, 1.5); c.fillRect(-5.5, 12.5, 1.5, 1.5); c.fillRect(2, 12, 1.5, 1.5); c.fillRect(4.5, 12.5, 1.5, 1.5);
    // body and belly
    c.fillStyle = green; c.strokeStyle = dark; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 2, 12 + breath, 11 + breath * .5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = belly; c.beginPath(); c.ellipse(3, 4, 8 + breath, 7.5 + breath * .5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = bellyLine; c.lineWidth = 1; for (let i = -1; i <= 2; i++) { c.beginPath(); c.moveTo(-3, 2 + i * 3); c.quadraticCurveTo(3, 3.5 + i * 3, 9, 2 + i * 3); c.stroke(); }
    c.fillStyle = bellyLine; c.beginPath(); c.arc(4, 6, .9, 0, Math.PI * 2); c.fill();
    // claw cuts on the side of the body: drawn like the game's own lines (thin, same round caps)
    for (const [x0, y0] of [[-9, -3], [-6.5, -4], [-4, -5]]) { c.strokeStyle = '#a02a3a'; c.lineWidth = .9; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 3, y0 + 4.5, x0 + 1, y0 + 9); c.stroke(); c.strokeStyle = 'rgba(255,170,170,.55)'; c.lineWidth = .35; c.beginPath(); c.moveTo(x0 + .6, y0); c.quadraticCurveTo(x0 + 3.6, y0 + 4.5, x0 + 1.6, y0 + 9); c.stroke(); }
    c.fillStyle = '#a02a3a'; for (const [dx, dy] of [[-7.8, 6.5], [-4, 5.5]]) { c.beginPath(); c.ellipse(dx, dy, .45, .75, 0, 0, Math.PI * 2); c.fill(); }
    // spikes
    c.fillStyle = red; for (let i = 0; i < 3; i++) { const sx = -9 + i * 4, sy = -6 - i * 1.6; c.beginPath(); c.moveTo(sx - 2, sy + 2); c.lineTo(sx - 1, sy - 3); c.lineTo(sx + 2, sy + 1); c.closePath(); c.fill(); }
    // front arm
    c.fillStyle = green; c.strokeStyle = dark; c.lineWidth = 1.2; c.beginPath(); c.ellipse(8, 3, 3, 2.3, .5, 0, Math.PI * 2); c.fill(); c.stroke();
    // head, snout, nostril (as in the game)
    const hx = 9, hy = -8;
    c.fillStyle = green; c.strokeStyle = dark; c.lineWidth = 1.5; c.beginPath(); c.ellipse(hx, hy, 8.5, 7.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(hx + 7, hy + 2, 5, 4, 0, 0, Math.PI * 2); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx + 2, hy + 1, 4.5, 5.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = dark; c.beginPath(); c.arc(hx + 10, hy + .5, .9, 0, Math.PI * 2); c.fill();
    c.strokeStyle = dark; c.lineWidth = 1; c.beginPath(); c.moveTo(hx + 6, hy + 5.2); c.quadraticCurveTo(hx + 9, hy + 3.6, hx + 11.5, hy + 5); c.stroke(); // a small, limp mouth
    // horns (the left one chipped)
    c.fillStyle = '#f1e6c8'; c.strokeStyle = '#b9a77a'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(hx - 5, hy - 5); c.quadraticCurveTo(hx - 9, hy - 10, hx - 8, hy - 12); c.lineTo(hx - 6.5, hy - 11); c.lineTo(hx - 5.5, hy - 12.5); c.quadraticCurveTo(hx - 3.5, hy - 9, hx - 2, hy - 6); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(hx, hy - 7); c.quadraticCurveTo(hx - 1, hy - 12, hx + 1, hy - 14); c.quadraticCurveTo(hx + 3, hy - 10, hx + 3, hy - 7); c.closePath(); c.fill(); c.stroke();
    // the eye: the same big white eye with a swirl, like a fainted Pokémon
    c.fillStyle = '#fff'; c.strokeStyle = dark; c.lineWidth = .6; c.beginPath(); c.ellipse(hx + 2.5, hy - 2, 3.4, 3.8, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.save(); c.translate(hx + 2.5, hy - 2); c.rotate(t * 2.2); c.strokeStyle = '#1b1b1b'; c.lineWidth = .55; c.beginPath(); for (let k = 0; k <= 60; k++) { const a2 = k / 60 * Math.PI * 5, r2 = .25 + k / 60 * 2.9; const x = Math.cos(a2) * r2, y = Math.sin(a2) * r2 * 1.1; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    // cheek: a small scratch and a plaster instead of the blush
    c.strokeStyle = '#a02a3a'; c.lineWidth = .8; for (const dx of [0, 1.5]) { c.beginPath(); c.moveTo(hx + 5.5 + dx, hy + 2.4); c.lineTo(hx + 6.6 + dx, hy + 5.2); c.stroke(); }
    c.save(); c.translate(hx - 1.5, hy - 1); c.rotate(-.6); c.fillStyle = '#f6ead0'; c.strokeStyle = '#b09a70'; c.lineWidth = .5; c.beginPath(); c.roundRect(-3.6, -1.3, 7.2, 2.6, 1.2); c.fill(); c.stroke(); c.fillStyle = 'rgba(190,150,100,.55)'; c.fillRect(-1, -1.2, 2, 2.4); c.restore();
    // front wing
    wing(-3, -2, .85, '#5fd06a', 2.5);
    c.restore();
  }
  function drawOverDragon(cvO, t) {
    const c = cvO.getContext('2d'), W2 = cvO.width, H2 = cvO.height; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W2, H2);
    const g = c.createRadialGradient(W2 / 2, H2 - 28, 6, W2 / 2, H2 - 28, 140); g.addColorStop(0, 'rgba(255,120,70,.20)'); g.addColorStop(1, 'rgba(255,120,70,0)'); c.fillStyle = g; c.fillRect(0, 0, W2, H2);
    c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(W2 / 2 + 2, H2 - 26, 92, 11, 0, 0, Math.PI * 2); c.fill();
    const S = 3.3, ox = W2 / 2 - 20, oy = H2 - 62;
    c.save(); c.translate(ox, oy); c.scale(S, S); drawHurtDragon(c, t, .8); c.restore();
    // dizzy stars above where the head ends up
    const hx2 = ox + 19 * S, hy2 = oy - 26 * S;
    for (let i = 0; i < 3; i++) { const a = t * 2.4 + i * 2.094, sx = hx2 + Math.cos(a) * 30, sy = hy2 + Math.sin(a) * 8, r = 6 + Math.sin(a) * 1.2; c.save(); c.translate(sx, sy); c.rotate(t * 1.5 + i); c.fillStyle = '#ffd34a'; c.strokeStyle = '#b8801a'; c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, aa = k / 10 * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
  }
  function spawnCoins(x, y, amount) { // only a few coins fly, but together they carry all the gold
    const n = Math.min(3, Math.max(1, amount)); let left = amount;
    for (let i = 0; i < n; i++) { const v = i === n - 1 ? left : Math.round(amount / n); left -= v; flyingCoins.push({ x, y, vx: (Math.random() - .5) * 80, vy: -60 - Math.random() * 60, t: -i * 0.08 - 0.4, v }); }
  }
  function killHero(h) { // inside an arena god's own little 'city' the old map rules must not apply
    if (city && city.map === 'arena') { const c0 = city; city = null; try { killHeroImpl(h); } finally { city = c0; } } else killHeroImpl(h);
  }
  function killHeroImpl(h) {
    if (h.type === 'wukong' && city && city.map === 'mount') { if (!h.dying) wkFall(h); h.hp = 1; return; } // he doesn't die: he kneels, and the story goes on
    if (h.onKill && h.onKill(h)) return; // a boss that decides for itself what its fall means
    if (h.qz && city && city.map === 'quetzal') { if (!h.serp) { h.hp = Math.max(1, h.maxHp * .5); qzMidStart(h); } else if (!h.dying) qzFall(h); h.hp = Math.max(1, h.hp); return; } // he is never simply killed: first the mirror, then the farewell
    if (h.cp && h.cp.type === 'K' && h.cp.col === 'w' && city && city.map === 'chess') { chWhiteFall(h); return; } // the white king falls (you win when the black one has fallen too)
    if (h.cs && city && city.map === 'rome') { if (!h.dying) csFall(h); h.hp = 1; return; } // Caesar does not simply drop: he says his last words
    if (h.type === 'jester' && city && city.map === 'jester') { if (!h.dying) jbFall(h); h.hp = 1; return; } // he is not killed: he turns small, and the children come
    if (h.type === 'budaAv' && city && city.map === 'mount') { if (!h.dying) bavFall(h); h.hp = 1; return; } // he does not die: he retreats, afraid
    if (h.type === 'wkClone') { h.state = 'dead'; h.deadT = 9; h.hp = 0; burst(h.x, h.y - 14, 14, [255, 220, 120]); smoke.push({ x: h.x, y: h.y - 10, vx: 0, vy: -20, life: 0, max: .5, size: 12 }); return; }
    if (h.type === 'maiden' && h.mclone && !(h.orig && h.orig.dying)) { h.hp = h.maxHp; return; } // the copies can't die
    if (h.type === 'maiden' && h.mclone) { h.state = 'dead'; h.deadT = 9; burst(h.x, h.y - 10, 24, [255, 60, 90]); burst(h.x, h.y - 10, 16, [60, 220, 255]); shake = Math.max(shake, .3); return; } // a copy breaks apart
    if (h.type === 'zeus' && city && !h.finalDeath) { h.hp = 1; h.defeated = true; return; }
    if (h.type === 'athena' && city && !h.finalDeath) { if (h.ph < 4) { h.hp = Math.max(1, h.maxHp * .4); return; } h.hp = 1; if (h.state !== 'down' && h.state !== 'kneel') { h.state = 'kneel'; h.vx = h.vy = 0; h.flipH = 0; h.noSpear = false; city.spearP = null; burst(h.x, h.y - 6, 20, [220, 235, 255]); cine = { t: 0, x: h.x, y: h.y - 20, len: 90, athEnd: true }; } return; }
    if ((h.type === 'ares' || h.type === 'apollo') && city && !h.finalDeath) { // a greater god falls... but doesn't go away
      h.hp = 1; if (h.state !== 'down') { h.state = 'down'; h.vx = h.vy = 0; h.flyH = 0; shake = .5; burst(h.x, h.y - 6, 26, [255, 230, 170]); }
      if (city.gods.every(e => e.state === 'down') && !city.godEndSet) { city.godEndSet = true; cine = { t: 0, x: city.apollo.x, y: city.apollo.y - 20, len: 4.6, godsEnd: true }; } return; }
    if ((h.type === 'herc' || h.type === 'achil') && city && !h.finalDeath) { // a demigod falls... but doesn't go away
      h.hp = 1; if (h.state !== 'down') { h.state = 'down'; h.vx = h.vy = 0; h.flipH = 0; shake = .6; burst(h.x, h.y - 6, 26, [255, 230, 170]); }
      if (city.demi.every(e => e.state === 'down') && !city.demiEndSet) { city.demiEndSet = true; cine = { t: 0, x: city.herc.x, y: city.herc.y - 20, len: 4.6, demiEnd: true }; } return; }
    if (h.type === 'olyGate' && city) { if (city.gateOpen === undefined) { city.gateOpen = 0; h.state = 'dead'; h.deadT = 0; for (let y = 9; y <= 14; y++) for (let x = 25; x <= 30; x++) if (MAP[y][x] === 'D') grid[y][x] = 0; shake = .8; burst(OLY_GX + 20, OLY_GY - 40, 50, [255, 230, 150]); olyFeathers(OLY_GX + 20, OLY_GY - 60, 30); city.flashK = 0; for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: OLY_GX, y: OLY_GY, t: -k * .12, max: 1.2, r: 160, col: '255,230,150' }); } return; } // the gate swings open
    if (h.type === 'hoplite' && city && !h.finalDeath && !h.lock && !(city.guards || []).some(g => g !== h && g.state !== 'dead')) { // the last guard: he tries to warn you
      h.hp = 1; h.lock = true; h.kneel = 1; h.state = 'recover'; h.vx = h.vy = 0; cine = { t: 0, x: h.x, y: h.y - 20, len: 5.2, olyFall: true, g: h }; return; }
    if (h.type === 'hoplite' && h.lock && !h.finalDeath) { h.hp = 1; return; }
    if (h.type === 'ra' && city && !h.finalDeath) { // the sun god does not simply fall
      if (!h.desperate) { h.desperate = 1; h.hp = 1; raRage(h); return; }
      if (h.desperate === 2 && !h.dying) { h.dying = true; h.hp = 1; h.lock = true; h.state = 'walk'; city.rfb = []; cine = { t: 0, x: h.x, y: h.y - 20, len: 4.6, raDeath: true }; return; }
      h.hp = 1; return; }
    if (h.type === 'maiden' && city && !h.finalDeath) { if (!h.dying) { for (const c of city.clones || []) if (c.state !== 'dead') { c.state = 'dead'; c.deadT = 9; burst(c.x, c.y - 10, 24, [255, 60, 90]); burst(c.x, c.y - 10, 16, [60, 220, 255]); } h.dying = true; h.hp = 1; h.lock = true; h.state = 'walk'; city.shuf = null; city.screenGlitch = 0; city.gusts = []; city.aval = null; city.snowfall = []; cine = { t: 0, x: h.x, y: h.y - 20, len: 11.6, maidenDeath: true }; } else h.hp = 1; return; }
    if (h.type === 'elder' && city && !h.finalDeath) { // Ignaroth doesn't simply fall
      if (!h.desperate) { h.hp = h.maxHp * .08; elderDespair(h); return; }
      if (!h.dying) { h.dying = true; h.hp = 1; h.state = 'roar'; h.st = 0; h.firing = false; city.divine = null; city.rain = null; cine = { t: 0, x: h.x, y: h.y - 90, len: 4.8, elderDeath: true }; return; }
      h.hp = 1; return;
    }
    if (h.type === 'shinobi' && (h.fake || h.clone)) { ninjaVanish(h); return; }
    if (h.type === 'kraken' && h.arms) for (const a of h.arms) if (a.state !== 'dead') { a.state = 'dead'; a.deadT = 0; a.hp = 0; }
    if (h.type === 'sage' && h.golem && h.golem.state !== 'dead') { h.hp = 1; return; } // protected by his golem
    if (h.type === 'golden' && city) city.lastGold = { x: h.x, y: h.y };
    if (h.type === 'trident' && city) city.lastTide = { x: h.x, y: h.y };
    if (h.immortal > 0) { h.hp = Math.max(1, h.immHp); return; }
    if (h.type === 'royal' && !h.lastStand) { // one last desperate stand: back to full life
      h.lastStand = true; h.hp = h.maxHp; h.state = 'frenzy'; h.st = 0; h.frT = 0.6; h.kingT = 0;
      vfx.push({ kind: 'flash', x: h.x, y: h.y - 14, t: 0, max: .6, r: 90, col: '255,80,60' });
      burst(h.x, h.y - 10, 40, [255, 90, 60]); shake = .6;
      say('¡El Caballero del Rey se niega a caer!', '#ff6a4a', true);
      return;
    }
    sfx('kill');
    if (endless) { h.state = 'dead'; h.deadT = 0; h.hp = 0; burst(h.x, h.y - 6, 25); endless.kills++; return; }
    if (arena) { h.state = 'dead'; h.deadT = 0; h.hp = 0; burst(h.x, h.y - 6, 25); return; }
    kills++; giveXp(h); brAddKill(h); if (h.dropDeco) decoGrant(h.dropDeco);
    // the evolved goblin minion pockets a coin from every kill it helped with
    if (h.gobHit && minionLevel.gob >= 2) flyingCoins.push({ x: h.x, y: h.y - 4, vx: (Math.random() - .5) * 60, vy: -80, t: -0.3 });
    if (h.type === 'goblin') {
      h.state = 'dead'; h.deadT = 0; h.hp = 0;
      lastGoblin = { x: h.x, y: h.y, face: h.face };
      burst(h.x, h.y - 4, 12, [140, 220, 90]);
      const n = h.carry ? 2 : 1; // your stolen coin comes back, plus one
      for (let i = 0; i < n; i++) flyingCoins.push({ x: h.x, y: h.y - 4, vx: (Math.random() - .5) * 60, vy: -70, t: -i * 0.08 - 0.3 });
      h.carry = false;
      return;
    }
    if (h.type === 'goblinElite' && h.carryGold > 0) {
      const back = Math.floor(h.carryGold * 0.8);
      spawnCoins(h.x, h.y - 8, back);
      h.backGold = back; h.carryGold = 0;
    }
    const kind = { archer: 'bow', knight: 'sword', healer: 'heal', squire: 'shield' }[h.type];
    if (false && kind && minionStore[kind] <= 0 && ++minionProg[kind] >= 5) { // 5 of a kind: that minion is yours for the rest of the run
      minionProg[kind] = 0; minionStore[kind] = 1;
      updateBadge();
      setTimeout(() => say({ bow: '¡Desbloqueaste al esqueleto arquero!', sword: '¡Desbloqueaste al esqueleto espadachín!', heal: '¡Desbloqueaste al sanador oscuro!', shield: '¡Desbloqueaste al esqueleto escudero!' }[kind] + ' Invócalo cuando quieras', '#9fe3c0'), 900);
    }
    h.state = 'dead'; h.deadT = 0; h.hp = 0;
    burst(h.x, h.y - 6, 25);
    for (let i = 0; i < 8; i++) smoke.push({ x: h.x + (Math.random() - .5) * 12, y: h.y - 4, vx: (Math.random() - .5) * 20, vy: -20 - Math.random() * 20, life: 0, max: 1.2 + Math.random(), size: 5 });
    if (h.boss && !h.clone && !h.fake) shake = .5;
    const loot = h.gold !== undefined ? h.gold : h.type === 'shinobi' ? 70 : h.type === 'royal' ? 80 : h.type === 'flecha' ? 60 : h.boss ? 40 : h.mini ? 20 : 4 + wave + (h.type === 'archer' ? 1 : h.type === 'healer' || h.type === 'squire' ? 2 : 0);
    if (!h.noLoot) spawnCoins(h.x, h.y - 4, loot); // (Dungeon Story's enemies give no gold: they have their own rewards)
    if (!h.noLoot) { // the right name for every boss
      const OWN = city && ((city.map === 'ice' && h.type === 'maiden') || h.mclone || (city.map === 'forest' && h.type === 'darkness') || ((city.map === 'pirate' || city.map === 'v2pirata') && h.type === 'kraken') || (city.map === 'rival' && h.type === 'elder') || (city.map === 'desert' && h.type === 'ra')); // these maps announce their own victory
      const NAME = { tudi: 'a Tudi, el Dios de la Tierra', ra: 'a Ra', boss: 'al Campeón', royal: 'al Caballero del Rey', flecha: 'a La Flecha', trident: 'al Señor de las Mareas', sage: 'al Sabio', shaolin: 'al Monje Shaolin', darkness: 'a La Oscuridad', beast: 'a Mordrak', shinobi: 'al Maestro de las Sombras', kraken: 'al Kraken', elder: 'a Ignaroth', mage: 'al Mago' }[h.type];
      const crystal = '';
      if (OWN || h.type === 'krakenArm') {}
      else if (h.type === 'golden' && h.br) { const left = heroes.filter(o => o !== h && o.br && o.state !== 'dead').length; say(left ? `¡Cayó ${BR_NAME[h.gv]}! +${loot} oro` : `¡Venciste a los Hermanos Cazadragones! +${loot} oro`, '#ffd34a'); }
      else if (h.type === 'golden') { const left = heroes.filter(o => o !== h && o.type === 'golden' && o.state !== 'dead').length; say(left ? `¡Cayó un Caballero Dorado! Quedan ${left}. +${loot} oro` : `¡Venciste a los Caballeros Dorados! +${loot} oro`, '#ffd34a'); }
      else if (h.type === 'goblinElite') say(`¡Venciste al duende élite!` + (h.backGold ? ` Recuperas ${h.backGold} de oro` : ''));
      else if (NAME) say(`¡Venciste ${NAME}! +${loot} oro${crystal}`);
      else if (h.boss || h.mini) say(`¡Jefe derrotado! +${loot} oro${crystal}`);
      else if (mode === 'wild') say(`¡${{ slime: 'Slime', rabbit: 'Conejo', wolf: 'Lobo', bear: 'Oso', axeman: 'Hachero', knight: 'Caballero', archer: 'Arquero', squire: 'Escudero', healer: 'Curandero', golem: 'Gólem' }[h.slime ? 'slime' : h.type] || 'Enemigo'} derrotado! +${loot} oro`);
      else say(`¡Héroe derrotado! +${loot} oro`);
    }
  }

  function update(dt) {
    if (shopOpen || restAsk || (endless && (endless.picking || endless.paused))) { for (const t of torches) t.t += dt; return; }
    if (arena) updateArena(dt); else updateDragon(dt);
    merchUpdate(dt); miniUpdate(dt);
    if (endless) updateEndless(dt);
    if (mode === 'dungeon') { if (bigD) { bigGates(); decoUpdate(dt); } else grid[7][5] = calm ? 0 : 1; if (calm) updateHub(); else if (waveActive) { topWave = Math.max(topWave, wave); if (wave > bestWave) { bestWave = wave; try { localStorage.setItem(SK('best'), String(bestWave)); } catch (e) {} } } } // the door to the portal room only opens in peaceful mode
    updateHeroes(dt);
    if (TUT) tutUpdate(dt);
    if (!cine) updateMinions(dt);
    updateAwakening(dt);
    if (arena) {
      arenaRun(['rains', 'bombs', 'shocks', 'blasts'], () => updateFlechaFx(dt));
      arenaRun(['puddles', 'splashes'], () => updateWater(dt));
      arenaRun(['rays'], () => updateRays(dt));
      arenaRun(['qmeteors'], () => updateQMeteors(dt));
    } else { updateFlechaFx(dt); updateWater(dt); updateRays(dt); updateQMeteors(dt); }
    if (arena) arenaRun(['lashes'], () => updateForestFx(dt)); else updateForestFx(dt);
    if (arena) arenaRun(['kunais'], () => updateKunais(dt)); else updateKunais(dt);
    updateChests(dt);
    updateQuick();
    if (trans) { trans.t += dt; if (trans.t >= 0.35 && !trans.done) { trans.done = true; doTravel(trans.to); } if (trans.t >= 0.75) trans = null; }
    if (cine && cine.sage) {
      if (!cine.spawned) { cine.spawned = true; city.spawned = true; spawnHero('sage', cine.x, cine.y); { const g = heroes[heroes.length - 1]; g.maxHp = g.hp = bossPool(BOSS_LV.school, 25); g.dmg = bossDmgAt(BOSS_LV.school); } }
      for (const h of heroes) if (h.descend > 0) {
        h.t += dt; h.descend = Math.max(0, h.descend - dt);
        if (Math.random() < .6) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - h.descend * 90 - Math.random() * 30, vx: 0, vy: 30, life: 0, max: .6, col: [255, 225, 150] });
        for (const o of [dragon, ...minions]) { const ax = o.x - h.x, ay = o.y - h.y, al = Math.hypot(ax, ay) || 1; if (al < 70) { const nx = o.x + ax / al * 160 * dt, ny = o.y + ay / al * 160 * dt; if (!solidAt(nx, ny)) { o.x = nx; o.y = ny; } } }
        if (h.descend <= 0) { shake = .5; burst(h.x, h.y, 40, [255, 225, 150]); say('¡El Sabio!', '#ffe08a', true); }
      }
    }
    if (cine && cine.tide && !cine.spawned && cine.t > 2.0) {
      cine.spawned = true; city.spawned = true;
      spawnHero('trident', 49.1 * TILE, 5.5 * TILE); { const t = heroes[heroes.length - 1]; t.maxHp = t.hp = bossPool(BOSS_LV.island, 40); t.dmg = bossDmgAt(BOSS_LV.island); }
      for (const o of [dragon, ...minions]) if (Math.hypot(o.x - 49.1 * TILE, o.y - 5.5 * TILE) < 50) { o.x = Math.max(2 * TILE, 49.1 * TILE - 56); } // make room on the shore
      for (let k = 0; k < 40; k++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 140; sparks.push({ x: 50.5 * TILE, y: 5.5 * TILE, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0, max: .7, col: [150, 210, 255] }); }
      splashes.push({ x: 50.6 * TILE, y: 5.6 * TILE, t: 0, big: true }); shake = .5;
      say('¡El Señor de las Mareas!', '#9ad8ff', true);
    }
    if (cine && cine.gold && !cine.spawned && cine.t > 0.7) { // the castle door opens and the Golden Knights march out
      cine.spawned = true; city.spawned = true; city.doorOpen = true;
      [['bsword', 58.4, 5.0], ['bshield', 59.6, 6.0]].forEach(([v, cx, cy], i) => { // the two brothers (17e_brothers.js)
        spawnHero('golden', (61.4 + i * 0.25) * TILE, cy * TILE);
        brSetup(heroes[heroes.length - 1], v, cx * TILE);
      });
      shake = .4;
    }
    if (cine) for (const h of heroes) if (h.state === 'perch') { // the monk leaps off his rock; everything shakes when he lands
      h.t += dt;
      if (cine.t > 1.2) {
        const k = Math.min(1, (cine.t - 1.2) / 0.7);
        h.x = h.px0 + (h.landX - h.px0) * k; h.y = h.py0 + (h.landY - h.py0) * k;
        h.jumpH = 50 * (1 - k) + Math.sin(k * Math.PI) * 40;
        if (k >= 1) {
          h.state = 'walk'; h.st = 0; h.jumpH = 0; shake = 1;
          shocks.push({ x: h.x, y: h.y + 6, t: 0 }); burst(h.x, h.y + 4, 40, [200, 170, 120]);
          for (let k2 = 0; k2 < 12; k2++) smoke.push({ x: h.x + (Math.random() - .5) * 60, y: h.y + 6, vx: (Math.random() - .5) * 60, vy: -20, life: 0, max: 1, size: 7 });
          if (navigator.vibrate) navigator.vibrate(120);
          say('¡El Monje Shaolin!', '#ffb04a', true);
        }
      }
    }
    if (cine) for (const h of heroes) if (h.fadeIn > 0) h.fadeIn = Math.max(0, h.fadeIn - dt);
    if (cine && cine.darkIn && !cine.said && cine.t > 1.6) { cine.said = true; shake = .6; say('¡La Oscuridad!', '#c08aff', true); }
    if (cine && (cine.dark || cine.darkIn) && cine.t < 1.2 && Math.random() < .8) { const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 60; sparks.push({ x: cine.x + Math.cos(a) * r, y: cine.y + Math.sin(a) * r * .5, vx: -Math.cos(a) * 120, vy: -Math.sin(a) * 60, life: 0, max: .6, col: [150, 80, 230] }); }
    if (cine && cine.dark) {
      if (!cine.spawned && cine.t > 1) {
        cine.spawned = true; city.spawned = true;
        spawnHero('darkness', cine.x, cine.y); heroes[heroes.length - 1].fadeIn = 1.6;
        shake = .7; vfx.push({ kind: 'flash', x: cine.x, y: cine.y - 20, t: 0, max: .6, r: 110, col: '150,70,255' });
        say('¡La Oscuridad!', '#c08aff', true);
      }
    }
    if (cine && cine.pool && !cine.pool.done && cine.t > 2) { // the Sea Lord bursts out of the pool
      const P = cine.pool; P.done = true;
      spawnHero('trident', P.x, P.y); const h = heroes[heroes.length - 1];
      h.team = P.team; h.inv = 0; h.main = true; h.face = -P.side;
      for (let k = 0; k < 40; k++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 140; sparks.push({ x: P.x, y: P.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0, max: .7, col: [150, 210, 255] }); }
      splashes.push({ x: P.x, y: P.y + 4, t: 0, big: true }); shake = .5;
      say('¡El Señor de las Mareas!', '#9ad8ff', true);
    }
    if (cine && cine.arena) for (const h of heroes) if (h.descend > 0) { // the Sage floating down in the arena
      h.t += dt; h.descend = Math.max(0, h.descend - dt);
      if (Math.random() < .6) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - h.descend * 90 - Math.random() * 30, vx: 0, vy: 30, life: 0, max: .6, col: [255, 225, 150] });
      if (h.descend <= 0) { shake = .5; burst(h.x, h.y, 40, [255, 225, 150]); say('¡El Sabio!', '#ffe08a', true); }
    }
    if (cine && (cine.gold || cine.arena)) for (const h of heroes) if (h.enterTo) {
      h.t += dt;
      const dir = Math.sign(h.enterTo - h.x);
      if (Math.abs(h.enterTo - h.x) > 2) { h.x += dir * 48 * dt; h.vx = dir * 48; h.face = dir; } else { h.vx = 0; h.enterTo = null; }
    }
    updateNinjaScenes(dt); updateKrakenScene(dt);
    if (cine && cine.coldIn) { const c = cine, h = c.coldIn, t = c.t; h.t += dt; // the Maiden: a freezing wind, frost spreading on the floor, and she forms out of the snow
      h.divA = Math.max(0, Math.min(1, (t - .9) / 1));
      if (t > .1 && t < 2.1 && Math.random() < dt * 70) { const a = Math.random() * 6.283, r = 120 * (1 - (t - .1) / 2) + 8; sparks.push({ x: h.x + Math.cos(a) * r, y: h.y - 10 + Math.sin(a) * r * .6, vx: -Math.cos(a) * 45 + 25, vy: -Math.sin(a) * 25, life: 0, max: .55, col: [225, 240, 255] }); }
      if (t > 1.9 && !c.ev) { c.ev = true; shake = .3; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 6, t: -k * .12, max: .9, r: 140, col: '200,230,255' }); burst(h.x, h.y - 10, 36, [220, 240, 255]); sfx('brazier'); say('¡La Doncella de las Nieves!', '#cfe8ff', true); }
      if (t > 3.55 && !c.done) { c.done = true; h.lock = false; h.divine = 0; h.divA = undefined; h.state = 'walk'; h.st = 0; h.scripted = false; h.frostFade = 1.5; } }
    if (cine && cine.divineIn) { const c = cine, T = c.divineIn, t = c.t, ST = c.divStart || .5, sp = c.divSpark || [255, 225, 150]; // gods come down from the sky
      T.forEach((h, i) => { const t0 = ST + i * .4, t1 = t0 + 1; h.t += dt; const q = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))), e = 1 - Math.pow(1 - q, 3), lift = 420 * (1 - e); h[(h.type === 'herc' || h.type === 'achil') ? 'flyH' : 'dvLift'] = lift; h.divA = Math.min(1, q * 3);
        if (t > t0 && q < 1 && Math.random() < dt * 40) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - lift - Math.random() * 30, vx: (Math.random() - .5) * 20, vy: 40, life: 0, max: .6, col: sp });
        if (q >= 1 && !h.landed) { h.landed = true; h.flyH = 0; h.dvLift = 0; h.divA = 1; shake = Math.max(shake, .5); burst(h.x, h.y, 40, sp); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 6, t: -k * .12, max: .9, r: 130, col: c.divRipple || '255,225,150' }); sfx('brazier'); } });
      if (t > ST + 1.8 && !c.said) { c.said = true; say(c.divTitle || '¡Los dioses!', c.divTitleCol || '#ffd34a', true); }
      if (t > 3.55 && !c.done) { c.done = true; for (const h of T) { h.lock = false; h.divine = 0; h.state = 'walk'; h.st = 0; h.flyH = 0; h.dvLift = 0; h.divA = undefined; h.scripted = false; if (h.pose === 'proud') h.pose = ''; } } }
    if (cine && cine.zeusInArena) { const c = cine, h = c.zeusInArena, t = c.t; h.t += dt; // Zeus: thunder, and he is there
      const Cx = h.actx = h.actx || { map: 'arena', arcs: [], ar: [], fp: [], strikes: [] };
      withCity(Cx, () => { zSetBounds(true); Cx.zeus = h; if (t > .6 && !c.go) { c.go = true; startZeusFight(); h.lock = true; h.alpha = 0; } zUpdateFx(dt); for (const a of Cx.arcs) a.t += dt; });
      if (c.go) h.alpha = Math.min(1, (t - .6) / .5);
      if (t > 1.5 && !c.said) { c.said = true; say('¡ZEUS, EL REY DE LOS DIOSES!', '#ffe27a', true); }
      if (t > 3.55 && !c.done) { c.done = true; h.lock = false; } }
    if (cine && cine.raIn) { const c = cine, h = c.raIn, t = c.t; h.t += dt; // Ra: a raised hand, and a little sun is born
      if (!c.done) { h.lock = true; h.state = 'walk'; h.pose = (t > .5 && t < 2.1) ? 'raise' : 'cross'; h.sunK = t < .5 ? 0 : Math.min(1, (t - .5) / 1.5); }
      if (t > .5 && t < 2.0 && h.sx !== undefined && Math.random() < dt * 40) sparks.push({ x: h.sx + (Math.random() - .5) * 60, y: h.sy + (Math.random() - .5) * 60, vx: 0, vy: 0, life: 0, max: .45, col: [255, 210, 90] });
      if (t > 2.1 && !c.ev) { c.ev = true; shake = .3; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.sx || h.x, y: (h.sy || h.y) + 6, t: -k * .12, max: .9, r: 120, col: '255,210,90' }); burst(h.sx || h.x, h.sy || h.y, 30, [255, 220, 120]); say('¡RA, EL DIOS DEL SOL!', '#ffcf5a', true); }
      if (t > 3.55 && !c.done) { c.done = true; h.lock = false; h.sunK = 1; h.state = 'walk'; h.pose = 'cross'; } }
    if (cine && cine.elderIn) { const c = cine, h = c.elderIn; h.t += dt; // the arena: he lands, then roars
      if (c.t < 1.8) { h.flyH = Math.max(0, 360 * (1 - c.t / 1.8)); if (Math.random() < .5) smoke.push({ x: h.x + (Math.random() - .5) * 90, y: h.y + 6, vx: (Math.random() - .5) * 90, vy: -8, life: 0, max: .8, size: 5 }); }
      else if (!c.landed) { c.landed = true; h.flyH = 0; shake = .6; for (let k = 0; k < 24; k++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 120; smoke.push({ x: h.x + Math.cos(a) * 30, y: h.y + 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .4, life: 0, max: .9, size: 6 }); } }
      if (c.t > 2 && !c.roar) { c.roar = true; h.state = 'roar'; h.st = 0; shake = .8; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y - 30, t: -k * .12, max: .8, r: 160, col: '255,120,50' }); }
      if (c.roar) h.st += dt; if (c.t > 2.9) { h.arenaIn = false; h.state = 'walk'; h.st = 0; } }
    if (cine) { cine.t += dt; if (cine.t > 0.4 && cine.t < BOSS_OPEN && !cine.len) shake = Math.max(shake, .06); if (cine.t >= (cine.len || CINE_LEN)) cine = null; }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i]; it.t += dt;
      if (!dragon.dead && Math.hypot(it.x - dragon.x, it.y - dragon.y) < 22) {
        items.splice(i, 1);
        if (it.kind === 'tooth' || it.kind === 'gem') { grantItem(it.kind); burst(it.x, it.y - 6, 30, it.kind === 'gem' ? [255, 215, 90] : [220, 235, 255]); continue; }
        grantItem(it.kind); burst(it.x, it.y - 6, 30, [255, 215, 90]); sfx('pick');
      }
    }
    shake = Math.max(0, shake - dt);
    bannerT = Math.max(0, bannerT - dt);

    for (let i = fire.length - 1; i >= 0; i--) {
      const p = fire[i];
      p.life += dt;
      p.vx *= 1 - dt * 2.2; p.vy *= 1 - dt * 2.2; p.vy -= 25 * dt;
      const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt;
      if (solidAt(nx, ny)) {
        if (p.hot && mode !== 'dungeon') { // your fire sets houses, shelves and palms ablaze
          const tx = Math.floor(nx / TILE), ty = Math.floor(ny / TILE);
          const r = houseRects.find(r => !r.ruined && tx >= r.x0 && tx <= r.x1 && ty >= r.y0 && ty <= r.y1);
          if (r) { r.burn = Math.max(r.burn, 3.5); r.scorch = Math.min(r.sturdy ? .92 : 1, r.scorch + 0.004); if (r.scorch >= 1 && !r.sturdy) collapse(r); }
          const pm = palms.find(q => q.tx === tx && q.ty === ty);
          if (pm && pm.scorch < 1) { pm.burn = Math.max(pm.burn, 3); pm.scorch = Math.min(1, pm.scorch + 0.012); }
        }
        p.vx *= -0.2; p.vy *= -0.2; p.life += .08;
        if (Math.random() < .3) sparks.push({ x: p.x, y: p.y, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 120, life: 0, max: .3 });
      } else { p.x = nx; p.y = ny; }
      p.size += dt * 22;
      heatAt(p);
      if (p.life > p.max) {
        if (!p.ns && Math.random() < .3) smoke.push({ x: p.x, y: p.y, vx: p.vx * .2, vy: -15, life: 0, max: .8 + Math.random() * .6, size: p.size * .6 });
        fire.splice(i, 1);
      }
    }
    for (let i = smoke.length - 1; i >= 0; i--) {
      const s = smoke[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.size += dt * 10;
      if (s.life > s.max) smoke.splice(i, 1);
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 200 * dt;
      if (s.life > s.max) sparks.splice(i, 1);
    }
    if (mode !== 'dungeon') { for (const c of flyingCoins) if (c.t >= 0) { c.done = true; gold += c.v || 1; } flyingCoins = flyingCoins.filter(c => !c.done); }
    // loot coins pop out, then fly to the gold pile
    for (let i = flyingCoins.length - 1; i >= 0; i--) {
      const c = flyingCoins[i];
      c.t += dt;
      if (c.t < 0) { c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 260 * dt; c.vx *= .96; continue; }
      const ax = GOLD_X - c.x, ay = GOLD_Y - c.y, al = Math.hypot(ax, ay);
      const sp = 140 + c.t * 400;
      if (al < 8 || sp * dt >= al || c.t > 4) { flyingCoins.splice(i, 1); gold += c.v || 1; sfx('coin'); chestOpen = 1.2; burst(GOLD_X, GOLD_Y - 8, 3, [255, 220, 90]); continue; }
      c.x += ax / al * sp * dt; c.y += ay / al * sp * dt;
    }
    for (const t of torches) t.t += dt;
    chestOpen = Math.max(0, chestOpen - dt);
    for (const b of barrels) {
      if (b.burning > 0 && !b.dead) {
        b.burning -= dt; b.hp -= dt * 4;
        if (Math.random() < .5) fire.push({ x: b.x + (Math.random() - .5) * 14, y: b.y - 8, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 30, life: 0, max: .4, size: 3, hot: false });
        if (b.hp <= 0) breakBarrel(b);
      }
    }
  }

