  // ===== Reino de las Hadas · los enemigos lindos y la Reina de las Hadas =====
  // The foes look like a picture book (a cotton bunny, a crystal butterfly, a dancing mushroom) and rot a little more the further east they stand.
  // The Queen fights with fairy magic (petals, blooms, fireflies, butterflies) and, at half life and at a quarter, drops her glamour: the ultimate is withering and red.
  const FAB_L = () => BOSS_LV.fairy || 195;
  const faeDmg = k => Math.max(1, bossDmgAt(FAB_L()) * k * foeDmgK());
  const FAB_GROUPS = [[11, ['bun', 'bun']], [19, ['bun', 'bfly']], [27, ['shroom', 'bun', 'bfly']], [35, ['bfly', 'bfly', 'bun']], [43, ['shroom', 'bun', 'bun', 'bfly']], [51, ['bfly', 'shroom', 'shroom', 'bun']], [59, ['bun', 'bun', 'bfly', 'bfly']], [67, ['shroom', 'bfly', 'bfly', 'bun', 'bun']]];
  const faeSafe = d => d.dead || d.fly || d.inv > 0;
  function faeFightInit(R) { R.groups = FAB_GROUPS.map(([col, list]) => ({ col, list, done: !!(cfg.skipMobs && PROFILE === 'test') })); R.fb = []; R.bl = []; R.rg = []; R.th = []; R.sp = []; R.sw = []; R.wf = []; R.boss = null; R.ultK = 0; R.sealed = false; }
  // ---------- the foes ----------
  function faeSpawnFoe(kind, x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(30, Math.round(bossPool(FAB_L(), kind === 'bun' ? 1.5 : kind === 'bfly' ? 1 : 2.1)));
    Object.assign(h, { fae: kind, r: kind === 'shroom' ? 11 : 9, speed: 0, dmg: 0, maxHp: HP, hp: HP, ws: 'walk', wt: 0, cdA: .8 + Math.random() * 1.4, face: -1, side: Math.random() < .5 ? 1 : -1, ai: faeFoeAI, drawFn: faeFoeDraw });
    burst(x, y, 8, [255, 190, 225]); return h;
  }
  function faeFoeAI(h, dt) {
    const R = city.fae, d = dragon; h.t += dt; h.wt += dt; h.cdA -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, safe = faeSafe(d); h.vx = h.vy = 0; if (h.ws !== 'lunge') h.face = dx < 0 ? -1 : 1;
    if (h.fae === 'bun') {
      if (h.ws === 'walk') { if (dist > 46) { h.vx = ux * 62; h.vy = uy * 62; } if (dist < 84 && h.cdA <= 0) { h.ws = 'wind'; h.wt = 0; } }
      else if (h.ws === 'wind') { h.lx = ux; h.ly = uy; if (h.wt > .45) { h.ws = 'lunge'; h.wt = 0; h.hitD = false; faeSnd('pop'); } }
      else if (h.ws === 'lunge') { h.vx = h.lx * 230; h.vy = h.ly * 230; if (!h.hitD && !safe && dist < 22) { h.hitD = true; hurtDragon({ x: h.x, y: h.y, dmg: faeDmg(.3) }); nudge(d, h.lx, h.ly, 190, .12); } if (h.wt > .28) { h.ws = 'walk'; h.cdA = 1.4 + Math.random() * .9; } }
    } else if (h.fae === 'bfly') {
      if (h.ws === 'walk') { const sp = 58; if (dist > 210) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 130) { h.vx = -ux * sp; h.vy = -uy * sp; } else { h.vx = -uy * sp * .6 * h.side; h.vy = ux * sp * .6 * h.side; } if (h.cdA <= 0) { h.ws = 'aim'; h.wt = 0; } }
      else if (h.ws === 'aim') { h.aa = Math.atan2(d.y - 4 - (h.y - 8), d.x - h.x); if (h.wt > .7) { R.fb.push({ x: h.x, y: h.y - 8, vx: Math.cos(h.aa) * 150, vy: Math.sin(h.aa) * 150, t: 0, dmg: faeDmg(.26), k: 'star' }); faeSnd('zap'); h.ws = 'walk'; h.cdA = 1.9 + Math.random() * 1.1; } }
    } else {
      if (h.ws === 'walk') { if (dist > 120) { h.vx = ux * 36; h.vy = uy * 36; } if (h.cdA <= 0 && dist < 190) { h.ws = 'puff'; h.wt = 0; } }
      else if (h.ws === 'puff') { if (h.wt > .8) { R.sp.push({ x: h.x, y: h.y, t: 0, hit: false }); faeSnd('spore'); h.ws = 'walk'; h.cdA = 2.6 + Math.random() * 1.2; } }
    }
    moveBody(h, dt, h.r);
  }
  const faeInk = (c, lo) => faeC(lo, [50, 30, 48], c);
  function faeBunDraw(h, t, c) {
    const mv = Math.hypot(h.vx, h.vy) > 6, hop = h.ws === 'lunge' ? -9 : mv ? -Math.abs(Math.sin(t * 9)) * 4 : 0, sq = h.ws === 'wind' ? .82 + Math.sin(h.wt * 30) * .03 : 1;
    const coat = faeC([255, 250, 252], [156, 146, 164], c), line = faeC([150, 110, 150], [56, 36, 62], c), pink = faeC([255, 170, 200], [150, 60, 100], c);
    ctx.translate(0, hop); ctx.lineWidth = 1; ctx.strokeStyle = line; ctx.lineJoin = 'round';
    ctx.fillStyle = coat; ctx.beginPath(); ctx.arc(-9, 2, 3.4, 0, 6.3); ctx.fill(); ctx.stroke(); // the cotton tail
    const ear = (x, y, a, big) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(0, -big, 2.6, big, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = pink; ctx.beginPath(); ctx.ellipse(0, -big + .6, 1.2, big * .7, 0, 0, 6.3); ctx.fill(); ctx.restore(); };
    ear(3.4, -8, -.25 + Math.sin(t * 2) * .06, 7.5);
    ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(-1, 2, 8.4, 6.2 * sq, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = faeC([255, 232, 240], [130, 120, 140], c); ctx.beginPath(); ctx.ellipse(-5, 6.4, 4, 2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(4, 7.4, 2.4, 1.5, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = coat; ctx.beginPath(); ctx.arc(6, -3.6, 5.4, 0, 6.3); ctx.fill(); ctx.stroke();
    ear(7.4, -8, .75 + (h.ws === 'wind' ? .4 : 0), 6.5); // the floppy one
    ctx.fillStyle = pink; ctx.globalAlpha = .55; ctx.beginPath(); ctx.ellipse(7.6, -1.4, 1.8, 1.1, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1;
    if (c < .45) { ctx.fillStyle = '#2a1830'; ctx.beginPath(); ctx.ellipse(8, -4.6, 1.5, 2, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8.5, -5.4, .6, 0, 6.3); ctx.fill(); }
    else { ctx.strokeStyle = '#2a0c20'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(6.8, -5.6); ctx.lineTo(9.2, -3.2); ctx.moveTo(9.2, -5.6); ctx.lineTo(6.8, -3.2); ctx.stroke(); ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(4, -1.2); ctx.lineTo(9, -.2); for (let k = 0; k < 3; k++) { ctx.moveTo(5.4 + k * 1.6, -1.6); ctx.lineTo(5.6 + k * 1.6, -.2); } ctx.stroke(); } // (an X for an eye and stitches on the cheek)
    ctx.fillStyle = pink; ctx.beginPath(); ctx.arc(10.8, -2.6, 1, 0, 6.3); ctx.fill();
    const fx = 3.6, fy = -10.6; ctx.fillStyle = faeC([255, 214, 110], [120, 40, 40], c); for (let p = 0; p < 5; p++) { ctx.beginPath(); ctx.arc(fx + Math.cos(p * 1.26) * 1.5, fy + Math.sin(p * 1.26) * 1.5, 1, 0, 6.3); ctx.fill(); } ctx.fillStyle = faeC([255, 255, 255], [60, 30, 50], c); ctx.beginPath(); ctx.arc(fx, fy, .8, 0, 6.3); ctx.fill();
  }
  function faeBflyDraw(h, t, c) {
    const fl = h.ws === 'aim' ? .2 + Math.sin(t * 30) * .08 : Math.sin(t * 13) * .5 + .5, aim = h.ws === 'aim' ? Math.min(1, h.wt / .7) : 0;
    ctx.translate(0, -12 + Math.sin(t * 3) * 2); const line = faeC([140, 110, 190], [50, 30, 60], c);
    if (aim > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 16 + aim * 8); g.addColorStop(0, `rgba(255,230,255,${.35 + aim * .4})`); g.addColorStop(1, 'rgba(200,160,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 16 + aim * 8, 0, 6.3); ctx.fill(); ctx.restore(); }
    for (const [sx, up] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      ctx.save(); ctx.rotate(sx * (up > 0 ? -.5 - fl * .7 : .5 + fl * .5) + (up > 0 ? 0 : 0)); ctx.scale(sx < 0 ? -1 : 1, 1); const rx = up > 0 ? 10 : 7, ry = up > 0 ? 6.4 : 4.4, g = ctx.createLinearGradient(0, 0, rx * 1.6, 0);
      g.addColorStop(0, faeC([255, 214, 244], [150, 40, 110], c, .8)); g.addColorStop(1, faeC([170, 214, 255], [50, 14, 60], c, .6));
      ctx.fillStyle = g; ctx.strokeStyle = line; ctx.lineWidth = .8; ctx.beginPath(); ctx.ellipse(rx * .8, up > 0 ? -ry * .5 : ry * .5, rx, ry, 0, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = faeC([255, 255, 255], [90, 30, 70], c, .6); ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(rx * 1.6, up > 0 ? -ry * .7 : ry * .7); ctx.moveTo(1, 0); ctx.lineTo(rx * 1.4, up > 0 ? -ry * .1 : ry * .1); ctx.stroke();
      if (c > .4) { ctx.fillStyle = 'rgba(30,6,30,.7)'; ctx.beginPath(); ctx.arc(rx * 1.1, up > 0 ? -ry * .5 : ry * .5, 1.5 + c, 0, 6.3); ctx.fill(); } // (little holes in the wings)
      ctx.restore();
    }
    ctx.fillStyle = faeC([240, 200, 255], [90, 40, 90], c); ctx.strokeStyle = line; ctx.lineWidth = .8; ctx.beginPath(); ctx.ellipse(0, 1, 2, 6, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = faeC([255, 236, 250], [150, 100, 150], c); ctx.beginPath(); ctx.arc(0, -6, 3.2, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a1830'; if (c < .5) { ctx.beginPath(); ctx.arc(-1.2, -6.2, 1, 0, 6.3); ctx.arc(1.2, -6.2, 1, 0, 6.3); ctx.fill(); } else { ctx.fillRect(-2, -6.6, 1.8, 1.2); ctx.fillRect(.4, -6.6, 1.8, 1.2); }
    ctx.strokeStyle = line; ctx.lineWidth = .7; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx, -8.6); ctx.quadraticCurveTo(sx * 4, -12, sx * 6 + Math.sin(t * 4) * 1, -13); ctx.stroke(); ctx.fillStyle = faeC([255, 230, 120], [150, 30, 60], c); ctx.beginPath(); ctx.arc(sx * 6 + Math.sin(t * 4) * 1, -13, 1.2, 0, 6.3); ctx.fill(); }
  }
  function faeShroomDraw(h, t, c) {
    const puff = h.ws === 'puff' ? Math.min(1, h.wt / .8) : 0, dance = Math.sin(t * 5) * .1 * (1 - puff), bob = Math.abs(Math.sin(t * 5)) * -2.4 * (1 - puff);
    const line = faeC([120, 70, 100], [40, 20, 40], c), cap = faeC([255, 130, 180], [100, 36, 70], c);
    ctx.translate(0, bob); ctx.rotate(dance); ctx.lineJoin = 'round'; ctx.lineWidth = 1;
    ctx.fillStyle = faeC([252, 238, 218], [150, 138, 130], c); ctx.strokeStyle = line; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 3, 9 - bob * .5, 2.2, 1.8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } // feet
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.quadraticCurveTo(-6.4, 7, -4, 9); ctx.lineTo(4, 9); ctx.quadraticCurveTo(6.4, 7, 5, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const sx of [-1, 1]) { ctx.strokeStyle = line; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx * 5, 3); ctx.lineTo(sx * (8 + Math.sin(t * 5 + sx) * 1.4), 1 - Math.abs(Math.sin(t * 5)) * 2 - puff * 3); ctx.stroke(); ctx.strokeStyle = faeC([252, 238, 218], [150, 138, 130], c); ctx.lineWidth = .8; ctx.stroke(); }
    ctx.lineWidth = 1; ctx.fillStyle = '#2a1830'; if (c < .45) { ctx.beginPath(); ctx.arc(-2, 3.4, 1.1, 0, 6.3); ctx.arc(2, 3.4, 1.1, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-1.6, 2.7, .6, .6); ctx.fillRect(2.4, 2.7, .6, .6); ctx.strokeStyle = '#2a1830'; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(0, 5, puff > .3 ? 1.2 : 1.7, puff > .3 ? 0 : .2, puff > .3 ? 6.3 : Math.PI - .2); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(-2, 3.4, 1.2, 0, 6.3); ctx.arc(2, 3.4, 1.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#9a3a5a'; ctx.fillRect(-1.6, 3.2, .7, .7); ctx.strokeStyle = '#2a1830'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-2.4, 5.6); ctx.lineTo(2.4, 5.6); for (let k = 0; k < 4; k++) { ctx.moveTo(-1.8 + k * 1.2, 5); ctx.lineTo(-1.8 + k * 1.2, 6.3); } ctx.stroke(); }
    ctx.save(); ctx.translate(0, -1); ctx.scale(1 + puff * .22, 1 + puff * .12); ctx.fillStyle = cap; ctx.strokeStyle = line; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(0, 0, 11.5, 8.4, 0, Math.PI, 0); ctx.lineTo(11.5, 1); ctx.quadraticCurveTo(0, 3.6, -11.5, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = faeC([255, 255, 255], [60, 24, 46], c, .95); for (const [x, y, r] of [[-5.6, -4, 2], [2.4, -6, 2.4], [6.8, -2.4, 1.6], [-1.4, -2, 1.3]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); }
    if (c > .5) { ctx.strokeStyle = 'rgba(20,0,20,.7)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(-4, -5); ctx.lineTo(-5, -1); ctx.stroke(); }
    ctx.restore();
    if (puff > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,240,150,${.25 * puff})`; ctx.beginPath(); ctx.arc(0, -4, 14 + puff * 8, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function faeFoeDraw(h, time) {
    const dead = h.state === 'dead', t = h.t || 0, c = faiC(h.x), f = h.face || 1;
    ctx.save(); ctx.translate(h.x, h.y); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, h.fae === 'bfly' ? 10 : 9, h.fae === 'shroom' ? 11 : 8, 2.8, 0, 0, 6.3); ctx.fill();
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2); if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .65;
    if (dead) { ctx.rotate(h.deadT * 5); ctx.scale(Math.max(.1, 1 - h.deadT * .8), Math.max(.1, 1 - h.deadT * .8)); }
    ctx.scale(f, 1); if (h.fae === 'bun') faeBunDraw(h, t, c); else if (h.fae === 'bfly') faeBflyDraw(h, t, c); else faeShroomDraw(h, t, c);
    ctx.restore();
    if (!dead) { if (h.fae === 'bfly' && h.ws === 'aim') { ctx.save(); ctx.strokeStyle = `rgba(255,160,230,${.2 + .4 * Math.min(1, h.wt / .7)})`; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(h.x, h.y - 20); ctx.lineTo(h.x + Math.cos(h.aa) * 150, h.y - 20 + Math.sin(h.aa) * 150); ctx.stroke(); ctx.restore(); }
      if (h.fae === 'bun' && h.ws === 'wind') { ctx.fillStyle = 'rgba(255,120,180,.9)'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('♥', h.x, h.y - 26 - Math.sin(h.wt * 20) * 2); } }
  }
  // ---------- the Queen ----------
  function faeBossStart(R) {
    const F = R.F; spawnHero('knight', F.x, F.y); const h = heroes[heroes.length - 1], L = FAB_L(), HP = bossPool(L, 75);
    Object.assign(h, { queen: true, mini: true, title: '✦ La Reina de las Hadas ✦', r: 20, speed: 0, dmg: bossDmgAt(L), maxHp: HP, hp: HP, face: -1, ws: 'intro', wt: 0, cdA: 1.4, last: '', ults: 0, tilt: 0, cor: 1, tx: F.x, ty: F.y, mvT: 0, sa: 0, sf: 0, pn: null, pf: null, fv: Object.assign({}, F, { glitch: false }),
      ai: faeQueenAI, drawFn: faeQueenDraw, takenFn: (hh, a) => hh.dying || hh.ws === 'intro' ? 0 : hh.ws === 'ultc' ? a * .25 : hh.ws === 'tired' ? a * 1.7 : a, onKill: faeQueenKill });
    R.boss = h; F.show = false; R.sealed = true; for (let y = 4; y <= 7; y++) grid[y][FAI_ARCH] = 1; // the gate closes behind you
    for (let i = 0; i < 14; i++) R.spk.push({ x: F.x + (Math.random() - .5) * 30, y: F.y - Math.random() * 20, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 30, t: 0, life: .8, c: [255, 190, 230], g: 30 });
  }
  function faeQueenAI(h, dt) {
    const R = city.fae, d = dragon, T = TILE; h.t += dt; if (h.dying) { h.vx = h.vy = 0; return; } h.wt += dt; h.cdA -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, p2 = h.hp < h.maxHp * .5, f = h.face || 1, go = s => { h.ws = s; h.wt = 0; h.f = 0; }; h.vx = h.vy = 0;
    const ult = h.ws === 'ultc' || h.ws === 'ulta', bx0 = (FAI_ARCH + 2.2) * T, bx1 = (FAI_COLS - 1.8) * T, by0 = 2.7 * T, by1 = 9.1 * T;
    const move = (tx, ty, sp) => { const l = Math.hypot(tx - h.x, ty - h.y) || 1; if (l > 5) { h.x += (tx - h.x) / l * Math.min(sp * dt, l); h.y += (ty - h.y) / l * Math.min(sp * dt, l); } };
    if (!ult) h.face = dx < 0 ? -1 : 1; h.pn = h.pf = null; h.fv.sc = 1 + 1 * faeSm(h.t / 1.3);
    if (h.ws === 'intro') { h.fv.flap = 9; if (h.wt > 1.5) { go('idle'); h.cdA = 1; } }
    else if (h.ws === 'idle') {
      h.mvT -= dt; if (h.mvT <= 0) { const a = Math.random() * 6.283, r = 120 + Math.random() * 90; h.tx = Math.max(bx0, Math.min(bx1, d.x + Math.cos(a) * r)); h.ty = Math.max(by0, Math.min(by1, d.y + Math.sin(a) * r * .7)); h.mvT = 1.4 + Math.random() * 1.2; }
      move(h.tx, h.ty, p2 ? 74 : 58);
      if (h.cdA <= 0 && !d.dead) {
        if ((h.ults === 0 && h.hp < h.maxHp * .55) || (h.ults === 1 && h.hp < h.maxHp * .22)) { go('ultc'); R.ultT = 0; floatTxt(h.x, h.y - 60, '...'); say('¡RUINA MARCHITA!', '#ff4a7a', true); faeSnd('ult'); shake = Math.max(shake, .5); R.bub = { txt: h.ults ? 'Que NADA vuelva a florecer.' : 'Todo lo bello... se marchita.', t: 0, life: 2.4, tone: 2 }; }
        else { const foes = heroes.filter(o => o.fae && o.state !== 'dead').length, opt = ['petals', 'bloom', 'spiral', 'summon'].filter(k => k !== h.last && (k !== 'summon' || foes < 3)), k = opt[Math.floor(Math.random() * opt.length)]; h.last = k; go(k); h.ax = ux; h.ay = uy; if (k === 'summon') faeSnd('chime'); }
      }
    } else if (h.ws === 'petals') {
      h.pn = [h.x + f * 22, h.y - 52]; h.pf = [h.x - f * 14, h.y - 8]; if (h.wt < .55) { h.ax = ux; h.ay = uy; }
      if (h.wt > .75 && !h.f) { h.f = 1; const n = p2 ? 7 : 5, a0 = Math.atan2(h.ay, h.ax); for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * .2; R.fb.push({ x: h.x + f * 14, y: h.y - 14, vx: Math.cos(a) * 175, vy: Math.sin(a) * 175, t: 0, dmg: faeDmg(.22), k: 'petal', a: Math.random() * 6 }); } faeSnd('zap'); }
      if (h.wt > 1.25) { go('idle'); h.cdA = p2 ? .9 : 1.5; }
    } else if (h.ws === 'bloom') {
      h.pn = [h.x + f * 26, h.y + 16]; h.pf = [h.x - f * 18, h.y + 12]; if (!h.f) { h.f = 1; const n = p2 ? 6 : 4; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = i < 2 ? 8 : 20 + Math.random() * 100; R.bl.push({ x: Math.max(bx0 - 30, Math.min(bx1, d.x + Math.cos(a) * r)), y: Math.max(by0, Math.min(by1 + 20, d.y + Math.sin(a) * r * .8)), t: -i * .22, hit: false }); } faeSnd('chime'); }
      if (h.wt > 1.9) { go('idle'); h.cdA = p2 ? 1 : 1.4; }
    } else if (h.ws === 'spiral') {
      h.pn = [h.x + 12, h.y - 62]; h.pf = [h.x - 12, h.y - 62]; move(FAI_BX, FAI_BY - 12, 90); h.sf -= dt;
      if (h.wt > .6 && h.wt < 3 && h.sf <= 0) { h.sf = .13; h.sa += .55; for (let k = 0; k < (p2 ? 2 : 1); k++) { const a = h.sa + k * Math.PI; R.fb.push({ x: h.x, y: h.y - 6, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125, t: 0, dmg: faeDmg(.15), k: 'spark' }); } if (Math.random() < .3) faeSnd('pop'); }
      if (h.wt > 3.3) { go('idle'); h.cdA = 1.4; }
    } else if (h.ws === 'summon') {
      h.pn = [h.x + f * 40, h.y - 30]; h.pf = [h.x - f * 40, h.y - 30];
      if (h.wt > .6 && !h.f) { h.f = 1; for (const sx of [-1, 1]) { const x = Math.max(bx0, Math.min(bx1, h.x + sx * 46)), y = Math.max(by0, Math.min(by1, h.y + 14)); faeSpawnFoe('bfly', x, y); } faeSnd('pop'); }
      if (h.wt > 1.4) { go('idle'); h.cdA = 1.6; }
    } else if (h.ws === 'ultc') {
      h.pn = [h.x + 54, h.y - 22]; h.pf = [h.x - 54, h.y - 22]; move(FAI_BX, FAI_BY - 14, 95); h.fv.glitch = true;
      if (h.wt > 1.5) go('ulta');
    } else if (h.ws === 'ulta') {
      h.pn = [h.x + 52, h.y - 40]; h.pf = [h.x - 52, h.y - 40]; h.fv.glitch = true; const times = h.ults === 0 ? [0, 1.1, 2.2] : [0, .9, 1.8, 2.7, 3.6], end = h.ults === 0 ? 3.6 : 5.1; h.ru = h.ru || 0;
      while (h.ru < times.length && h.wt >= times[h.ru]) { const ga = Math.atan2(d.y - (h.y + 30), d.x - h.x) + (Math.random() - .5) * .9; R.rg.push({ x: h.x, y: h.y + 30, a: ga, gap: 1.1, t: 0, hit: false }); h.ru++; faeSnd('ult'); shake = Math.max(shake, .35); }
      h.sf -= dt; if (h.sf <= 0 && h.wt < end - .8) { h.sf = h.ults ? .38 : .55; const a = Math.random() * 6.283, r = Math.random() * 95; R.th.push({ x: Math.max(bx0 - 30, Math.min(bx1, d.x + Math.cos(a) * r)), y: Math.max(by0, Math.min(by1 + 20, d.y + Math.sin(a) * r * .8)), t: 0, hit: false }); }
      if (h.wt > end) { h.ults++; h.ru = 0; go('tired'); R.bub = { txt: '...ah... otra vez...', t: 0, life: 1.8, tone: 1 }; }
    } else if (h.ws === 'tired') {
      h.tilt = .3 * faeSm(Math.min(1, h.wt / .5)); h.fv.flap = 2.4; h.fv.amp = .6; h.pn = [h.x + f * 6, h.y + 18]; h.pf = [h.x - f * 6, h.y + 18]; h.y += Math.sin(h.t * 2) * .1;
      if (h.wt > 3) { h.tilt = 0; go('idle'); h.cdA = .8; }
    }
    if (h.ws !== 'tired') h.tilt += (0 - h.tilt) * Math.min(1, dt * 6);
    h.x = Math.max(bx0, Math.min(bx1, h.x)); h.y = Math.max(by0, Math.min(by1, h.y));
  }
  function faeQueenKill(h) {
    const R = city.fae; if (!h.dying) { h.dying = true; h.hp = 1; h.ws = 'dying'; R.ph = 3; R.et = 0; R.fb = []; R.bl = []; R.rg = []; R.th = []; R.sp = []; for (const o of heroes) if (o.fae && o.state !== 'dead') { o.state = 'dead'; o.deadT = 0; } cine = { t: 0, x: h.x, y: h.y, len: 9999 }; shake = 1.1; R.stop = .25; faeSnd('snap'); faeSnd('screech'); R.sw.push({ x: h.x, y: h.y + 20, t: 0, c: '255,210,240' }); for (let i = 0; i < 22; i++) { const a = Math.random() * 6.283, v = 50 + Math.random() * 110; R.wf.push({ x: h.x + (Math.random() - .5) * 16, y: h.y - 4 + (Math.random() - .5) * 16, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, a: Math.random() * 6, va: (Math.random() - .5) * 14, t: 0, life: 1.6 + Math.random() * 1.2, s: 3 + Math.random() * 4, c: i % 3 ? [255, 190, 235] : [150, 220, 255], dark: i % 4 === 0 }); } }
    return true;
  }
  function faeQueenDraw(h, time) {
    const R = city.fae, F = h.fv; if (h.state === 'dead') return; const ult = h.ws === 'ultc' || h.ws === 'ulta', t = h.t || 0, tgt = ult ? 1 : h.ws === 'tired' ? .85 : .42 + .28 * (1 - Math.max(0, h.hp) / h.maxHp);
    h.cor += (tgt - h.cor) * .04; F.cor = h.cor; F.glitch = ult && h.ws !== 'ultc' || (ult && Math.sin(t * 40) > -.6) || !!h.glt; F.x = h.x; F.y = h.y + (h.landed ? 2 : 6 + (h.ws === 'tired' ? 4 : Math.sin(t * 2.2) * 2)); F.f = h.face || 1; F.tilt = h.tilt || 0; F.gy = h.landed ? h.y + 16 : h.y + 40;
    F.nT = h.pn; F.fT = h.pf; F.fist = false; if (h.ws !== 'tired' && h.ws !== 'intro') { F.flap = ult ? 5 : h.ws === 'dying' ? 2.4 : 7; F.amp = ult ? 1.7 : 1; } F.show = true;
    F.eye = h.ws === 'dying' && R.et > 5.5 ? 'closed' : h.ws === 'petals' || h.ws === 'spiral' ? 'narrow' : 'open';
    F.mouth = ult ? 'grin' : h.ws === 'tired' ? 'flat' : h.hurtFlash > 0 ? 'grit' : h.ws === 'petals' || h.ws === 'bloom' || h.ws === 'summon' ? 'open' : h.ws === 'dying' ? 'flat' : 'smile';
    ctx.save(); const fa = h.fadeK === undefined ? 1 : h.fadeK; ctx.globalAlpha = fa * (h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0 ? .7 : 1); faeDrawFairy(R, F, t); ctx.restore(); R.F.hd = F.hd; R.F.hw = F.hw;
  }
  // ---------- the fall of the Queen ----------
  function faeEnd(dt, R) {
    const h = R.boss, d = dragon, U = R.U, gy = FAI_BY + 6; R.et += dt; const t = R.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.pn = h.pf = null;
    if (cine) { cine.x += (((h.x + FAE_U1X) / 2) - cine.x) * Math.min(1, dt * 2); cine.y += (((h.y + FAE_U1Y) / 2) - cine.y) * Math.min(1, dt * 2); }
    const at = (key, time, fn) => { if (t >= time && !R['e' + key]) { R['e' + key] = true; fn(); } };
    // 1. the glamour breaks: she convulses, flickers between pretty and rotten, her wings fail
    if (t < 2.4) { h.x += Math.sin(t * 90) * 1.3 * (1 - t / 2.4); h.cor = Math.sin(t * (34 - t * 8)) > 0 ? 1 : .3; h.glt = Math.sin(t * 25) > .2; h.fv.flap = 14 - t * 3; h.fv.amp = 1.6 * (1 - t / 2.4); }
    else { h.cor += (.25 - h.cor) * Math.min(1, dt * 1.2); h.glt = false; h.fv.flap = 2; h.fv.amp = .25; }
    // 2. she arches back, then drops like a stone
    if (!h.landed) {
      if (t < 1.1) { h.y -= 18 * dt; h.tilt = -.2 * faeSm(t / 1.1); }
      if (t < 1.8) h.x += (FAI_BX + 40 - h.x) * Math.min(1, dt * 2.2); // (she drifts away from the unicorn before she drops)
      else { h.fy = (h.fy || 0) + 520 * dt; h.y = Math.min(gy, h.y + h.fy * dt); h.tilt = faeL(-.2, 1.25, faeSm(faeK(t, 1.1, 1.9)));
        if (h.y >= gy) { h.landed = true; h.y = gy; shake = Math.max(shake, .7); faeSnd('thud'); R.sw.push({ x: h.x, y: h.y + 14, t: 0, c: '230,190,215' }); for (let i = 0; i < 16; i++) faeDust(R, h.x + (Math.random() - .5) * 46, h.y + 14, (Math.random() - .5) * 70, -8 - Math.random() * 12, 4 + Math.random() * 4); }
      }
    } else { h.tilt = faeL(h.tilt, 1.32 + Math.sin(t * 1.4) * .02, Math.min(1, dt * 3)); if (t < 4 && Math.random() < dt * 5) h.x += (Math.random() - .5) * 2; }
    // 3. the corruption leaves her body as black smoke and ash
    if (t > .3 && t < 10.8 && Math.random() < dt * (t < 9.4 ? 24 : 50)) R.spk.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - Math.random() * 16, vx: (Math.random() - .5) * 16, vy: -22 - Math.random() * 30, t: 0, life: 1.4 + Math.random(), c: [120, 30, 110], g: -4, ash: true });
    at(0, 1.3, () => { for (let i = 0; i < 10; i++) R.wf.push({ x: h.x + (Math.random() - .5) * 10, y: h.y - 26, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 30, a: Math.random() * 6, va: (Math.random() - .5) * 8, t: 0, life: 2.6, s: 3.2, c: [[255, 160, 210], [255, 240, 140], [200, 170, 255], [255, 255, 255]][i % 4], flower: true }); }); // the flowers of her crown come loose
    at(1, 3.2, () => faeSnd('crumble'));
    // her complaint: nothing wise, only an angry, annoyed grunt
    at(2, .55, () => { R.bub = { txt: '¡AAAARGH!', t: 0, life: 2.2, tone: 2 }; });
    at(3, 4, () => { R.bub = { txt: '¡Mal... dito...!', t: 0, life: 1.8, tone: 2 }; });
    // the unicorn gets a little colour back; its light flows from her to it
    U.drain = faeL(1, .3, faeSm(faeK(t, 2, 8))); U.tear = 1;
    if (t > 1.6 && t < 9 && Math.random() < dt * 14) { const src = [h.x + (Math.random() - .5) * 14, h.y - 8 + (Math.random() - .5) * 20], g = faeUniMats(U), tg = faeAp(g.Mb, (Math.random() - .5) * 26, -17); R.motes.push({ sx: src[0], sy: src[1], ox: (Math.random() - .5) * 50, oy: -22 - Math.random() * 30, ex: tg[0], ey: tg[1], t: 0, dur: 1 + Math.random() * .6, c: [[255, 168, 212], [204, 178, 255], [158, 218, 255], [176, 244, 208], [255, 224, 158]][Math.floor(Math.random() * 5)] }); }
    if (t > 9.4) h.fadeK = Math.max(0, 1 - (t - 9.4) / 1.5);
    at(4, 10.9, () => { h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 400; city.won = true; shake = 1; skGrant('unicorn'); R.sw.push({ x: h.x, y: h.y + 14, t: 0, c: '150,60,140' }); for (let i = 0; i < 36; i++) R.spk.push({ x: h.x + (Math.random() - .5) * 24, y: h.y - Math.random() * 24, vx: (Math.random() - .5) * 90, vy: -26 - Math.random() * 50, t: 0, life: 1.6, c: [110, 24, 100], g: -6, ash: true }); say('¡La Reina de las Hadas ha caído! +400 oro', '#ffd6ec', true); faeSnd('chime'); });
    // 4. her broken horn is on the floor... and you take it
    if (t > 11.3 && t < 13.4) for (let i = R.shards.length - 1; i >= 0; i--) { const s = R.shards[i]; s.fl = true; s.x += (d.x - s.x) * Math.min(1, dt * 3.4); s.y += (d.y - 6 - s.y) * Math.min(1, dt * 3.4); s.a += dt * 10; if (Math.hypot(d.x - s.x, d.y - 6 - s.y) < 8) { R.shards.splice(i, 1); R.motes.push({ sx: d.x, sy: d.y - 6, ex: d.x, ey: d.y - 18, ox: (Math.random() - .5) * 20, oy: -10, t: 0, dur: .5, c: [255, 224, 140] }); } }
    at(5, 12.5, () => { R.shards.length = 0; floatTxt(d.x, d.y - 30, '🦄 ¡Cuerno del unicornio!'); burst(d.x, d.y - 8, 20, [255, 224, 140]); faeSnd('chime'); });
    if (t > 15.4) { cine = null; travel('dungeon'); }
  }
  // ---------- the flow, the hazards and what they look like ----------
  function faeFightUpdate(dt, R) {
    if (!R || !R.groups) return; const d = dragon, safe = faeSafe(d);
    if (R.ph === 0) for (const g of R.groups) if (!g.done && d.x > (g.col - 3) * TILE) { g.done = true; g.list.forEach(kind => { let x, y, k = 0; do { x = (g.col + 3 + Math.random() * 3) * TILE; y = (3.6 + Math.random() * 4) * TILE; } while (solidAt(x, y) && ++k < 20); faeSpawnFoe(kind, x, y); }); }
    if (R.ph >= 2) { const B = R.boss, ult = B && (B.ws === 'ultc' || B.ws === 'ulta'); R.ultK = ult ? Math.min(1, R.ultK + dt / 1.2) : Math.max(0, R.ultK - dt * .7); R.dark = (R.ph === 2 ? .35 : Math.max(0, .35 - R.et * .035)) + .22 * R.ultK; }
    if (R.ph === 3 && R.boss) faeEnd(dt, R);
    for (let i = R.sw.length - 1; i >= 0; i--) { R.sw[i].t += dt; if (R.sw[i].t > 1.1) R.sw.splice(i, 1); }
    for (let i = R.wf.length - 1; i >= 0; i--) { const w = R.wf[i]; w.t += dt; w.x += w.vx * dt; w.y += w.vy * dt; w.vy += 120 * dt; w.vx *= .985; w.a += w.va * dt; if (w.t > w.life) R.wf.splice(i, 1); }
    for (let i = R.fb.length - 1; i >= 0; i--) { const b = R.fb[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 3.2 || solidAt(b.x, b.y)) { R.fb.splice(i, 1); continue; } if (!safe && Math.hypot(b.x - d.x, b.y - (d.y - 4)) < (b.k === 'petal' ? 12 : 10)) { hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); burst(b.x, b.y, 6, [255, 190, 225]); R.fb.splice(i, 1); } }
    for (let i = R.bl.length - 1; i >= 0; i--) { const b = R.bl[i]; b.t += dt; if (b.t >= .9 && !b.hit) { b.hit = true; faeSnd('bloom'); burst(b.x, b.y - 6, 14, [255, 170, 220]); if (!safe && Math.hypot(d.x - b.x, (d.y - b.y) / .85) < 40) { hurtDragon({ x: b.x, y: b.y, dmg: faeDmg(.34) }); nudge(d, d.x - b.x, d.y - b.y || .01, 240, .15); } } if (b.t > 1.5) R.bl.splice(i, 1); }
    for (let i = R.th.length - 1; i >= 0; i--) { const b = R.th[i]; b.t += dt; if (b.t >= .8 && !b.hit) { b.hit = true; faeSnd('thorn'); shake = Math.max(shake, .15); burst(b.x, b.y - 4, 10, [200, 30, 80]); if (!safe && Math.hypot(d.x - b.x, (d.y - b.y) / .85) < 32) { hurtDragon({ x: b.x, y: b.y, dmg: faeDmg(.3) }); nudge(d, d.x - b.x, d.y - b.y || .01, 220, .15); } } if (b.t > 1.6) R.th.splice(i, 1); }
    for (let i = R.rg.length - 1; i >= 0; i--) { const r = R.rg[i]; r.t += dt; const rad = r.t * 250, dd = Math.hypot(d.x - r.x, d.y - r.y), ang = Math.atan2(d.y - r.y, d.x - r.x), da = Math.abs(Math.atan2(Math.sin(ang - r.a), Math.cos(ang - r.a)));
      if (!r.hit && !safe && Math.abs(dd - rad) < 18 && da > r.gap / 2) { r.hit = true; hurtDragon({ x: r.x, y: r.y, dmg: faeDmg(.38) }); nudge(d, d.x - r.x, d.y - r.y || .01, 320, .2); } if (r.t > 1.9) R.rg.splice(i, 1); }
    for (let i = R.sp.length - 1; i >= 0; i--) { const s = R.sp[i]; s.t += dt; const rad = s.t * 150, dd = Math.hypot(d.x - s.x, d.y - s.y); if (!s.hit && !safe && Math.abs(dd - rad) < 14) { s.hit = true; hurtDragon({ x: s.x, y: s.y, dmg: faeDmg(.3) }); nudge(d, d.x - s.x, d.y - s.y || .01, 200, .12); } if (s.t > .9) R.sp.splice(i, 1); }
  }
  function faeFightGround(R) { // what is on the floor: warnings, blooms, thorns, rings, spores, the sealed gate
    if (!R || !R.groups) return; ctx.save();
    if (R.sealed) { const x = (FAI_ARCH + .5) * TILE; ctx.strokeStyle = faeC([255, 160, 210], [70, 10, 50], Math.max(R.ultK, R.boss && R.boss.cor > .6 ? 1 : .35)); ctx.lineWidth = 3.4; ctx.lineCap = 'round'; for (let k = 0; k < 9; k++) { const y = 4 * TILE + k * (4 * TILE / 8); ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x + 9, y + 8, x - 6 + (k % 2) * 12, y + 16); ctx.stroke(); } ctx.fillStyle = '#ffb0d8'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x + (k % 2 ? 6 : -6), 4 * TILE + 14 + k * 28, 3, 0, 6.3); ctx.fill(); } }
    for (const b of R.bl) { const k = Math.min(1, Math.max(0, b.t) / .9), burst = b.t >= .9 ? (b.t - .9) / .5 : 0; if (b.t < 0) continue;
      if (!b.hit) { ctx.fillStyle = `rgba(255,150,210,${.1 + .1 * k})`; ctx.strokeStyle = `rgba(255,170,220,${.35 + .4 * k})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(b.x, b.y, 40 * (.4 + .6 * k), 34 * (.4 + .6 * k), 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7ad07a'; ctx.fillRect(b.x - .8, b.y - 4 - k * 8, 1.6, 4 + k * 8); ctx.fillStyle = `rgba(255,230,250,${.5 + .5 * k})`; ctx.beginPath(); ctx.arc(b.x, b.y - 6 - k * 8, 2 + k * 2.4, 0, 6.3); ctx.fill(); }
      else if (burst < 1) { ctx.save(); ctx.globalAlpha = 1 - burst; for (let p = 0; p < 8; p++) { const a = p * Math.PI / 4 + b.t, rr = 8 + burst * 30; ctx.fillStyle = p % 2 ? '#ff9ad0' : '#ffd0ea'; ctx.beginPath(); ctx.ellipse(b.x + Math.cos(a) * rr, b.y + Math.sin(a) * rr * .85, 9 * (1 - burst * .4), 4.5, a, 0, 6.3); ctx.fill(); } ctx.fillStyle = '#ffe98a'; ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, 6.3); ctx.fill(); ctx.restore(); } }
    for (const b of R.th) { const k = Math.min(1, b.t / .8);
      if (!b.hit) { ctx.fillStyle = `rgba(120,0,40,${.12 + .16 * k})`; ctx.strokeStyle = `rgba(255,40,90,${.3 + .5 * k})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(b.x, b.y, 32 * (.5 + .5 * k), 27 * (.5 + .5 * k), 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
      else { const e = Math.min(1, (b.t - .8) / .15), fade = Math.max(0, 1 - (b.t - 1.2) / .4); ctx.save(); ctx.globalAlpha = fade; for (let p = 0; p < 7; p++) { const a = p * 0.9 + 1, rr = 6 + (p % 3) * 8, x = b.x + Math.cos(a) * rr, y = b.y + Math.sin(a) * rr * .8, hh = (14 + (p % 3) * 7) * e; ctx.fillStyle = '#14040e'; ctx.strokeStyle = '#ff2a6a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + Math.sin(p) * 2, y - hh); ctx.lineTo(x + 3, y); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); } }
    for (const r of R.rg) { const rad = r.t * 250, fade = Math.min(1, (1.9 - r.t) / .5); ctx.save(); ctx.globalAlpha = Math.max(0, fade); ctx.lineCap = 'round'; const a0 = r.a + r.gap / 2, a1 = r.a - r.gap / 2 + 6.283;
      ctx.strokeStyle = 'rgba(255,30,90,.35)'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(r.x, r.y, rad, a0, a1); ctx.stroke(); ctx.strokeStyle = '#1a0614'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = '#ff2a6a'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#1a0614'; for (let a = a0; a < a1; a += 10 / Math.max(20, rad)) { ctx.beginPath(); ctx.moveTo(r.x + Math.cos(a - .012) * rad, r.y + Math.sin(a - .012) * rad); ctx.lineTo(r.x + Math.cos(a) * (rad + 8 + hash(Math.floor(a * 50), 7) * 6), r.y + Math.sin(a) * (rad + 8 + hash(Math.floor(a * 50), 7) * 6)); ctx.lineTo(r.x + Math.cos(a + .012) * rad, r.y + Math.sin(a + .012) * rad); ctx.fill(); }
      ctx.restore(); }
    for (const s of R.sp) { const rad = s.t * 150, fade = Math.max(0, 1 - s.t / .9); ctx.save(); ctx.globalAlpha = fade; ctx.strokeStyle = 'rgba(255,240,150,.5)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(s.x, s.y, rad, 0, 6.3); ctx.stroke(); ctx.fillStyle = '#fff6b0'; for (let p = 0; p < 14; p++) { const a = p * .449 + s.t * 2; ctx.beginPath(); ctx.arc(s.x + Math.cos(a) * rad, s.y + Math.sin(a) * rad, 2, 0, 6.3); ctx.fill(); } ctx.restore(); }
    const B = R.boss; if (B && B.ws === 'ultc') { const k = Math.min(1, B.wt / 1.5), gy = B.y + 30; ctx.strokeStyle = `rgba(255,30,90,${.5 * k})`; ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { const rr = ((B.wt * 90 + j * 50) % 150); ctx.beginPath(); ctx.ellipse(B.x, gy, rr, rr * .8, 0, 0, 6.3); ctx.stroke(); } ctx.fillStyle = `rgba(80,0,30,${.25 * k})`; ctx.beginPath(); ctx.ellipse(B.x, gy, 70 * k + 20, 56 * k + 16, 0, 0, 6.3); ctx.fill(); }
    for (const w of R.sw) { const k = w.t / 1.1, rr = 14 + k * 190; ctx.strokeStyle = `rgba(${w.c},${(1 - k) * .8})`; ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.ellipse(w.x, w.y, rr, rr * .72, 0, 0, 6.3); ctx.stroke(); }
    ctx.restore();
  }
  function faeFightDraw(R) { // the shots, above everything
    if (!R || !R.fb) return; ctx.save();
    for (const w of R.wf) { const k = w.t / w.life; ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.a); ctx.globalAlpha = Math.max(0, 1 - k * k); if (w.flower) { ctx.fillStyle = faiRgb(w.c); for (let p = 0; p < 5; p++) { ctx.beginPath(); ctx.arc(Math.cos(p * 1.26) * 1.6, Math.sin(p * 1.26) * 1.6, 1.3, 0, 6.3); ctx.fill(); } ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.3); ctx.fill(); } else { ctx.fillStyle = w.dark ? 'rgba(40,6,36,.85)' : faiRgb(w.c, .7); ctx.strokeStyle = w.dark ? 'rgba(255,40,100,.8)' : 'rgba(255,255,255,.8)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(-w.s, -w.s * .3); ctx.lineTo(0, -w.s); ctx.lineTo(w.s * .8, w.s * .2); ctx.lineTo(-w.s * .2, w.s * .7); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    ctx.globalCompositeOperation = 'lighter';
    for (const b of R.fb) {
      if (b.k === 'petal') { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a + b.t * 9); const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 10); g.addColorStop(0, 'rgba(255,230,245,.9)'); g.addColorStop(1, 'rgba(255,130,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(255,170,215,.95)'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
      else { const sz = b.k === 'star' ? 5 : 3.6; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.t * 5); const g = ctx.createRadialGradient(0, 0, 1, 0, 0, sz * 2.6); g.addColorStop(0, b.k === 'star' ? 'rgba(235,210,255,.8)' : 'rgba(255,240,170,.8)'); g.addColorStop(1, 'rgba(255,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, sz * 2.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? sz * .4 : sz; ctx.lineTo(Math.cos(k * Math.PI / 4) * r, Math.sin(k * Math.PI / 4) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    ctx.restore();
  }
  registerMap({ id: 'fairy', name: 'Reino de las Hadas', label: 'El Reino de las Hadas', ico: '🦄', boss: 'La Reina de las Hadas', region: 'Magia y secretos', level: 195, xp: 4000, wave: 117,
    grid: () => FAIRY, paint: m => drawFairyTiles(m), fights: [], citizens: 0, start: { x: 2.6, y: 5.5 }, testStart: { x: 70, y: 5.5 }, greeting: 'El Reino de las Hadas: todo es tan hermoso...',
    bg: '#1a1020', light: () => { const R = city && city.fae, ring = R && dragon.x > FAI_ARCH * TILE, c = ring ? Math.min(1.6, R.dark / .35) : faiC(dragon.x), col = faiMix([255, 200, 230], [30, 0, 14], Math.min(1, c)); return `rgba(${col[0]},${col[1]},${col[2]},${(ring ? .1 + .28 * c : .06 + .46 * c).toFixed(3)})`; }, // (inside the ring it stays soft and pink until she drinks the magic)
    close: () => city && city.fae && city.fae.ph === 1 ? 1.8 : 0, dw: () => !!(city && city.fae && city.fae.ph === 2 && dragon.x > FAI_ARCH * TILE),
    onEnter: () => { city.fae = faeNew(); faeFightInit(city.fae); }, update: dt => faeUpdate(dt),
    torches: () => [], drawGround: time => faeGround(time), drawWorld: time => faeWorld(time), drawHud: top => faeHud(top) });
