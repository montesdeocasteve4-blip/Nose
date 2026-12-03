  // ===== Las madrigueras de los topos (a mission of the guild, rank D): earth tunnels full of moles that scratch. At the end lives the Super Mole: he digs into the ground, cannot be hurt while he is underground, and bursts out under your feet =====
  const DMO_COLS = 62, DMO_END = 50.6, DMO_CX = 56 * 32, DMO_CY = 4 * 32;
  const DMO_AMB = [{ x: 8, s: 't' }, { x: 13, s: 'b' }, { x: 18, s: 't' }, { x: 18, s: 'b' }, { x: 24, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }, { x: 35, s: 't' }, { x: 40, s: 'b' }, { x: 44, s: 't' }, { x: 44, s: 'b' }]; // the molehills in the walls (3 wide)
  const DMO_EVENTS = [{ x: 5.5, k: 'front', n: 4 }, { x: 7.8, k: 'amb', a: [0] }, { x: 11, k: 'front', n: 4 }, { x: 12.2, k: 'amb', a: [1] }, { x: 16.5, k: 'amb', a: [2, 3] }, { x: 21, k: 'front', n: 4 }, { x: 22.8, k: 'amb', a: [4] }, { x: 27.5, k: 'amb', a: [5, 6] }, { x: 31.5, k: 'front', n: 5 }, { x: 33.6, k: 'amb', a: [7] }, { x: 38, k: 'amb', a: [8] }, { x: 42.4, k: 'amb', a: [9, 10] }, { x: 46, k: 'front', n: 5 }, { x: 47.6, k: 'boss' }];
  const DMO_CFG = { amb: DMO_AMB, events: DMO_EVENTS, boss: 'mb', bossName: 'Super Topo · El rey de las madrigueras', title: '⛏️ Las madrigueras de los topos · Misión rango D', mission: 'topos', lvl: 30, k: 0.6, weapon: 'garras', reward: 160, xpMul: 7, front: 'mo', endX: DMO_END, win: 'El Super Topo se hunde en su madriguera para siempre. Los túneles quedan en calma... y nadie sospecha del detective.' };
  Object.assign(DG_K, { mo: { hp: 9, dmg: 1.1, sp: 58, r: 8, sc: 1.15 }, mb: { hp: 110, dmg: 1.1, sp: 38, r: 22, sc: 2.1 } }); // (rank D: quick, scratching moles; the boss is made for a team of level 30)
  const DMO_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DMO_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 49, 6, '.'); put(50, 1, 60, 7, '.');
    for (const a of DMO_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    for (const [x, y] of [[4, 2], [10, 6], [15, 2], [21, 6], [26, 2], [32, 6], [37, 2], [42, 6], [47, 2], [47, 6], [8, 4], [14, 4], [20, 3], [27, 5], [34, 3], [41, 4], [52, 2], [52, 6], [59, 3], [59, 5]]) g[y][x] = 'o'; // (little dirt mounds and stones: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dmoPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) {
        m.fillStyle = `rgb(${96 + Math.floor(h * 14)},${68 + Math.floor(h * 10)},${44 + Math.floor(h * 8)})`; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(40,22,10,.22)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1);
        for (let k = 0; k < 3; k++) { const q = hash(x * 3 + k, y * 7); m.fillStyle = q < .5 ? 'rgba(60,38,20,.35)' : 'rgba(150,112,76,.35)'; m.beginPath(); m.ellipse(px + q * T, py + hash(k, x * y + 1) * T, 2 + q * 3, 1.4 + q * 2, 0, 0, 6.3); m.fill(); }
        if (h > .9) { m.strokeStyle = 'rgba(40,22,10,.5)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(px + 4, py + 8); m.lineTo(px + 14, py + 14); m.lineTo(px + 22, py + 12); m.stroke(); }
      } else {
        m.fillStyle = '#2c1c12'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 5; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#3a281a' : '#20140c'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 4 + q * 7, 3 + q * 5, hash(k, y), 0, 6.3); m.fill(); }
        if (hash(x, y * 9) > .84) { m.strokeStyle = '#7a5a3a'; m.lineWidth = 1.6; m.lineCap = 'round'; m.beginPath(); m.moveTo(px + 6, py); m.quadraticCurveTo(px + 18, py + 12, px + 10, py + 28); m.stroke(); } // roots
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T, st = hash(x, y) > .55; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 24, 12, 4, 0, 0, 6.3); m.fill(); m.strokeStyle = '#3a2412'; m.lineWidth = 1.3;
      if (st) for (const [ox, oy, r, c] of [[10, 20, 7, '#8a8078'], [21, 21, 6, '#756c64']]) { m.fillStyle = c; m.beginPath(); m.ellipse(px + ox, py + oy, r, r * .8, 0, 0, 6.3); m.fill(); m.stroke(); }
      else { m.fillStyle = '#7a5532'; m.beginPath(); m.moveTo(px + 4, py + 26); m.quadraticCurveTo(px + 16, py + 4, px + 28, py + 26); m.closePath(); m.fill(); m.stroke(); m.fillStyle = 'rgba(190,150,100,.5)'; m.beginPath(); m.ellipse(px + 12, py + 18, 4, 2.4, -.4, 0, 6.3); m.fill(); } }
    for (const a of DMO_AMB) { m.fillStyle = 'rgba(0,0,0,.5)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); }
    const gr = m.createLinearGradient(0, 0, 4 * T, 0); gr.addColorStop(0, 'rgba(255,230,170,.32)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); m.fillStyle = gr; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // the lair: a wide crater of loose earth with holes all around
    m.fillStyle = '#4a3020'; m.strokeStyle = '#1c1008'; m.lineWidth = 3; m.beginPath(); m.ellipse(DMO_CX, DMO_CY + 6, 4.4 * T, 2.9 * T, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#5e4028'; m.beginPath(); m.ellipse(DMO_CX, DMO_CY + 6, 3.4 * T, 2.1 * T, 0, 0, 6.3); m.fill();
    for (const [hx, hy] of [[-80, -20], [70, 10], [-30, 36], [20, -38], [90, -30], [-100, 22]]) { m.fillStyle = '#1c1008'; m.beginPath(); m.ellipse(DMO_CX + hx, DMO_CY + hy, 11, 5, 0, 0, 6.3); m.fill(); m.strokeStyle = '#8a6240'; m.lineWidth = 2; m.stroke(); }
  }
  // ---------- the mole: cute like the dragon (soft fur, darker outline, light belly, dot eye) with a pink snout and big pink digging paws ----------
  function dmoMole(x, y, sc, o) {
    const fur = o.flash ? '#fff' : o.boss ? '#5e5068' : '#6e6672', dk = o.flash ? '#fff' : o.boss ? '#352a40' : '#3c3544', bel = o.flash ? '#fff' : '#a89ca8', pw = o.flash ? '#fff' : '#f6b4ac', cl = o.flash ? '#fff' : '#fff6e0', nose = o.flash ? '#fff' : '#f58aa0', bob = o.walk ? Math.abs(Math.sin(o.t * 7)) * 1.2 : 0, sw = o.sw || 0;
    ctx.save(); ctx.translate(x, y - bob); ctx.scale((o.face || 1) * sc, sc); if (o.lying) { ctx.translate(0, 4); ctx.rotate(1.3); } ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = dk; ctx.lineWidth = 1.3;
    if (o.boss) { const fl = Math.sin((o.t || 0) * 6) * 2.5; ctx.fillStyle = '#e8573c'; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.quadraticCurveTo(-12, -4 + fl, -17, 4 + fl * 1.4); ctx.lineTo(-13, 6); ctx.quadraticCurveTo(-8, 4, -2, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); } // the red cape
    ctx.fillStyle = pw; ctx.beginPath(); ctx.ellipse(-5, 8.6, 3.4, 2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(2, 9, 3.2, 1.9, 0, 0, 6.3); ctx.fill(); ctx.stroke(); // little feet
    ctx.fillStyle = pw; ctx.beginPath(); ctx.ellipse(-11.5, 2, 2.4, 1.2, -.3, 0, 6.3); ctx.fill(); ctx.stroke(); // tail
    ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(-1, 1.5, 11, 8.2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); // round velvety body
    ctx.fillStyle = bel; ctx.beginPath(); ctx.ellipse(1, 5, 7, 3.4, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(7, -1, 6.4, 5.6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); // head
    ctx.fillStyle = nose; ctx.beginPath(); ctx.moveTo(10, -3.6); ctx.lineTo(17.5, 0); ctx.lineTo(10, 3.4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(17.5, 0, 2.1, 0, 6.3); ctx.fill(); ctx.stroke(); // the pointed pink snout
    ctx.fillStyle = '#1a1218'; ctx.beginPath(); ctx.arc(8.6, -3, .95, 0, 6.3); ctx.fill(); // tiny dot eye
    if (o.boss || o.rage) { ctx.strokeStyle = dk; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(5.4, -5.4); ctx.lineTo(10.4, -4); ctx.stroke(); }
    ctx.save(); ctx.translate(7, 4.6); ctx.rotate(-.55 + sw * .9); ctx.fillStyle = pw; ctx.strokeStyle = dk; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(5, 0, 7.4, 4.8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); // the big pink digging paw
    ctx.fillStyle = cl; for (const cy of [-3.2, 0, 3.2]) { ctx.beginPath(); ctx.moveTo(11, cy - 1.3); ctx.lineTo(17.5, cy + cy * .4); ctx.lineTo(11, cy + 1.3); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); // long claws
    ctx.restore();
  }
  function dmoMound(x, y, sc, t, moving) { // the heap of earth that moves when the boss is underground
    ctx.save(); ctx.translate(x + (moving ? Math.sin(t * 30) * 1 : 0), y + 4); ctx.scale(sc, sc); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 4, 14, 4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#2a180a'; ctx.lineWidth = 1.4; ctx.fillStyle = '#7a5532'; ctx.beginPath(); ctx.moveTo(-14, 5); ctx.quadraticCurveTo(-8, -11, 0, -12 - (moving ? Math.sin(t * 20) * 1.5 : 0)); ctx.quadraticCurveTo(8, -11, 14, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(190,150,100,.55)'; ctx.beginPath(); ctx.ellipse(-4, -3, 4.4, 2.6, -.5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#5a3a20'; for (const [a, b, r] of [[7, -2, 2], [-9, 1, 1.6], [3, 2, 1.4]]) { ctx.beginPath(); ctx.arc(a, b, r, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  function dmoDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', boss = h.dgg === 'mb', ws = h.ws;
    if (ws === 'rise') { const k = Math.max(0, Math.min(1, h.wt / .9)); ctx.save(); dmoMound(x, y + 6, 1, 0, false); ctx.beginPath(); ctx.rect(x - 20, y - 26, 40, 31); ctx.clip(); ctx.globalAlpha = Math.min(1, k * 1.6); dmoMole(x, y + (1 - k) * 14, K.sc, { face: h.face, t: h.t }); ctx.restore(); return; }
    if (boss && (ws === 'under' || ws === 'popW')) { if (ws === 'popW') { const sh = (Math.random() - .5) * 2; ctx.save(); ctx.strokeStyle = 'rgba(30,16,6,.8)'; ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + h.t; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 12, y + 6 + Math.sin(a) * 5); ctx.lineTo(x + Math.cos(a) * (34 + sh), y + 6 + Math.sin(a) * (14 + sh)); ctx.stroke(); } ctx.fillStyle = 'rgba(255,120,60,.18)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 40, 16, 0, 0, 6.3); ctx.fill(); ctx.restore(); } dmoMound(x, y + 6, K.sc * .75, h.t, ws === 'under'); return; }
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 8 * K.sc, 11 * K.sc * (1 - (h.air || 0) / 90), 3 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && ws === 'die' && Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0);
    const sink = boss && (ws === 'dig' || ws === 'pop' || ws === 'intro') ? (ws === 'dig' ? Math.min(1, h.wt / .6) : ws === 'pop' ? 1 - Math.min(1, h.wt / .35) : 1 - Math.min(1, h.wt / 1.4)) : 0;
    if (sink > 0) { dmoMound(x, y + 6, K.sc * .75, h.t, false); ctx.beginPath(); ctx.rect(x - 60, y - 80, 120, 80 + 6 - sink * 6 + 0); ctx.clip(); }
    dmoMole(x, y - (h.air || 0) + sink * 22 * K.sc, K.sc, { face: h.face, walk: !!h.walk && (ws === 'walk' || !boss), t: h.t * 1.4, flash: h.hurtFlash > 0, lying: dead || (boss && ws === 'die'), sw: h.sw, boss, rage: boss && h.hp < h.maxHp * .5 });
    ctx.restore();
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 20; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 18 * K.sc / 1.15, bw, 2.6); ctx.fillStyle = '#ff7a5a'; ctx.fillRect(x - bw / 2, y - 18 * K.sc / 1.15, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 4, 9 * K.sc, 8 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- the Super Mole ----------
  function dmoBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('mb', DMO_CX, DMO_CY + 6, false); h.ws = 'intro'; h.wt = 0; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; cine = { t: 0, x: 53 * 32, y: 4 * 32, len: 3.2 }; dsSnd('crack'); shake = 1;
    setTimeout(() => say('⛏️ ¡El Super Topo!', '#ffcf9a', true), 500);
  }
  function dmoBossAI(h, dt) { // claws twice, throws stones from afar, calls moles when hurt and, now and then, digs: underground nothing can hurt him; he follows you and bursts out where you stand (a crack warns you first)
    const G = city.gb, t = dgTarget(h), K = DG_K.mb; h.wt += dt; h.cdD = (h.cdD === undefined ? 5 : h.cdD) - dt; h.cdS = (h.cdS === undefined ? 3 : h.cdS) - dt; h.cdC = (h.cdC === undefined ? 4 : h.cdC) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.6) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws === 'walk' || h.ws === 'clawW' || h.ws === 'spitW') h.face = dx < 0 ? -1 : 1;
    switch (h.ws) {
      case 'walk': { const want = dist > 40 ? 1 : dist < 26 ? -.3 : 0, orb = Math.sin(h.t * 1.7) * .5; dsMove(h, (ux * want * K.sp * rage - uy * orb * K.sp * .6) * dt, (uy * want * K.sp * rage + ux * orb * K.sp * .6) * dt); h.walk = true;
        if (h.cdA <= 0 && dist < 58) { h.ws = 'clawW'; h.wt = 0; h.hit = 0; dsSnd('warn'); }
        else if (h.cdD <= 0 && dist > 50) { h.ws = 'dig'; h.wt = 0; dsSnd('swish'); }
        else if (h.cdS <= 0 && dist > 80 && dist < 300) { h.ws = 'spitW'; h.wt = 0; dsSnd('warn'); }
        else if (h.hp < h.maxHp * .55 && h.cdC <= 0) { h.ws = 'callW'; h.wt = 0; dsSnd('warn'); }
        break; }
      case 'clawW': h.walk = false; h.sw = -1 * Math.min(1, h.wt / .4); if (h.wt > .4 / rage) { h.ws = 'claw'; h.wt = 0; dsSnd('swish'); } break;
      case 'claw': { h.sw = Math.sin(h.wt * 28) * 1.1; for (const [ti, tt] of [.06, .26].entries()) if (h.hit === ti && h.wt > tt) { h.hit = ti + 1; shake = Math.max(shake, .3); dsSnd('swish'); for (const o of [dragon].concat(G.al.filter(a => !a.dead))) if (!o.dead && Math.hypot(o.x - h.x, o.y - h.y) < 62) dgHit(o, K.dmg, h); } if (h.wt > .5) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdA = 1.1 / rage; } break; } // (two quick scratches)
      case 'spitW': h.walk = false; if (h.wt > .6) { for (const a of [-.3, 0, .3]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 24, y: h.y - 10, vx: Math.cos(ang) * 110, vy: Math.sin(ang) * 110, t: 0, rot: 0, venom: true, col: '#8a6a4a', oc: '#3a2412', dmg: K.dmg * .7 }); } dsSnd('swish'); h.ws = 'rec'; h.wt = 0; h.cdS = 3.8 / rage; } break;
      case 'rec': h.walk = false; if (h.wt > .4) { h.ws = 'walk'; h.wt = 0; } break;
      case 'dig': h.walk = false; h.untouchable = true; if (h.wt > .6) { h.ws = 'under'; h.wt = 0; h.ut = 0; dsSnd('crack'); floatTxt(h.x, h.y - 40, '¡Bajo tierra!'); } break;
      case 'under': { h.untouchable = true; h.ut += dt; const sp = 175 * rage, sway = Math.sin(h.ut * 6) * .35; dsMove(h, (ux * Math.cos(sway) - uy * Math.sin(sway)) * sp * dt, (uy * Math.cos(sway) + ux * Math.sin(sway)) * sp * dt); if (Math.random() < dt * 22) burst(h.x + (Math.random() - .5) * 14, h.y + 6, 2, [140, 100, 64]); if (h.ut > 3.2 || (h.ut > 1.6 && dist < 26)) { h.ws = 'popW'; h.wt = 0; dsSnd('warn'); } break; }
      case 'popW': h.untouchable = true; if (h.wt > .75) { h.ws = 'pop'; h.wt = 0; h.hit = 0; dsSnd('crack'); shake = Math.max(shake, .9); (G.rings = G.rings || []).push({ x: h.x, y: h.y + 6, t: 0 }); burst(h.x, h.y + 4, 26, [140, 100, 64]); for (const o of [dragon].concat(G.al.filter(a => !a.dead))) if (!o.dead && Math.hypot(o.x - h.x, o.y - h.y) < 64) dgHit(o, K.dmg * 1.4, h); } break;
      case 'pop': h.air = Math.sin(Math.min(1, h.wt / .35) * Math.PI) * 14; if (h.wt > .35) { h.air = 0; h.untouchable = false; h.ws = 'walk'; h.wt = 0; h.cdA = .9; h.cdD = 8 / rage + Math.random() * 2; } break;
      case 'callW': h.walk = false; if (h.wt > .9) { for (let i = 0; i < 3; i++) { const q = dgSpawn('mo', h.x + (i - 1) * 46, h.y + 24 + (i % 2) * 12, true); q.ws = 'rise'; q.wt = -i * .2; q.untouchable = true; } burst(h.x, h.y, 18, [140, 100, 64]); shake = Math.max(shake, .4); h.ws = 'walk'; h.wt = 0; h.cdC = 14; } break;
    }
  }
  function dmoGround(time) { // the molehills of the walls: they shake and crumble, then burst open
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.6 : 0; ctx.translate(sh, 0); ctx.strokeStyle = '#2a180a'; ctx.lineWidth = 1.5; for (const [ox, oy, r, c] of [[-26, 4, 14, '#7a5532'], [0, 0, 18, '#8a6238'], [26, 4, 14, '#725030'], [-12, -7, 11, '#80592f']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, r, r * .8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#1c1008'; ctx.beginPath(); ctx.ellipse(px, py + 4, 8, 3, 0, 0, 6.3); ctx.fill(); }
      else { ctx.fillStyle = '#1c1008'; ctx.beginPath(); ctx.ellipse(px, py, 36, 11, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#8a6240'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.fillStyle = '#6a4a2a'; for (const [ox, oy, r] of [[-40, 5, 4], [-22, 11, 3], [30, 9, 4], [42, 3, 3]]) { ctx.beginPath(); ctx.arc(px + ox, py + oy, r, 0, 6.3); ctx.fill(); } }
      ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const wx of [10, 20, 31, 41, 54]) { const g = ctx.createRadialGradient(wx * 32, 4 * 32, 4, wx * 32, 4 * 32, 90); g.addColorStop(0, `rgba(255,170,80,${.1 + .03 * Math.sin(time * 2 + wx)})`); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(wx * 32, 4 * 32, 90, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  registerMap({ id: 'dmole', challenge: true, hidden: true, name: 'Las madrigueras de los topos', label: 'Las madrigueras de los topos', ico: '⛏️', boss: 'Super Topo', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DMO_MAP, paint: m => dmoPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '⛏️ Las madrigueras de los topos', bg: '#0c0603',
    torches: () => [[4, 1.9], [10.5, 1.9], [17, 7.1], [24, 1.9], [30, 7.1], [37, 1.9], [43, 7.1], [49.4, 1.9], [49.4, 7.1], [52, 1.5], [60, 1.5], [52, 7.5], [60, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(16,8,3,.66)', onEnter: () => dgEnter(), update: dt => dgUpdate(dt), drawGround: t => dmoGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
