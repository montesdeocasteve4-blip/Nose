  // ===== Asteroide #48377899 (the fourth incursion): a small grey ball floats in the void. It falls with one hit... or not: it becomes the soldier, then becomes you. The fight is against yourself: your life, your damage, your attacks, all the same =====
  const AST_TMP = document.createElement('canvas'); AST_TMP.width = AST_TMP.height = 240;
  function astTint(draw, cx, cy, alpha, k) { // draws something into a small canvas, paints it greyish and puts it back in the world
    const tc = AST_TMP.getContext('2d'), real = ctx; tc.setTransform(1, 0, 0, 1, 0, 0); tc.clearRect(0, 0, 240, 240); tc.translate(120 - cx, 120 - cy); ctx = tc;
    try { draw(); } finally { ctx = real; }
    tc.setTransform(1, 0, 0, 1, 0, 0); tc.globalCompositeOperation = 'source-atop'; tc.fillStyle = `rgba(150,156,170,${k})`; tc.fillRect(0, 0, 240, 240); tc.globalCompositeOperation = 'source-over';
    real.save(); real.globalAlpha = alpha; real.drawImage(AST_TMP, cx - 120, cy - 120); real.restore();
  }
  // ---------- the asteroid (painted once): grey rock in an empty sky of stars ----------
  function incPaintAst(m) {
    const y0 = 106 * 32, W0 = INC_C * 32, H0 = (INC_R - 106) * 32;
    m.fillStyle = '#03040a'; m.fillRect(0, y0, W0, H0);
    for (let i = 0; i < 160; i++) { m.fillStyle = `rgba(255,255,255,${.25 + hash(i, 3) * .7})`; const r = hash(i, 4) > .93 ? 2.2 : 1.2; m.fillRect(hash(i, 1) * W0, y0 + hash(i, 2) * H0, r, r); }
    m.fillStyle = 'rgba(90,140,255,.18)'; m.beginPath(); m.arc(W0 * .84, y0 + 90, 70, 0, 6.3); m.fill(); m.fillStyle = 'rgba(120,180,255,.5)'; m.beginPath(); m.arc(W0 * .84 - 8, y0 + 84, 44, 0, 6.3); m.fill(); // a far planet
    const g0 = m.createRadialGradient(INC_AST.x, INC_AST.y, 40, INC_AST.x, INC_AST.y, 380); g0.addColorStop(0, 'rgba(120,120,140,0)'); g0.addColorStop(1, 'rgba(0,0,0,0)');
    for (let y = INC_ASTY0 - 1; y <= INC_ASTY1; y++) for (let x = 2; x < INC_C - 2; x++) {
      if (INC_GRID[y][x] === '#') { if (y >= INC_ASTY0 - 1 && y <= INC_ASTY1) { /* edge of the rock: a darker rim next to the floor */ let near = false; for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (INC_GRID[y + ay] && INC_GRID[y + ay][x + ax] === '.') near = true; if (near) { m.fillStyle = '#4a4c56'; m.fillRect(x * 32, y * 32, 32, 32); m.fillStyle = '#2a2c34'; m.fillRect(x * 32 + 3, y * 32 + 3, 26, 26); } } continue; }
      const r = hash(x + 91, y + 5), b = 96 + r * 30; m.fillStyle = `rgb(${b},${b + 2},${b + 10})`; m.fillRect(x * 32, y * 32, 32, 32);
      if (r > .8) { m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(x * 32 + r * 10, y * 32 + 8 + r * 8, 9, 4); } if (r < .1) { m.fillStyle = 'rgba(255,255,255,.12)'; m.fillRect(x * 32 + 6, y * 32 + 6, 12, 3); }
    }
    for (const [cx, cy, cr] of [[7, 121, 34], [17, 124, 28], [9, 133, 38], [16, 135, 26], [13, 117.6, 22]]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(cx * 32, cy * 32, cr, cr * .7, 0, 0, 6.3); m.fill(); m.strokeStyle = 'rgba(210,214,226,.45)'; m.lineWidth = 2.4; m.beginPath(); m.ellipse(cx * 32, cy * 32 - 1.5, cr, cr * .7, 0, Math.PI * 1.05, Math.PI * 1.95); m.stroke(); m.fillStyle = 'rgba(80,84,96,.5)'; m.beginPath(); m.ellipse(cx * 32 + 3, cy * 32 + 3, cr * .6, cr * .4, 0, 0, 6.3); m.fill(); }
    for (const [cx, cy] of [[5, 127], [19, 130], [11, 137], [14, 119]]) { for (let k = 0; k < 3; k++) { m.fillStyle = k % 2 ? '#7ad8ff' : '#aaf0ff'; m.beginPath(); m.moveTo(cx * 32 + k * 7 - 7, cy * 32 + 6); m.lineTo(cx * 32 + k * 7 - 3, cy * 32 - 12 - k * 3); m.lineTo(cx * 32 + k * 7 + 1, cy * 32 + 6); m.fill(); } }
  }
  // ---------- the grey ball ----------
  function astBallFig(x, y, t, o) { // o: { sc, sq (squash), alpha, flat }
    const sc = o.sq === undefined ? (o.sc || 1) : (o.sc || 1), sq = o.sq || 1;
    ctx.save(); ctx.translate(x, y); if (o.alpha !== undefined) ctx.globalAlpha = o.alpha; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 12 * sc, 10 * sc, 3.4 * sc, 0, 0, 6.3); ctx.fill();
    ctx.scale(sc * (2 - sq), sc * sq); const g = ctx.createRadialGradient(-3, -4, 1.5, 0, 0, 10); g.addColorStop(0, '#f0f2f8'); g.addColorStop(.5, '#a8acb8'); g.addColorStop(1, '#5a5e6a'); ctx.fillStyle = g; ctx.strokeStyle = '#3a3c46'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(-3.4, -4, 2.6, 1.6, -.6, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  function astSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1];
    Object.assign(h, { astx: true, mini: true, title: ' ', r: 9, speed: 0, maxHp: 1, hp: 1, dmg: 0, face: 1, form: 'ball', ft: 0, ws: 'idle', ai: astAI, drawFn: astDraw, onKill: astKill, untouchable: true, watcher: true, dyT: 0, hx: x, hy: y, bob: 0 });
    city.inc.an = h; return h;
  }
  // ---------- the mirror: everything it does uses YOUR numbers ----------
  function astMirrorInit(h) {
    const d = dragon, M = h.mir = { fuel: 1, over: 0, clawCd: .6, flyCd: flyCdMax() * .5, tailCd: 2, potCd: 0, burn: 0, fireT: 0, fl: null, landT: 0, hold: 0, sk: new Set(), ft: 0 };
    for (const k of [LO.s2, LO.s3]) if (['claw', 'fly', 'tail', 'potion'].includes(k)) M.sk.add(k); for (const k of ['claw', 'fly']) if (M.sk.size < 2) M.sk.add(k); // (the same skills you have equipped, the ones the copy knows how to use)
    h.dg = Object.assign({}, d, { foe: true, claw: 0, clawCd: 0, fly: null, flyH: 0, inv: 0, firing: false, dead: false, hidden: false, fadeIn: undefined, bite: null, potionFx: null, tailFx: null, zap: [], sky: [], t: 0, vx: 0, vy: 0, dirX: 1, dirY: 0, face: d.face || 1, hp: d.maxHp, maxHp: d.maxHp, claw2T: 0, dash: 0, lunge: 0, shieldT: 0 });
    h.maxHp = h.hp = d.maxHp; h.r = 12; h.vx = h.vy = 0;
  }
  function astHurtYou(x, y, dmg) { hurtDragon({ x, y, dmg }); }
  function astMirrorAI(h, dt) {
    const I = city.inc, d = dragon, M = h.mir, g = h.dg; g.t += dt; M.clawCd -= dt; M.flyCd -= dt; M.tailCd -= dt; M.potCd -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist;
    if (M.fl) { // the flight: it jumps on you and lands with the same area and damage as yours
      const f = M.fl; f.t += dt; f.x1 = d.x; f.y1 = d.y; const k = Math.min(1, f.t / .5); h.x = f.x0 + (f.x1 - f.x0) * k; h.y = f.y0 + (f.y1 - f.y0) * k; g.flyH = Math.sin(k * Math.PI) * 46; g.vx = (f.x1 - f.x0) * 2; g.vy = (f.y1 - f.y0) * 2; g.fly = f; h.untouchable = h.watcher = true;
      if (k >= 1) { M.fl = null; g.fly = null; g.flyH = 0; g.vx = g.vy = 0; M.landT = .5; const c = incClamp(h.x, h.y); if (solidAt(c[0], c[1])) { h.x = INC_AST.x; h.y = INC_AST.y; } const FL = flyLv(), area = 58 * (FL >= 3 ? 1.25 : 1), dmg = 40 * dmgMul() * (FL >= 3 ? 1.3 : FL >= 2 ? 1.2 : 1); if (Math.hypot(d.x - h.x, d.y - h.y) < area && !d.dead) astHurtYou(h.x, h.y, dmg); shocks.push({ x: h.x, y: h.y + 8, t: 0 }); shake = Math.max(shake, .4); burst(h.x, h.y + 6, 24, [200, 170, 120]); }
      return;
    }
    if (M.landT > 0) { M.landT -= dt; if (M.landT <= 0) h.untouchable = h.watcher = false; }
    g.face = dx < 0 ? -1 : 1; g.dirX = ux; g.dirY = uy;
    if (g.claw > 0) g.claw -= dt; if (g.tailFx) { g.tailFx.t += dt; if (g.tailFx.t > .5) g.tailFx = null; }
    // the same fuel as yours: holding the fire empties the tank, an overheat blocks it, short bursts are free
    if (M.over > 0) M.over -= dt;
    const want = !d.dead && M.over <= 0 && M.fuel > 0 && dist < 112 && !d.fly && !g.fly;
    if (want) { g.firing = true; M.fuel -= dt / fireSecs(); if (M.fuel <= 0) { M.fuel = 0; M.over = 1.3; g.firing = false; } else { for (let i = 0; i < 3; i++) { const sp = 170 + Math.random() * 80, a = Math.atan2(uy, ux) + (Math.random() - .5) * .45; fire.push({ x: h.x + ux * 14, y: h.y - 4 + uy * 10, vx: Math.cos(a) * sp + h.vx * .5, vy: Math.sin(a) * sp + h.vy * .5, life: 0, max: .4 + Math.random() * .2, size: 3 + Math.random() * 2, hot: false, own: 'mirror', lv: fireLv() }); } if (Math.random() < .2) sfx('fire'); } }
    else { g.firing = false; M.fuel = Math.min(1, M.fuel + dt * .6); }
    // your fire's damage per second, applied to you while its flames touch you
    let touching = false; if (!d.dead && !d.fly) for (const p of fire) if (p.own === 'mirror' && Math.abs(d.x - p.x) < 12 && Math.abs(d.y - 4 - p.y) < 16) { touching = true; break; }
    if (touching) { M.burn = .35; } else M.burn = Math.max(0, M.burn - dt);
    if (M.burn > 0 && !d.dead && !d.fly) { M.fireT += dt; const L = fireLv(), fm = L < 2 ? 1 : L < 3 ? 1.35 : 1.35 + Math.min(1.15, M.fireT / 3 * 1.15), dmg = 45 * dmgMul() * fm * dt; if (d.hp - dmg <= 0) astHurtYou(h.x, h.y, d.hp + 1); else { d.hp -= dmg; if (Math.random() < .4) burst(d.x, d.y - 6, 1, [255, 150, 60]); } } else if (M.burn <= 0) M.fireT = 0;
    if (M.sk.has('potion') && M.potCd <= 0 && h.hp < h.maxHp * .35) { const pct = potionLv() >= 3 ? .25 : potionLv() >= 2 ? .2 : .1, heal = Math.min(h.maxHp - h.hp, h.maxHp * pct); h.hp += heal; M.potCd = POTION_CD; floatTxt(h.x, h.y - 28, '+' + Math.round(heal)); burst(h.x, h.y - 8, 14, [120, 255, 170]); sfx('pick'); }
    if (M.sk.has('claw') && M.clawCd <= 0 && dist < clawRange() + 14 && !d.dead) { M.clawCd = clawCdMax(); g.claw = .22; sfx('claw'); const px = h.x + ux * 14, py = h.y + uy * 10; if (Math.hypot(d.x - px, d.y - py) < clawRange()) astHurtYou(h.x, h.y, CLAW_DMG * clawDmgMul() * dmgMul() * (olyPw('claw') ? 1.3 : 1)); burst(px, py - 4, 8, [255, 255, 255]); }
    if (M.sk.has('tail') && M.tailCd <= 0 && dist < TAIL_R - 14 && !d.dead) { M.tailCd = TAIL_CD; g.tailFx = { t: 0 }; sfx('claw'); shake = Math.max(shake, .2); astHurtYou(h.x, h.y, CLAW_DMG * 1.3 * dmgMul()); }
    if (M.sk.has('fly') && M.flyCd <= 0 && dist > 120 && dist < 460 && !d.dead && !g.firing) { M.flyCd = flyCdMax(); M.fl = { t: 0, x0: h.x, y0: h.y, x1: d.x, y1: d.y }; sfx('fly'); return; }
    // movement: the same speed as yours (it walks toward you and a little around you)
    const sp = 85, st = Math.sin(g.t * 1.3) * .35, tx = dist > 78 ? ux : dist < 52 ? -ux * .6 : 0, ty = dist > 78 ? uy : dist < 52 ? -uy * .6 : 0, ix = tx - uy * st, iy = ty + ux * st;
    h.vx += (ix * sp - h.vx) * Math.min(1, dt * 12); h.vy += (iy * sp - h.vy) * Math.min(1, dt * 12); g.vx = h.vx; g.vy = h.vy; moveBody(h, dt, h.r); h.face = g.face;
  }
  // ---------- the creature: ball -> soldier -> you -> ball ----------
  function astAI(h, dt) {
    const I = city && city.inc; if (!I || !I.ast) return; h.t += dt; h.ft += dt; const d = dragon;
    if (h.form === 'ball') { h.bob = Math.sin(h.t * 2.2) * 3; h.face = d.x < h.x ? -1 : 1; }
    else if (h.form === 'sol' || h.form === 'dra') h.face = d.x < h.x ? -1 : 1;
    else if (h.form === 'mirror') { if (h.dying) { h.hp = 1; return; } astMirrorAI(h, dt); }
    if (h.dying) { h.hp = 1; h.dyT += dt; }
  }
  function astKill(h) {
    const I = city.inc; if (h.dying) return true;
    if (h.form === 'ball') { h.hp = 1; if (!I.ast.fell) astFall(); return true; }
    if (h.form !== 'mirror') { h.hp = 1; return true; }
    h.dying = true; h.hp = 1; h.dyT = 0; I.fight3 = false; if (h.mir.fl) { h.mir.fl = null; h.dg.fly = null; h.dg.flyH = 0; } h.dg.firing = false; incSnd('glitch'); shake = Math.max(shake, .8); astWin(); return true;
  }
  function astDraw(h) {
    const I = city && city.inc, A = I && I.ast; if (!A) return; const t = h.t || 0, ft = h.ft || 0, x = h.x, y = h.y, cap = h.capK === undefined ? 1 : h.capK; if (cap < .03) return;
    ctx.save(); if (h.capK !== undefined) { ctx.translate(x, y); ctx.rotate(h.capA || 0); ctx.scale(cap, cap); ctx.translate(-x, -y); }
    const ball = (o) => astBallFig(x, y + (h.form === 'ball' ? h.bob - 18 : 0), t, o), esc = I.esc;
    if (h.form === 'ball') ball({ sc: 1.5 });
    else if (h.form === 'fall') { const k = Math.min(1, ft / .25), yy = y - 18 + k * 22, sq = ft < .25 ? 1 : 1 - Math.max(0, .35 - (ft - .25)) * .8 * Math.cos((ft - .25) * 22); astBallFig(x, yy, t, { sc: 1.5, sq: ft < .25 ? 1 : Math.max(.55, sq) }); }
    else if (h.form === 'rise') { const k = Math.min(1, ft / .9); astBallFig(x + Math.sin(ft * 30) * 1.4 * (1 - k), y + 4 - k * 22, t, { sc: 1.5, sq: 1 + Math.sin(ft * 14) * .12 * (1 - k) }); }
    else if (h.form === 'sol') { const k = Math.min(1, ft / .8); if (k < 1) astBallFig(x, y - 18, t, { sc: 1.5, alpha: 1 - k }); astTint(() => incFig({ x, y, f: h.face, t, mv: false, aim: false }), x, y, k, .55); }
    else if (h.form === 'dra') { const k = Math.min(1, ft / .8); if (k < 1) astTint(() => incFig({ x, y, f: h.face, t, mv: false, aim: false }), x, y, 1 - k, .55); const g = Object.assign({}, dragon, { foe: true, x, y, face: h.face, inv: 0, claw: 0, fly: null, flyH: 0, firing: false, dead: false, t, vx: 0, vy: 0 }); astTint(() => drawDragon(g), x, y, k, .3); }
    else if (h.form === 'mirror') { const g = h.dg; g.x = h.x; g.y = h.y; astTint(() => { drawDragon(g); drawClaw(g); if (g.tailFx) drawTailFx(g); }, h.x, h.y, 1, .22); if (I.fight3 && !h.dying) { const k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 22, h.y - 44, 44, 5); ctx.fillStyle = '#b8bcc8'; ctx.fillRect(h.x - 21, h.y - 43, 42 * k, 3); ctx.restore(); } }
    else if (h.form === 'revert') { const k = Math.min(1, ft / 1.1), g = h.dg; g.x = h.x; g.y = h.y; if (k < 1) astTint(() => { drawDragon(g); }, h.x, h.y, 1 - k, .35 + k * .5); astBallFig(x, y - 10 * (1 - k) + 4, t, { sc: 1.5, alpha: k }); }
    else if (h.form === 'lieb') astBallFig(x, y + 4, t, { sc: 1.5, sq: .8 });
    ctx.restore();
  }
  // ---------- scenes ----------
  function incStartAst() {
    const I = city.inc, K = INC_AST; I.ph = 'a0'; I.mode = 'ast'; I.titleTxt = 'ASTEROIDE #48377899'; I.speedK = 1; I.ast = { fell: false, near: false, nt: 0 };
    dragon.hidden = true; dragon.x = K.x; dragon.y = K.y + 150; I.fade = 1; I.fadeTo = 0; I.flash = 0; cine = { t: 0, x: K.x, y: K.y - 30, len: 99999 };
    const ball = astSpawn(K.x, K.y - 120), Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.4, () => { incPort([K.x, K.y + 170], 0); incSnd('open'); shake = Math.max(shake, .3); });
    W(.5, () => { dragon.hidden = false; dragon.fadeIn = 0; dragon.x = K.x; dragon.y = K.y + 170; incWalkDragon(K.x - 26, K.y + 60, 70); });
    W(.5, () => { const h = incSpawn(K.x, K.y + 170, false, K.x + 30, K.y + 64, 'ready', 12); h.inEm = 0; I.esc = h; });
    W(3.0, () => { const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = ball; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(3.4, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.esc.dev = false; });
    W(.3, () => { cine = null; I.ph = 'ainspect'; say('Acércate a inspeccionarla', '#cfe9ff', true); });
    incQueue(Q);
  }
  function astNear() { // you come to inspect it: the "fight" begins, with a ball that has one point of life
    const I = city.inc, h = I.an; I.ast.near = true; I.ph = 'afight0'; h.untouchable = h.watcher = false; h.maxHp = h.hp = 1; I.fight3 = false; say('¡Ataca!', '#ffcf6b', true); incSnd('warn');
  }
  function astFall() { // it falls from a single hit...
    const I = city.inc, h = I.an, d = dragon; I.ast.fell = true; I.ph = 'afall'; cine = { t: 0, x: h.x, y: h.y - 20, len: 99999 }; h.untouchable = h.watcher = true; h.form = 'fall'; h.ft = 0; incSnd('stop'); shake = Math.max(shake, .25); burst(h.x, h.y, 10, [200, 204, 216]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(1.7, () => {}); // (it lies there... as if it were over)
    W(.1, () => { h.form = 'rise'; h.ft = 0; incSnd('glitch'); }); // ...or not
    W(1.1, () => {});
    W(.1, () => { h.form = 'sol'; h.ft = 0; incSnd('glitch'); I.esc.face = h.x < I.esc.x ? -1 : 1; }); // it takes the form of the soldier
    W(2.6, () => {});
    W(.1, () => { h.form = 'dra'; h.ft = 0; incSnd('glitch'); shake = Math.max(shake, .3); }); // ...it looks at you and takes your form
    W(1.9, () => {});
    W(.2, () => { astMirrorInit(h); h.form = 'mirror'; h.x = Math.max(h.x, 80); h.untouchable = h.watcher = false; cine = null; I.fight3 = true; I.ph = 'afightM'; incGo(h); say('¡Eres tú mismo!', '#ffcf6b', true); });
    incQueue(Q); void d;
  }
  function astWin() { // when the copy falls it goes back to its grey form and a soldier captures it
    const I = city.inc, h = I.an, d = dragon; cine = { t: 0, x: d.x, y: d.y - 30, len: 99999 }; I.ph = 'awin'; I.bul.length = 0; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.2, () => { h.form = 'revert'; h.ft = 0; incSnd('glitch'); });
    W(2.0, () => { h.form = 'lieb'; });
    W(.5, () => { incCapStart(h, I.esc, 'ast', incResume); });
    W(1e9, () => {});
    W(.3, () => { incLine(I.esc, 'Capturado. Buen trabajo, dragón. Volvamos a la base.', false); });
    W(3.4, () => { I.bub = null; const q = incClamp(d.x, d.y + 110); INC_AGENT[0] = q[0]; INC_AGENT[1] = q[1]; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { I.esc.pi = 12; I.esc.ws = 'leave'; I.leaving = true; I.dgo = true; });
    incQueue(Q);
  }
  function astUpdate(dt) {
    const I = city.inc, A = I.ast, h = I.an, d = dragon;
    if (I.ph === 'ainspect' && h && Math.hypot(d.x - h.x, d.y - h.y) < 100) astNear();
    if (I.ph === 'afight0') { A.nt += dt; if (A.nt > 5.5 && !A.fell && !h.dying) { d.claw = .22; sfx('claw'); burst(h.x, h.y - 6, 8, [255, 255, 255]); h.hp = 0; astKill(h); } } // (if you do not hit it, your claw does it by itself)
    for (let i = fire.length - 1; i >= 0; i--) if (fire[i].own === 'mirror' && fire[i].life > fire[i].max) fire.splice(i, 1);
  }
  function astWorld(time) {
    const I = city.inc, h = I.an; if (I.ph === 'ainspect' && h && h.form === 'ball') { ctx.save(); ctx.strokeStyle = `rgba(150,240,255,${.35 + Math.sin(time * 4) * .2})`; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(h.x, h.y + 6, 100, 56, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
  }
