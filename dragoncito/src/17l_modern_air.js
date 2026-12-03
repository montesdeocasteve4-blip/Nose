  // ===== La era moderna (part 2): rammers, the outskirts, the air interception and the TikToker =====
  const MX_RADIO = {
    c1: ['TORRE', 'Objetivo avanza hacia las afueras. Interceptar con todo lo disponible.'],
    c2: ['HALCÓN-1', 'Contacto visual. Armas libres.'],
    c3: ['HALCÓN-2', 'Entro por el flanco. Cúbreme la cola.'],
    c4: ['ÁGUILA-3', 'En posición sobre el objetivo. Fuego de supresión.'],
    run: ['HALCÓN-1', 'Pasada de ametrallamiento. Dentro.'],
    run2: ['HALCÓN-2', 'Pasada en curso. Mantén la distancia.'],
    pinza: ['HALCÓN-1', '¡Pinza! Entramos por ambos lados.'],
    msl: ['HALCÓN-2', 'Misiles fuera.'],
    rkt: ['ÁGUILA-3', 'Cohetes lanzados. Corrijan el tiro.'],
    jdown: ['HALCÓN-1', 'Compañero abatido. Mantengan formación.'],
    hdown: ['TORRE', 'Helicóptero caído. Nos replegamos.'],
    clear: ['TORRE', 'Todas las unidades, cesen el ataque. Retirada.']
  };
  function mxRadio(k) { const A = city.md.air; if (!A) return; A.radio = { k, t: 0 }; }
  // ---------- patrol cars that ram you ----------
  function mxRamWave(n, fromX) {
    const R = city.md, d = dragon, T = TILE;
    for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, x = mdClamp(d.x + side * (300 + i * 40), 3 * T, (COLS - 3) * T), y = (i % 2 ? 12 : 14) * T; R.rams.push({ x, y, rot: side > 0 ? Math.PI : 0, st: 'in', t: i * .5, hp: 50, vx: 0, vy: 0, police: true, col: '#f4f4f6' }); }
    mdNews('ram'); mdSnd('siren');
  }
  function mxRamTick(dt) {
    const R = city.md, d = dragon, T = TILE, hot = fire.filter(p => p.hot);
    for (let i = R.rams.length - 1; i >= 0; i--) {
      const c = R.rams[i]; c.t += dt; const dx = d.x - c.x, dy = d.y - c.y, dist = Math.hypot(dx, dy) || 1;
      for (const p of hot) if (Math.abs(p.x - c.x) < 24 && Math.abs(p.y - c.y) < 14) c.hp -= 1.4;
      let crash = c.hp <= 0, hit = false;
      if (c.st === 'in') { if (c.t > 0) { c.rot = Math.atan2(dy, dx); c.vx = Math.cos(c.rot) * 170; c.vy = Math.sin(c.rot) * 170; } if (c.t > 1.1) { c.st = 'tele'; c.t = 0; c.vx = c.vy = 0; mdSnd('siren'); } }
      else if (c.st === 'tele') { c.rot = Math.atan2(dy, dx); c.ax = Math.cos(c.rot); c.ay = Math.sin(c.rot); if (c.t > .8) { c.st = 'charge'; c.t = 0; } }
      else if (c.st === 'charge') { c.vx = c.ax * 440; c.vy = c.ay * 440; if (!d.dead && !d.fly && dist < 28) { hit = true; if (d.inv <= 0) hurtDragon({ x: c.x, y: c.y, dmg: Math.max(1, bossDmgAt(BOSS_LV.modern || 94) * .85) }); if (d.inv <= 0) nudge(d, c.ax, c.ay, 420, .22); shake = Math.max(shake, .8); } if (c.t > 1.2) { c.st = 'idle'; c.vx = c.vy = 0; } }
      if (c.t >= 0) { const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (solidAt(nx, ny) && c.st === 'charge') { crash = true; mdHurtB(nx, ny, .1); } else { c.x = nx; c.y = ny; } }
      if (c.st === 'idle') { R.veh.push({ x: c.x, y: c.y, rot: c.rot, police: true, col: '#f4f4f6', hp: Math.max(10, c.hp), heat: 0, burn: 0, dead: false }); R.rams.splice(i, 1); continue; }
      if (crash || hit) { R.rams.splice(i, 1); mdBoom(c.x, c.y, 36, 0); R.veh.push({ x: c.x, y: c.y, rot: c.rot, police: true, col: '#f4f4f6', hp: 0, heat: 0, burn: 6, dead: true }); }
    }
  }
  function mxRamDraw(c, time) {
    if (c.t < 0) return; mdDrawPoliceCar(c, time * 2);
    if (c.st === 'tele' || c.st === 'in') { const q = c.st === 'tele' ? Math.min(1, c.t / .8) : 0; ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = `rgba(255,50,40,${.08 + .22 * q})`; ctx.fillRect(20, -16, 460, 32); ctx.strokeStyle = `rgba(255,150,110,${.35 + .5 * q})`; ctx.lineWidth = 1.6; ctx.strokeRect(20, -16, 460, 32); ctx.restore(); }
  }
  // ---------- the outskirts: fields, the highway and the forest ----------
  function mxPaint(m) {
    const T = TILE, X0 = 126 * T, W0 = COLS * T, H0 = ROWS * T;
    m.fillStyle = '#4a8a3c'; m.fillRect(X0, 0, W0 - X0, H0);
    for (let k = 0; k < 700; k++) { const q = hash(k, 301); m.fillStyle = q < .5 ? `rgba(20,70,26,${.1 + q * .14})` : `rgba(140,200,80,${.05 + q * .1})`; m.beginPath(); m.ellipse(X0 + hash(k, 302) * (W0 - X0), hash(k, 303) * H0, 20 + q * 50, 8 + q * 22, hash(k, 304) * 3, 0, 6.3); m.fill(); }
    for (let k = 0; k < 1600; k++) { const x = X0 + hash(k, 305) * (W0 - X0), y = hash(k, 306) * H0; m.strokeStyle = hash(k, 307) < .5 ? '#2a6a30' : '#68b858'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(x, y); m.lineTo(x + 1.5, y - 5); m.moveTo(x + 3, y); m.lineTo(x + 4.5, y - 6); m.stroke(); }
    for (const [fx, fy, fw, fh, c1, c2] of [[142, 3, 3, 7, '#7aa840', '#5a8a30'], [150, 11.5, 0, 0, 0, 0], [174, 11.5, 0, 0, 0, 0], [132, 12, 0, 0, 0, 0]]) { if (!fw) continue; }
    for (const [fx, fy, fw, fh, c1, c2] of [[130, 22, 14, 2, '#c8b45a', '#a89a3e'], [164, 2.5, 12, 3, '#7aa840', '#5a8a30'], [150, 21, 14, 2.4, '#c8b45a', '#a89a3e'], [180, 21, 8, 2.4, '#7aa840', '#5a8a30']]) { m.fillStyle = c1; m.fillRect(fx * T, fy * T, fw * T, fh * T); m.fillStyle = c2; for (let x = fx * T; x < (fx + fw) * T; x += 10) m.fillRect(x, fy * T, 3, fh * T); m.strokeStyle = 'rgba(30,24,10,.5)'; m.lineWidth = 2; m.strokeRect(fx * T, fy * T, fw * T, fh * T); }
    m.fillStyle = '#8a6a40'; m.fillRect(146 * T, 2 * T, 2 * T, 22 * T); m.fillStyle = 'rgba(40,24,10,.25)'; for (let y = 2 * T; y < 24 * T; y += 18) m.fillRect(146 * T + 6 + hash(y, 3) * 30, y, 6, 12);
    m.fillStyle = '#a09a8a'; m.fillRect(X0, 10.7 * T, W0 - X0, 4.6 * T); m.fillStyle = '#3a3d45'; m.fillRect(X0, 11 * T, W0 - X0, 4 * T);
    for (let k = 0; k < 120; k++) { const q = hash(k, 311); m.fillStyle = q < .5 ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.04)'; m.beginPath(); m.ellipse(X0 + hash(k, 312) * (W0 - X0), 11 * T + hash(k, 313) * 4 * T, 14 + q * 30, 4 + q * 8, 0, 0, 6.3); m.fill(); }
    m.strokeStyle = '#e8c840'; m.lineWidth = 3; m.setLineDash([22, 16]); m.beginPath(); m.moveTo(X0, 13 * T); m.lineTo(W0, 13 * T); m.stroke(); m.setLineDash([]); m.strokeStyle = 'rgba(240,240,235,.7)'; m.lineWidth = 2; m.beginPath(); m.moveTo(X0, 11.2 * T); m.lineTo(W0, 11.2 * T); m.moveTo(X0, 14.8 * T); m.lineTo(W0, 14.8 * T); m.stroke();
    m.strokeStyle = '#5a4630'; m.lineWidth = 2; for (const fy of [10.3, 15.7]) { m.beginPath(); m.moveTo(X0, fy * T - 5); m.lineTo(W0, fy * T - 5); m.moveTo(X0, fy * T + 1); m.lineTo(W0, fy * T + 1); m.stroke(); for (let x = X0; x < W0; x += 22) { m.fillStyle = '#4a3a28'; m.fillRect(x, fy * T - 8, 3, 12); } }
    let px0 = 0, py0 = 0; for (let x = 128; x < 188; x += 8) { const px = x * T, py = 10 * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 5, py + 6, 8, 3, 0, 0, 6.3); m.fill(); m.strokeStyle = '#3a2a1a'; m.lineWidth = 4; m.beginPath(); m.moveTo(px, py + 4); m.lineTo(px, py - 54); m.stroke(); m.lineWidth = 3; m.beginPath(); m.moveTo(px - 12, py - 48); m.lineTo(px + 12, py - 48); m.stroke(); m.strokeStyle = 'rgba(20,20,24,.7)'; m.lineWidth = 1.3; if (px0) for (const o of [-12, 0, 12]) { m.beginPath(); m.moveTo(px0 + o, py0 - 48); m.quadraticCurveTo((px0 + px) / 2 + o, py0 - 38, px + o, py - 48); m.stroke(); } px0 = px; py0 = py; }
    m.fillStyle = '#2a5a8a'; m.beginPath(); m.ellipse(180 * T, 5.5 * T, 70, 38, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.2)'; m.beginPath(); m.ellipse(176 * T, 5 * T, 26, 6, 0, 0, 6.3); m.fill(); m.strokeStyle = '#2a4a24'; m.lineWidth = 2; m.stroke();
    m.fillStyle = '#4a3a28'; m.fillRect(126.6 * T, 9.1 * T, 4, 14); m.fillRect(128.4 * T, 9.1 * T, 4, 14); m.fillStyle = '#2a6a3a'; m.fillRect(126.2 * T, 7.7 * T, 2.7 * T, 1.5 * T); m.strokeStyle = '#e8e8e0'; m.lineWidth = 2; m.strokeRect(126.2 * T + 3, 7.7 * T + 3, 2.7 * T - 6, 1.5 * T - 6); m.fillStyle = '#fff'; m.font = 'bold 13px system-ui'; m.textAlign = 'center'; m.fillText('AFUERAS', 127.55 * T, 8.4 * T); m.font = '11px system-ui'; m.fillText('↑ Campo', 127.55 * T, 8.85 * T);
    for (const [y0, y1] of [[-.5, 2.6], [23.4, 26.5]]) for (let k = 0; k < 150; k++) { const x = X0 + hash(k, y0 + 321) * (W0 - X0), y = (y0 + hash(k, y1 + 322) * (y1 - y0)) * T, r = 14 + hash(k, 323) * 12; m.fillStyle = '#0c2a12'; m.beginPath(); m.arc(x, y, r + 2, 0, 6.3); m.fill(); m.fillStyle = `rgb(${24 + hash(k, 324) * 24 | 0},${90 + hash(k, 325) * 50 | 0},${34 + hash(k, 326) * 24 | 0})`; m.beginPath(); m.arc(x, y, r, 0, 6.3); m.fill(); m.fillStyle = 'rgba(210,255,170,.12)'; m.beginPath(); m.arc(x - r * .25, y - r * .3, r * .45, 0, 6.3); m.fill(); }
  }
  // ---------- the air force ----------
  function mxJetSpawn(x, y, i) { spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(80, Math.round(bossPool(BOSS_LV.modern || 94, 10))); return mdMilBase(h, { air: 'jet', r: 30, maxHp: HP, hp: HP, ang: 0, ms: 'cine', cd: 3 + i * 1.6, ph: i * Math.PI, wt: 0, nm: 'HALCÓN-' + (i + 1), col: i ? '#3aa8e0' : '#e0a020', ai: mxJetAI, drawFn: () => {} }); }
  function mxHeliSpawn(x, y) { spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(100, Math.round(bossPool(BOSS_LV.modern || 94, 12))); return mdMilBase(h, { air: 'heli', r: 26, maxHp: HP, hp: HP, ang: Math.PI / 2, ms: 'cine', cd: 2.5, ph: 1, wt: 0, nm: 'ÁGUILA-3', ai: mxHeliAI, drawFn: () => {} }); }
  function mxJetAI(h, dt) {
    const A = city.md.air; if (!A || !A.fight) return; const d = dragon;
    if (h.state === 'dead') return; h.t += dt; h.cd -= dt;
    const orbit = () => { h.ph += dt * .68; const nx = A.cx + Math.cos(h.ph) * 200, ny = A.cy + Math.sin(h.ph) * 215; if (Math.hypot(nx - h.x, ny - h.y) > 1) h.ang = Math.atan2(ny - h.y, nx - h.x); h.x = nx; h.y = ny; };
    if (h.ms === 'orbit') { orbit(); if (h.cd <= 0 && !d.dead) { const other = A.jets.find(j => j !== h && j.state !== 'dead'); if (A.pinzaCd <= 0 && other && other.ms === 'orbit' && A.runLock <= 0) mxPinza(); else if (A.runLock <= 0 && Math.random() < .55) mxStrafe(h, 0); else { h.ms = 'msl'; h.wt = 0; } } }
    else if (h.ms === 'msl') { orbit(); h.wt += dt; if (h.wt > .6) { mxMissiles(h); h.ms = 'orbit'; h.cd = 5 + Math.random() * 2; mxRadio('msl'); } }
    else if (h.ms === 'tele') { h.wt += dt; if (h.wt >= h.tdur) { h.ms = 'run'; h.wt = 0; h.fT = 0; mdSnd('flyby'); } }
    else if (h.ms === 'run') { h.x += Math.cos(h.dir) * 420 * dt; h.y += Math.sin(h.dir) * 420 * dt; h.ang = h.dir; h.fT -= dt; if (h.fT <= 0) { h.fT = .05; const sp = (Math.random() - .5) * .03; A.bul = A.bul || 0; city.md.bul.push({ x: h.x + Math.cos(h.dir) * 20, y: h.y + Math.sin(h.dir) * 20, vx: Math.cos(h.dir + sp) * 900, vy: Math.sin(h.dir + sp) * 900, t: 0, dmg: mdCopDmg() * 1.3, air: true }); } h.wt += dt; if (h.wt > 2.6) { h.ms = 'orbit'; h.cd = 4.5 + Math.random() * 2; h.ph = Math.random() * 6.3; } }
  }
  function mxStrafe(h, delay) {
    const A = city.md.air, d = dragon, v = Math.random() < .6, dir = v ? (Math.random() < .5 ? Math.PI / 2 : -Math.PI / 2) + (Math.random() - .5) * .5 : (Math.random() < .5 ? 0 : Math.PI) + (Math.random() - .5) * .5;
    h.dir = dir; h.x = d.x - Math.cos(dir) * 520; h.y = d.y - Math.sin(dir) * 520; h.sx = h.x; h.sy = h.y; h.ang = dir; h.ms = 'tele'; h.wt = -delay; h.tdur = 1.15; A.runLock = 2.8; mxRadio(h === A.jets[0] ? 'run' : 'run2'); mdSnd('warn');
  }
  function mxPinza() {
    const A = city.md.air, d = dragon, dir = Math.random() * 6.28, [a, b] = A.jets.filter(j => j.state !== 'dead');
    for (const [j, dd, delay] of [[a, dir, 0], [b, dir + Math.PI, .5]]) { j.dir = dd; j.x = d.x - Math.cos(dd) * 520; j.y = d.y - Math.sin(dd) * 520; j.sx = j.x; j.sy = j.y; j.ang = dd; j.ms = 'tele'; j.wt = -delay; j.tdur = 1.15; }
    A.runLock = 3; A.pinzaCd = 13; mxRadio('pinza'); mdSnd('warn');
  }
  function mxMissiles(h) { const A = city.md.air; for (let i = 0; i < 2; i++) A.msl.push({ x: h.x + Math.cos(h.ang + (i ? 1.2 : -1.2)) * 14, y: h.y + Math.sin(h.ang + (i ? 1.2 : -1.2)) * 14, ang: h.ang + (i ? .9 : -.9), sp: 250, t: 0, dmg: Math.max(1, bossDmgAt(BOSS_LV.modern || 94) * .75), home: true }); mdSnd('missile'); }
  function mxHeliAI(h, dt) {
    const A = city.md.air; if (!A || !A.fight) return; const d = dragon; if (h.state === 'dead') return; h.t += dt; h.cd -= dt; h.ph += dt * .38;
    const tx = A.cx + Math.cos(h.ph) * 170, ty = A.cy + Math.sin(h.ph) * 150; h.x += (tx - h.x) * Math.min(1, dt * 1.5); h.y += (ty - h.y) * Math.min(1, dt * 1.5);
    const want = Math.atan2(d.y - h.y, d.x - h.x), da = Math.atan2(Math.sin(want - h.ang), Math.cos(want - h.ang)); h.ang += mdClamp(da, -1.8 * dt, 1.8 * dt);
    if (h.ws === 'walk' && h.cd <= 0 && !d.dead) { if (Math.random() < .32 && !h.rk) { h.ws = 'warn'; h.wt = 0; } else { h.ws = 'burst'; h.wt = 0; h.sT = 0; } }
    else if (h.ws === 'burst') { h.wt += dt; h.sT -= dt; if (h.sT <= 0) { h.sT = .1; const a = Math.atan2(d.y - 2 - h.y, d.x - h.x) + (Math.random() - .5) * .14; city.md.bul.push({ x: h.x + Math.cos(a) * 16, y: h.y + Math.sin(a) * 16, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, t: 0, dmg: mdCopDmg() * 1.1, air: true }); h.fl = .06; mdSnd('shot'); } if (h.wt > 1.1) { h.ws = 'walk'; h.cd = 2.4 + Math.random() * 1.6; } }
    else if (h.ws === 'warn') { h.wt += dt; if (h.wt > .7) { for (let i = 0; i < 4; i++) { const a = Math.atan2(d.y - h.y, d.x - h.x) + (i - 1.5) * .17; setTimeout(() => { if (city && city.md && city.md.air && h.state !== 'dead') A.msl.push({ x: h.x, y: h.y, ang: a, sp: 300, t: 0, dmg: Math.max(1, bossDmgAt(BOSS_LV.modern || 94) * .55), home: false, rocket: true }); }, i * 130); } mdSnd('missile'); mxRadio('rkt'); h.ws = 'walk'; h.cd = 4 + Math.random() * 2; h.rk = 3; } }
    if (h.rk > 0) h.rk -= dt; h.fl = Math.max(0, (h.fl || 0) - dt);
  }
  function mxMslTick(dt) {
    const A = city.md.air, d = dragon, hot = fire.filter(p => p.hot);
    for (let i = A.msl.length - 1; i >= 0; i--) {
      const q = A.msl[i]; q.t += dt; if (q.home && q.t < 2.4 && !d.dead) { const want = Math.atan2(d.y - q.y, d.x - q.x), da = Math.atan2(Math.sin(want - q.ang), Math.cos(want - q.ang)); q.ang += mdClamp(da, -1.5 * dt, 1.5 * dt); }
      q.x += Math.cos(q.ang) * q.sp * dt; q.y += Math.sin(q.ang) * q.sp * dt; if (Math.random() < dt * 40) smoke.push({ x: q.x - Math.cos(q.ang) * 8, y: q.y - Math.sin(q.ang) * 8, vx: 0, vy: -4, life: 0, max: .7, size: 4 });
      let boom = q.t > 4.2 || (!q.rocket && solidAt(q.x, q.y) && false), shot = false; if (!d.dead && !d.fly && Math.hypot(q.x - d.x, q.y - d.y) < 16) boom = true; if (!boom && hot.some(p => Math.hypot(p.x - q.x, p.y - q.y) < 12)) { boom = true; shot = true; } if (q.rocket && solidAt(q.x, q.y)) boom = true;
      if (boom) { A.msl.splice(i, 1); mdBoom(q.x, q.y, 36, shot ? 0 : q.dmg); }
    }
  }
  function mxAirStart() {
    const R = city.md, d = dragon, T = TILE; for (const h of heroes) if (h.army && h.state !== 'dead') { h.state = 'dead'; h.deadT = 9; } R.bul.length = 0;
    const A = R.air = { on: true, ph: 'cine', t: 0, fight: false, cx: d.x, cy: d.y, jets: [mxJetSpawn(d.x - 800, d.y - 130, 0), mxJetSpawn(d.x + 800, d.y + 140, 1)], heli: mxHeliSpawn(d.x + 60, d.y - 760), msl: [], runLock: 0, pinzaCd: 8, radio: null, tk: null, ct: 0, rotorT: 0 };
    R.ph = 3; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; mdNews('jets'); mdSnd('rumble');
  }
  function mxCine(dt) {
    const R = city.md, A = R.air, d = dragon; A.t += dt; const t = A.t; d.vx = d.vy = 0; d.inv = Math.max(d.inv || 0, .3); d.firing = false; cine.x = d.x; cine.y = d.y;
    const [j0, j1] = A.jets, k0 = mdClamp((t - .3) / 1.5, 0, 1), k1 = mdClamp((t - .8) / 1.5, 0, 1), kh = mdClamp((t - 1.4) / 1.8, 0, 1);
    j0.x = d.x - 800 + 1600 * k0; j0.y = d.y - 130; j0.ang = 0; j1.x = d.x + 800 - 1600 * k1; j1.y = d.y + 140; j1.ang = Math.PI; A.heli.x = d.x + 60; A.heli.y = d.y - 760 + (570 * mdEase(kh)); A.heli.ang = Math.atan2(d.y - A.heli.y, d.x - A.heli.x); A.heli.t += dt;
    if (t > .25 && !A.s1) { A.s1 = true; mdSnd('flyby'); mxRadio('c1'); } if (t > .8 && !A.s2) { A.s2 = true; mdSnd('flyby'); mxRadio('c2'); } if (t > 1.7 && !A.s3) { A.s3 = true; mxRadio('c3'); } if (t > 2.6 && !A.s4) { A.s4 = true; mxRadio('c4'); }
    shake = Math.max(shake, t > .3 && t < 2.4 ? .18 : 0);
    if (t > 4.6) { cine = null; R.ph = 1; A.fight = true; mxTkSpawn(true); A.ph = 'fight'; j0.ms = 'orbit'; j0.ph = Math.PI; j1.ms = 'orbit'; j1.ph = 0; A.heli.ws = 'walk'; A.heli.ph = 1.2; j0.cd = 2; j1.cd = 4.5; A.heli.cd = 1.5; }
  }
  const MX_CHAT = ['¡¡DRAGÓN!! 😱', 'esto es real??', 'dale like y comparte', 'que alguien lo detenga', 'primera vez que veo uno', 'corre!!', '🔥🔥🔥', 'este live es historia', 'no es IA?? 😳', 'mamá mira la tele', 'llegué temprano', 'llamen al 911', 'jajaja el dragón', 'sigue grabando!!', 'estoy en la azotea', 'se viene lo bueno', 'pásame el link', 'F por la ciudad', 'esto será viral', 'no me dejen solo 😭', '¿efectos especiales?', 'suscríbete ya', 'el dragón: 10/10', '😂😂😂', 'cuidado atrás!!', 'ya somos mil viendo', 'guarden este live', 'nadie me cree', 'hola desde México', 'hola desde España', '¡el helicóptero!', 'la pelea del año', 'más cerca, más cerca', 'que no se acabe', 'mi mamá no cree', 'esto es cine puro', 'a por el millón!!', 'qué valiente 😎', 'si me ven, estoy bien', 'RT RT RT', 'ese jet va a caer'];
  // ---------- the TikToker ----------
  function mxTkSpawn(early) {
    const d = dragon, T = TILE; const x = mdClamp(d.x + 330, 3 * T, (COLS - 3) * T), y = d.y - 30; spawnHero('knight', x, y); const h = heroes[heroes.length - 1];
    Object.assign(h, { tk: true, mini: true, title: ' ', r: 9, speed: 0, maxHp: 40, hp: 40, dmg: 0, face: -1, dc: 0, dash: 0, ws: 'walk', untouchable: !!early, ai: mxTkAI, drawFn: mxTkDraw, onKill: mxTkKill, st2: 0 });
    city.md.air.tk = { h, likes: 18400, views: 2300, chat: [], chatT: 0, dying: null, hearts: 0 }; mdNews('tk'); return h;
  }
  function mxTkAI(h, dt) {
    const A = city.md.air, d = dragon, K = A.tk; h.t += dt; h.dc -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; h.face = dx < 0 ? -1 : 1; h.vx = h.vy = 0;
    if (K.dying) return;
    if (h.dash > 0) { h.dash -= dt; const nx = h.x + h.dvx * dt, ny = h.y + h.dvy * dt; if (!solidAt(nx, h.y)) h.x = nx; if (!solidAt(h.x, ny)) h.y = ny; h.vx = h.dvx; h.vy = h.dvy; return; }
    let threat = false; for (const p of fire) if (p.hot && Math.hypot(p.x - h.x, p.y - h.y) < 70) { threat = true; break; }
    if (h.untouchable) { const dd = Math.hypot(dx, dy); if (dd > 260) { h.vx = ux * 96; h.vy = uy * 96; } else if (dd < 190) { h.vx = -ux * 96; h.vy = -uy * 96; } moveBody(h, dt, h.r); return; }
    if ((threat || (d.firing && dist < 240 && Math.random() < dt * 3)) && h.dc <= 0) { const s = Math.random() < .5 ? 1 : -1; h.dvx = -uy * s * 520 + (Math.random() - .5) * 120; h.dvy = ux * s * 520 + (Math.random() - .5) * 120; h.dash = .22; h.dc = 1.05; floatTxt(h.x, h.y - 24, ['¡ja!', '¡uy!', 'no no no'][Math.floor(Math.random() * 3)]); return; }
    const sp = 96; if (dist > 240) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 150) { h.vx = -ux * sp; h.vy = -uy * sp; } else { const s = h.t % 6 < 3 ? 1 : -1; h.vx = -uy * sp * .7 * s; h.vy = ux * sp * .7 * s; }
    moveBody(h, dt, h.r);
  }
  function mxTkKill(h) { const A = city.md.air, K = A && A.tk; if (!K) return false; if (!K.dying) { K.dying = { t: 0, from: K.likes }; h.hp = 1; mdNews('tkdie'); mdSnd('portal'); shake = Math.max(shake, .5); for (let i = 0; i < 30; i++) K.confetti = (K.confetti || []).concat([{ x: h.x + (Math.random() - .5) * 40, y: h.y - 20, vx: (Math.random() - .5) * 160, vy: -90 - Math.random() * 120, c: ['#ff4a8a', '#ffd34a', '#4ad8ff', '#8aff6a'][i % 4], t: 0 }]); } return true; }
  function mxTkDraw(h) {
    const dead = h.state === 'dead', t = h.t || 0, f = h.face || 1, mv = Math.hypot(h.vx, h.vy) > 8, step = mv ? Math.sin(t * 16) * 2.2 : 0, K = city.md.air && city.md.air.tk, up = K && K.dying;
    ctx.save(); ctx.translate(h.x, h.y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 7, 2.4, 0, 0, 6.3); ctx.fill(); if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2); ctx.rotate(1.5 * f); ctx.translate(0, 5); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6; if (h.dash > 0) ctx.globalAlpha = .75; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#1a1220'; ctx.lineWidth = 1;
    ctx.fillStyle = '#3a4a8a'; ctx.fillRect(-3.4 + step, 4, 3, 5.4); ctx.fillRect(.6 - step, 4, 3, 5.4); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(-3.8 + step, 8.4, 4, 2); ctx.fillRect(.4 - step, 8.4, 4, 2);
    ctx.fillStyle = '#e8508a'; ctx.beginPath(); ctx.roundRect(-5.4, -4.8, 10.8, 11.4, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c03a6a'; ctx.fillRect(-2, 1, 4, 4);
    ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8.4, 4.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1e1e26'; ctx.beginPath(); ctx.arc(0, -9.8, 4.8, Math.PI, 0); ctx.fill(); ctx.fillRect(-5.2, -10.6, 3, 2); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.8, -8.8, 1, 1.4); ctx.fillStyle = '#fff'; ctx.fillRect(1.6, -6.6, 2.4, .9);
    const arm = up ? -1.9 : -.7; ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(3, -3); ctx.lineTo(8, arm * 6 - 2); ctx.stroke();
    ctx.strokeStyle = '#2a2a32'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, arm * 6 - 2); ctx.lineTo(13, arm * 6 - 14); ctx.stroke(); ctx.fillStyle = '#16161c'; ctx.fillRect(11, arm * 6 - 21, 5.4, 8.6); ctx.fillStyle = '#7ad8ff'; ctx.fillRect(11.6, arm * 6 - 20, 4.2, 6.4); ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(13.6, arm * 6 - 23, 3.4, 0, 6.3); ctx.fill();
    ctx.restore(); if (!dead) { ctx.fillStyle = '#e8243a'; ctx.beginPath(); ctx.roundRect(h.x - 15, h.y - 31, 30, 9, 3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 7px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('● EN VIVO', h.x, h.y - 26.4); }
  }
  // ---------- the air units' drawing ----------
  function mxJetDraw(h, time) {
    const dead = h.state === 'dead'; if (h.ms === 'tele' || h.ms === 'cine' && false) return; let x = h.x, y = h.y, a = h.ang, al = 1, sc = 1.35;
    if (dead) { const q = Math.min(1, h.deadT / 1.4); a += q * 6; x += Math.cos(h.ang) * q * 90; y += Math.sin(h.ang) * q * 90 + q * 40; al = Math.max(0, 1 - Math.max(0, h.deadT - .8) / .8); sc *= 1 - q * .3; if (Math.random() < .6) { smoke.push({ x, y, vx: 0, vy: -10, life: 0, max: .9, size: 8 }); fire.push({ x, y, vx: 0, vy: -10, life: 0, max: .3, size: 4, hot: false }); } }
    ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(a); ctx.scale(sc, sc); ctx.lineJoin = 'round'; ctx.strokeStyle = '#10141c'; ctx.lineWidth = 1.4;
    const fast = h.ms === 'run' || h.ms === 'cine'; if (!dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(-26, 0, -52 - (fast ? 18 : 0), 0); g.addColorStop(0, 'rgba(255,200,90,.95)'); g.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-26, -3); ctx.lineTo(-52 - (fast ? 18 : 0) - Math.sin(time * 40) * 3, 0); ctx.lineTo(-26, 3); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#7a8498'; ctx.beginPath(); ctx.moveTo(12, -5); ctx.lineTo(-12, -32); ctx.lineTo(-24, -32); ctx.lineTo(-20, -5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(12, 5); ctx.lineTo(-12, 32); ctx.lineTo(-24, 32); ctx.lineTo(-20, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5a6478'; ctx.beginPath(); ctx.moveTo(-18, -4); ctx.lineTo(-32, -13); ctx.lineTo(-34, -9); ctx.lineTo(-26, -3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-18, 4); ctx.lineTo(-32, 13); ctx.lineTo(-34, 9); ctx.lineTo(-26, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9aa4b8'; ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(16, -5.4); ctx.lineTo(-10, -6.4); ctx.lineTo(-28, -4); ctx.lineTo(-28, 4); ctx.lineTo(-10, 6.4); ctx.lineTo(16, 5.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = h.col; ctx.fillRect(-20, -32, 6, 3); ctx.fillRect(-20, 29, 6, 3); ctx.fillRect(-26, -1, 12, 2);
    ctx.fillStyle = '#2a6aa8'; ctx.beginPath(); ctx.ellipse(14, 0, 8, 3.6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(10, -2, 6, 1.4);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1a2a6a'; ctx.lineWidth = 1; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(-14, sd * 22, 4, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  function mxHeliDraw(h, time) {
    const dead = h.state === 'dead'; let x = h.x, y = h.y, a = h.ang, al = 1; if (dead) { const q = Math.min(1, h.deadT / 1.6); a += q * 9; y += q * 50; x += q * 20; al = Math.max(0, 1 - Math.max(0, h.deadT - 1) / .8); if (Math.random() < .6) smoke.push({ x, y, vx: 0, vy: -10, life: 0, max: 1, size: 9 }); }
    ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(a); ctx.lineJoin = 'round'; ctx.strokeStyle = '#10141c'; ctx.lineWidth = 1.5;
    ctx.fillStyle = '#4a5a3a'; ctx.beginPath(); ctx.moveTo(-14, -3); ctx.lineTo(-54, -2); ctx.lineTo(-54, 2); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a4a2a'; ctx.beginPath(); ctx.moveTo(-50, -2); ctx.lineTo(-58, -9); ctx.lineTo(-54, -9); ctx.lineTo(-47, -2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5a6a44'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(-4, sd * 14 - 3, 14, 6, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a2a24'; for (let k = 0; k < 3; k++) ctx.fillRect(7, sd * 14 - 2 + k * 1.6 - 1, 3, 1); ctx.fillStyle = '#5a6a44'; ctx.fillRect(0, sd * 8, 3, 6); }
    ctx.fillStyle = '#66784a'; ctx.beginPath(); ctx.ellipse(0, 0, 24, 9, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-20, 2, 36, 5);
    ctx.fillStyle = '#2a4a6a'; ctx.beginPath(); ctx.ellipse(14, 0, 9, 5.6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(10, -2.4, 6, 1.4); ctx.strokeStyle = '#2a2a24'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(32, 0); ctx.stroke(); if (h.fl > 0) { ctx.fillStyle = '#ffe48a'; ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(40, -3); ctx.lineTo(38, 0); ctx.lineTo(40, 3); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    if (!dead) { const side = Math.sin((a - Math.atan2(dragon.y - h.y, dragon.x - h.x))) > 0 ? -1 : 1, ga = a + side * Math.PI / 2, gx = x + Math.cos(ga) * 15, gy = y + Math.sin(ga) * 15, aim = Math.atan2(dragon.y - gy, dragon.x - gx); ctx.save(); ctx.translate(gx, gy); ctx.fillStyle = '#10141c'; ctx.beginPath(); ctx.arc(0, 0, 6.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#55663a'; ctx.beginPath(); ctx.arc(0, 0, 5.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3e5a32'; ctx.beginPath(); ctx.arc(0, -1, 4.2, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, 1, 2.4, 0, 6.3); ctx.fill(); ctx.rotate(aim); ctx.fillStyle = '#16161c'; ctx.fillRect(2, -1.4, 13, 2.8); if (h.fl > 0) { ctx.fillStyle = '#ffe48a'; ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(22, -3); ctx.lineTo(20, 0); ctx.lineTo(22, 3); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    if (!dead) { const spin = time * 34; ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(210,220,230,.16)'; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(30,34,44,.55)'; ctx.lineWidth = 3; for (let k = 0; k < 2; k++) { const aa = spin + k * Math.PI; ctx.beginPath(); ctx.moveTo(-Math.cos(aa) * 50, -Math.sin(aa) * 50); ctx.lineTo(Math.cos(aa) * 50, Math.sin(aa) * 50); ctx.stroke(); } ctx.fillStyle = '#2a2e24'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- hooks into the stretch ----------
  function mxEnter() { const R = city.md; R.rams = []; R.air = null; R.ramDone = [false, false, false]; }
  function mxTick(dt) {
    const R = city.md, d = dragon, T = TILE, A = R.air;
    if (R.ph === 3 && A) { mxCine(dt); mdFireWorld(dt); for (const c of citizens) mdPanic(c, dt); return true; }
    for (const [i, [x, n]] of [[46, 2], [96, 2], [118, 3]].entries()) if (!R.ramDone[i] && d.x > x * T && !R.army || (!R.ramDone[i] && d.x > x * T && R.army && R.army.done)) { R.ramDone[i] = true; mxRamWave(n); }
    mxRamTick(dt);
    if (!R.air && R.army && R.army.done && d.x > 140 * T) mxAirStart();
    if (A && A.fight) {
      A.cx += (d.x - A.cx) * Math.min(1, dt * 1.2); A.cy += (d.y - A.cy) * Math.min(1, dt * 1.2); A.runLock -= dt; A.pinzaCd -= dt; mxMslTick(dt);
      if (A.radio) A.radio.t += dt; A.rotorT -= dt; if (A.heli.state !== 'dead' && A.rotorT <= 0) { A.rotorT = .3; mdSnd('rotor'); }
      for (const j of A.jets) if (j.state === 'dead' && !j.exp) { j.exp = true; mdBoom(j.x, j.y, 52, 0); mxRadio('jdown'); }
      if (A.heli.state === 'dead' && !A.heli.exp) { A.heli.exp = true; mdBoom(A.heli.x, A.heli.y, 60, 0); mxRadio('hdown'); }
      if (A.jets.every(j => j.state === 'dead') && A.heli.state === 'dead' && A.ph === 'fight') { A.ph = 'tk'; A.ret = 6; if (A.tk) A.tk.h.untouchable = false; mdNews('tk'); mxRadio('clear'); city.won = true; gold += 100; say('¡Has atacado el presente! +100 oro', '#ffd34a', true); }
    }
    if (A && A.ph === 'clear') { A.ct += dt; A.radio && (A.radio.t += dt); A.msl.length = 0; if (A.ct > 3.2 && A.ph === 'clear') { A.ph = 'tk'; A.ret = 24; A.tk.h.untouchable = false; mdNews('tk'); mdSnd('portal'); floatTxt(A.tk.h.x, A.tk.h.y - 30, '¡Un poco más cerca!'); } }
    if (A && A.tk) { const K = A.tk, h = K.h; if (!K.dying) { const near = Math.hypot(d.x - h.x, d.y - h.y); K.likes += dt * (70 + (near < 260 ? 380 : 0)); K.views += dt * (30 + Math.random() * 24); K.chatT -= dt; if (K.chatT <= 0) { K.chatT = .7 + Math.random() * .5; K.chat.push({ t: 0, s: MX_CHAT[Math.floor(Math.random() * MX_CHAT.length)] }); if (K.chat.length > 5) K.chat.shift(); } h.hearts -= dt; if (!(h.hearts > 0) && h.state !== 'dead') { h.hearts = .8; floatTxt(h.x + 8, h.y - 34, '♥'); } }
      else { const Y = K.dying; Y.t += dt; const q = Math.min(1, Y.t / 1.5); K.likes = Y.from + (1000000 - Y.from) * (1 - (1 - q) * (1 - q)); K.confetti.forEach(c => { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 220 * dt; }); if (Y.t > 2.6 && h.state !== 'dead') { h.state = 'dead'; h.deadT = 0; h.hp = 0; giveXp(h); kills++; gold += 300; A.tkDone = true; city.backT = 4; say('¡El millón de likes! +300 oro', '#ffd34a', true); } }
    }
    if (A && A.ph === 'tk' && !A.tkDone && !(A.tk && A.tk.dying)) { A.ret -= dt; if (A.ret <= 0) travel('dungeon'); }
    if (A && A.tkDone) { city.backT -= dt; if (city.backT <= 0 || city.backT < -6) travel('dungeon'); }
    return false;
  }
  function mxGround(time) {
    const R = city.md, A = R.air; for (const c of R.rams) mxRamDraw(c, time);
    if (!A) return;
    for (const h of A.jets.concat([A.heli])) { if (h.ms === 'tele' || h.state === 'dead' && h.deadT > 1.8) continue; const dd = h.air === 'jet' ? 46 : 38; ctx.save(); ctx.globalAlpha = h.state === 'dead' ? .12 : .25; ctx.translate(h.x + 10, h.y + dd); ctx.rotate(h.ang || 0); ctx.fillStyle = '#000'; if (h.air === 'jet') { ctx.fillRect(-30, -4, 66, 8); ctx.fillRect(-18, -28, 12, 56); } else { ctx.beginPath(); ctx.ellipse(0, 0, 30, 10, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 46, 0, 6.3); ctx.fill(); } ctx.restore(); }
    for (const j of A.jets) if (j.ms === 'tele' && j.wt >= 0) { const q = Math.min(1, j.wt / j.tdur); ctx.save(); ctx.translate(j.sx, j.sy); ctx.rotate(j.dir); ctx.fillStyle = `rgba(255,50,40,${.08 + .2 * q})`; ctx.fillRect(0, -18, 1100, 36); ctx.strokeStyle = `rgba(255,150,110,${.4 + .5 * q})`; ctx.lineWidth = 1.6; ctx.strokeRect(0, -18, 1100, 36); ctx.restore(); }
  }
  function mxWorld(time) {
    const R = city.md, A = R.air; if (!A) return;
    for (const q of A.msl) { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.ang); ctx.fillStyle = 'rgba(255,170,60,.5)'; ctx.fillRect(-14, -2, 14, 4); ctx.fillStyle = q.rocket ? '#d8d8cc' : '#eaeaea'; ctx.strokeStyle = '#10141c'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-4, -2.4, 12, 4.8, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d83a3a'; ctx.fillRect(5, -2, 3, 4); ctx.restore(); }
    for (const j of A.jets) if (j.ms !== 'tele' && !(j.state === 'dead' && j.deadT > 1.8)) mxJetDraw(j, time); if (!(A.heli.state === 'dead' && A.heli.deadT > 1.8)) mxHeliDraw(A.heli, time);
    const K = A.tk; if (K && K.confetti) for (const c of K.confetti) { ctx.fillStyle = c.c; ctx.fillRect(c.x, c.y, 3, 5); }
  }
  const mxFmt = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace('.', ',') + ' M' : n >= 1e4 ? (n / 1e3).toFixed(1).replace('.', ',') + ' K' : String(Math.floor(n));
  function mxHud(top) {
    const R = city.md, A = R.air; if (!A) return;
    if (R.ph === 3) { const bh = H * .1 * Math.min(1, A.t / .6) * (A.t > 4.2 ? Math.max(0, 1 - (A.t - 4.2) / .4) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
      if (A.t > 2.8 && A.t < 4.6) { const a = Math.min(1, (A.t - 2.8) / .4) * Math.min(1, (4.6 - A.t) / .4); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 34; ctx.font = `bold ${fs}px Georgia, serif`; fs = Math.min(fs, 34 * (W - 40) / ctx.measureText('I N T E R C E P C I Ó N').width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(8,12,22,.95)'; ctx.strokeText('I N T E R C E P C I Ó N', W / 2, H * .17); ctx.fillStyle = '#cfe0f4'; ctx.fillText('I N T E R C E P C I Ó N', W / 2, H * .17); ctx.font = `italic ${Math.round(fs * .5)}px Georgia, serif`; ctx.fillStyle = '#eef4ff'; ctx.fillText('Fuerza aérea', W / 2, H * .17 + fs * .9); ctx.restore(); } }
    let y = top + 122;
    if (A.fight || A.ph === 'clear') { if (A.ph !== 'tk') for (const h of A.jets.concat([A.heli])) { const k = Math.max(0, h.hp / h.maxHp), bw = W - 24; ctx.save(); ctx.globalAlpha = .5; ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(10, y, bw + 4, 15); ctx.fillStyle = '#3a1210'; ctx.fillRect(12, y + 2, bw, 11); ctx.fillStyle = h.state === 'dead' ? '#555' : h.air === 'heli' ? '#d8a020' : '#e8503a'; ctx.fillRect(12, y + 2, bw * k, 11); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(12, y + 2, bw * k, 3); ctx.fillStyle = '#fff'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText((h.air === 'heli' ? '🚁 ' : '✈ ') + h.nm, 16, y + 8.5); ctx.restore(); y += 17; } }
    if (A.radio && A.radio.t < 4.2 && A.ph !== 'tk') { const [who, txt] = MX_RADIO[A.radio.k], a = Math.min(1, (4.2 - A.radio.t) / .5); ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold 11px system-ui'; const w2 = Math.min(W - 20, ctx.measureText(who + ': ' + txt).width + 50); ctx.fillStyle = 'rgba(8,14,10,.82)'; ctx.fillRect(10, y + 3, w2, 20); ctx.strokeStyle = 'rgba(120,255,160,.5)'; ctx.strokeRect(10.5, y + 3.5, w2 - 1, 19); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7aff9a'; ctx.fillText('📻 ' + who + ':', 16, y + 13.5); const lw = ctx.measureText('📻 ' + who + ': ').width; ctx.fillStyle = '#e8ffe8'; ctx.fillText(txt, 16 + lw, y + 13.5); ctx.restore(); }
    if (A.ph === 'tk' && !A.tkDone && !(A.tk && A.tk.dying)) { ctx.save(); ctx.fillStyle = 'rgba(8,24,12,.78)'; ctx.fillRect(10, top + 122, W - 20, 20); ctx.strokeStyle = 'rgba(120,255,160,.5)'; ctx.strokeRect(10.5, top + 122.5, W - 21, 19); ctx.fillStyle = '#9affb0'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✔ MAPA COMPLETADO · regresas en ' + Math.max(0, Math.ceil(A.ret)) + ' s', W / 2, top + 132); ctx.restore(); }
    const K = A.tk; if (K) { const px = W - 112, py = (A.ph === 'tk' ? top + 126 : top + 206); ctx.save(); ctx.fillStyle = 'rgba(10,8,20,.7)'; ctx.fillRect(px, py, 104, 84); ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.strokeRect(px + .5, py + .5, 103, 83); ctx.fillStyle = '#e8243a'; ctx.fillRect(px + 4, py + 4, 44, 11); ctx.fillStyle = '#fff'; ctx.font = 'bold 7.5px system-ui'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('● EN VIVO', px + 7, py + 9.5); ctx.fillStyle = '#ddd'; ctx.font = '8.5px system-ui'; ctx.fillText('👁 ' + mxFmt(K.views), px + 53, py + 9.5); ctx.fillStyle = '#ff4a8a'; ctx.font = 'bold 10px system-ui'; ctx.fillText('♥ ' + mxFmt(K.likes), px + 6, py + 23);
      ctx.font = '8.5px system-ui'; K.chat.forEach((c, i) => { c.t += 1 / 60; ctx.fillStyle = `rgba(255,255,255,${Math.min(1, 1.2 - c.t * .1)})`; let tx = c.s; while (tx.length > 3 && ctx.measureText(tx).width > 94) tx = tx.slice(0, -2); if (tx !== c.s) tx += '…'; ctx.fillText(tx, px + 6, py + 36 + i * 11); }); ctx.restore();
      if (K.dying && K.dying.t > .1) { const Y = K.dying, a = Math.min(1, Y.t / .4) * (Y.t > 3 ? Math.max(0, 1 - (Y.t - 3) / .5) : 1); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, H * .3, W, H * .2); let fs = 34; ctx.font = `bold ${fs}px system-ui`; fs = Math.min(fs, 34 * (W - 30) / ctx.measureText('1.000.000 DE LIKES').width); ctx.font = `bold ${fs}px system-ui`; ctx.lineWidth = 6; ctx.strokeStyle = '#1a0a20'; ctx.strokeText('1.000.000 DE LIKES', W / 2, H * .4); const g = ctx.createLinearGradient(0, H * .37, 0, H * .43); g.addColorStop(0, '#ff7ac0'); g.addColorStop(1, '#ff3a7a'); ctx.fillStyle = g; ctx.fillText('1.000.000 DE LIKES', W / 2, H * .4); ctx.font = 'bold 15px system-ui'; ctx.fillStyle = '#fff'; ctx.fillText('♥ ' + Math.floor(K.likes).toLocaleString('es'), W / 2, H * .4 + fs * .8); ctx.restore(); } }
  }
  // test mode only: skip the militia and go straight to the final battle
  const mxSkipEl = document.createElement('button'); mxSkipEl.textContent = '⏭ Batalla final'; mxSkipEl.hidden = true; mxSkipEl.style.cssText = 'position:fixed;right:8px;top:40px;z-index:30;padding:4px 9px;font:bold 11px system-ui;color:#fff;background:#7a2a22;border:2px solid #ffb09a;border-radius:12px;opacity:.9';
  document.body.appendChild(mxSkipEl);
  mxSkipEl.addEventListener('click', () => { const R = city && city.md; if (!R || R.air || R.ph === 0) return; const T = TILE; for (const h of heroes) if (h.cop && h.state !== 'dead') { h.state = 'dead'; h.deadT = 9; } R.bul.length = 0; R.rams.length = 0; R.army = R.army || { t: 99, done: true, tanks: [], drones: [], sold: [], truck: { x: -999, y: -999 }, nSold: 0 }; R.army.done = true; if (cine) cine = null; R.ph = 1; dragon.hidden = false; dragon.x = 141 * T; dragon.y = 12.5 * T; });
  setInterval(() => { const R = city && city.md; mxSkipEl.hidden = !(PROFILE === 'test' && R && !R.air && R.ph !== 0 && mode === 'modern'); }, 250);
  MD_X.paint = mxPaint; MD_X.enter = mxEnter; MD_X.tick = mxTick; MD_X.ground = mxGround; MD_X.world = mxWorld; MD_X.hud = mxHud;
