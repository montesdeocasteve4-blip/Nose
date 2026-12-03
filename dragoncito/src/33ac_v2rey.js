  // ===== El Rey Valdo: la escena del trono (6 soldados, un gesto, el aura de su capa) y el duelo a espada. Todo dibujado a mano: la espada tiene peso, ventana de aviso y estela; el rey esquiva, para y contraataca =====
  const KG_L = () => BOSS_LV.v2torreon || 12;
  const kgDmg = (h, k) => Math.max(1, bossDmgAt(KG_L()) * k * (h.enr ? 1.15 : 1));
  const kgEz = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x), kgSeg = (t, a, b) => kgEz((t - a) / (b - a)), kgLerp = (a, b, k) => a + (b - a) * k;
  const kgRgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, a).toFixed(3)})`;
  const KG_BOX = () => [1.8 * TILE, 6.4 * TILE, 11.2 * TILE, 14.2 * TILE]; // where the king may fight: x0, y0, x1, y1
  const KG_FLANK = [[1.7, 6.6], [1.7, 8], [1.7, 9.4], [11.3, 6.6], [11.3, 8], [11.3, 9.4]]; // where the six stand once the king has stopped them
  const d0 = () => ({ x: dragon.x, y: dragon.y });
  function kgGo(h, s) { h.ws = s; h.wt = 0; h.hitD = 0; h.hitN = 0; h.hs0 = h.hs1 = h.hs2 = 0; h.swId = (h.swId || 0) + 1; }
  function kgSpawn(V) {
    const T = TILE; spawnHero('knight', VT_KX * T, VT_KY * T); const k = heroes[heroes.length - 1], HP = bossPool(KG_L(), 85);
    Object.assign(k, { vk: true, watcher: true, r: 14, speed: 0, dmg: 0, maxHp: HP, hp: HP, face: -1, front: true, ws: 'scene', wt: 0, cd: 1, dgCd: 0, pyCd: 0, sp: 1, sit: 1, au: 0, cape: 0, hand: 0, drawn: false, enr: false, z: 0, str: 1, strT: 1, walk: 0, gh: [], tr: [], ghT: 0, noLoot: true, bossName: 'El Rey Valdo', barCol: '#e0b040', barColE: '#ff5a2a', ai: kgAI, drawFn: kgDraw, takenFn: kgTaken, onKill: kgKill });
    V.king = k;
    V.sol = [[4.6, 6.7], [4.6, 7.9], [4.6, 9.1], [8.4, 6.7], [8.4, 7.9], [8.4, 9.1]].map(([x, y], i) => { spawnHero('knight', x * T, y * T); const s = heroes[heroes.length - 1]; Object.assign(s, { drawFn: o => { ctx.save(); ctx.beginPath(); ctx.rect(o.x - 60, o.y - 25.5, 120, 90); ctx.clip(); drawHero(o); ctx.restore(); }, watcher: true, vs: true, face: -1, speed: 0, dmg: 0, ws: 'wait', wt: 0, fl: KG_FLANK[i], ai: kgSoldierAI }); return s; });
  }
  function kgSoldierAI(h, dt) { // the six: they lift their swords at you, freeze when the king raises his hand (a small "!" over their heads), lower them and fall back to the walls
    const V = city.vt, d = dragon, K = V.king; h.t += dt; h.wt += dt; h.vx = h.vy = 0;
    const go = (tx, ty, sp) => { const l = Math.hypot(tx - h.x, ty - h.y); if (l < 3) return true; h.vx = (tx - h.x) / l * sp; h.vy = (ty - h.y) / l * sp; h.x += h.vx * dt; h.y += h.vy * dt; return false; };
    const sword = k => { if (k > .01) { h.state = 'windup'; h.st = .13 * k; } else if (h.state === 'windup') h.state = 'walk'; }; // (the knight's own drawing raises its sword with 'windup')
    if (h.ws === 'wait') h.face = d.x < h.x ? -1 : 1;
    else if (h.ws === 'raise') { h.face = d.x < h.x ? -1 : 1; sword(kgEz(h.wt / .35)); }
    else if (h.ws === 'halt') sword(1);
    else if (h.ws === 'lower') { sword(1 - kgEz(h.wt / .5)); if (h.wt > .5) { h.ws = 'still'; h.wt = 0; } }
    else if (h.ws === 'back') { sword(0); if (go(h.fl[0] * TILE, h.fl[1] * TILE, 58)) { h.ws = 'guard'; } h.face = K.x < h.x ? -1 : 1; }
    else if (h.ws === 'guard') h.face = K.x < h.x ? -1 : 1;
  }
  function kgCorner(h, dt) { // the cape's free corner: the arm's sweep carries it up, then lets it go; it flies a little higher and falls back with its own weight, swinging until it rests
    const sy = -44 + (h.sit || 0) * 13, rx = 16 - (h.cvx || 0) * .05, ry = sy + 24, c = h.cc || (h.cc = { x: rx, y: ry, vx: 0, vy: 0 }), s = Math.min(dt, 1 / 30), p = h.push || 0;
    if (p > 0 && p < 1) { const e = kgEz(p), tx = kgLerp(16, 32, e) + 7, ty = kgLerp(sy + 22, sy - 24, e) - 6; c.vx += ((tx - c.x) * 90 - c.vx * 9) * s; c.vy += ((ty - c.y) * 90 - c.vy * 9) * s; }
    else { c.vx += ((rx - c.x) * 6 - c.vx * 1.2) * s; c.vy += (c.y < ry ? 560 : (ry - c.y) * 45 - c.vy * 7) * s; c.vx *= Math.exp(-1.4 * s); c.vy *= Math.exp(-.8 * s); }
    c.x += c.vx * s; c.y += c.vy * s; if (c.y > 0) { c.y = 0; c.vy = 0; }
    const dd = Math.hypot(c.x - 12, c.y - sy + 3); if (dd > 64) { c.x = 12 + (c.x - 12) / dd * 64; c.y = sy - 3 + (c.y - sy + 3) / dd * 64; const vn = (c.vx * (c.x - 12) + c.vy * (c.y - sy + 3)) / 64; if (vn > 0) { c.vx -= vn * (c.x - 12) / 64; c.vy -= vn * (c.y - sy + 3) / 64; } }
  }
  function kgIntroStart(V) {
    V.ph = 'intro'; V.t = 0; V.once = {}; const d = dragon; d.vx = d.vy = 0; d.firing = false;
    cine = { t: 0, x: 6.5 * TILE, y: 9 * TILE, len: 9999 }; for (let y = 15; y <= 17; y++) for (let x = 5; x <= 7; x++) grid[y][x] = 1; sfx('brazier'); shake = Math.max(shake, .5);
  }
  function kgUpdate(dt, V) {
    const K = V.king, T = TILE, d = dragon; if (!K) return;
    if (V.ph !== 'walk') V.door = Math.min(1, V.door + dt * 1.7);
    if (cine && (V.ph === 'intro' || V.ph === 'end')) { for (const o of V.sol) kgSoldierAI(o, dt); kgAI(K, dt); } // (while a scene plays the game stops its heroes: the scene moves them)
    { const k = Math.max(0, K.hp / K.maxHp); K.hpLag = K.hpLag === undefined ? k : K.hpLag > k ? Math.max(k, K.hpLag - dt * .35) : k; }
    for (const o of V.sol || []) if (o.ex !== undefined) o.ex += dt;
    if (V.bub) for (let i = V.bub.length - 1; i >= 0; i--) { V.bub[i].t += dt; if (V.bub[i].t > V.bub[i].life) V.bub.splice(i, 1); } if (V.card) { V.card.t += dt; if (V.card.t > V.card.life) V.card = null; }
    for (let i = V.cr.length - 1; i >= 0; i--) { V.cr[i].t += dt; if (V.cr[i].t > 6) V.cr.splice(i, 1); }
    if (V.ph === 'intro') {
      V.t += dt; const t = V.t, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
      d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3);
      const fy = t < 3.4 ? 9.2 * T : t < 12.5 ? 7.6 * T : (K.y + d.y) / 2; cine.x += (6.5 * T - cine.x) * Math.min(1, dt * 2); cine.y += (fy - cine.y) * Math.min(1, dt * 2);
      at('l1', .9, () => kgSay(V, K, 'REY VALDO', 'Te esperaba, dragón.', 2.4));
      at('chg', 2.2, () => { for (const s of V.sol) { s.ws = 'raise'; s.wt = 0; } sfx('claw'); }); // swords up, at you
      K.hand = kgSeg(t, 2.95, 3.25) * (1 - kgSeg(t, 10.3, 10.9)); K.push = t < 3.25 ? kgSeg(t, 2.95, 3.25) : 1; // he stands and his arm sweeps up and out: it throws the cape, then stays raised while the cape falls on its own
      at('halt', 3.3, () => { V.sol.forEach((s, i) => { s.ws = 'halt'; s.ex = -i * .05; }); });
      at('lower', 4.3, () => { for (const s of V.sol) { s.ws = 'lower'; s.wt = 0; } });
      at('back', 5, () => { for (const s of V.sol) { s.ws = 'back'; s.wt = 0; } });
      K.sit = 1 - kgSeg(t, 2.6, 2.95); at('stand', 2.95, () => sfx('fly'));
      K.au = t < 11.2 ? .15 + .85 * kgSeg(t, 6.2, 8) : kgLerp(1, .15, kgSeg(t, 11.2, 12.6)); // the air in the hall rises and lifts his cape
      at('aura', 6.2, () => sfx('fly'));
      at('l2', 8.4, () => kgSay(V, K, 'REY VALDO', 'Un rey que no defiende su trono no merece ser rey.', 3.4));
      at('draw', 11.2, () => { kgGo(K, 'draw'); sfx('hit'); sfx('claw'); });
      if (t > 12.6) { // he comes down from the dais to meet you
        const tx = 6.5 * T, ty = 8.6 * T, l = Math.hypot(tx - K.x, ty - K.y); K.sit = 0;
        if (l > 5) { K.x += (tx - K.x) / l * 78 * dt; K.y += (ty - K.y) / l * 78 * dt; K.walk += dt * 2.4; } else { kgFightStart(V); }
      }
    } else if (V.ph === 'end') {
      V.et += dt; const t = V.et, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
      K.au = Math.max(0, K.au - dt * .7); d.inv = Math.max(d.inv || 0, .3);
      cine.x += (K.x - cine.x) * Math.min(1, dt * 2); cine.y += (K.y - 10 - cine.y) * Math.min(1, dt * 2);
      at('win', 4.2, () => { cine = null; giveXp(K); kills++; gold += 300; city.won = true; V.ph = 'won'; V.et = 0; kgCard(V, 'VICTORIA', '+300 oro · El Rey Valdo ha caído', 4); });
    }
  }
  function kgFightStart(V) {
    const K = V.king; V.ph = 'fight'; cine = null; K.watcher = false; K.boss = true; K.front = true; K.ownBar = true; K.ws = 'idle'; K.wt = 0; K.cd = .9; K.au = .15; K.hand = 0; K.sit = 0; K.drawn = true;
    kgCard(V, 'EL REY VALDO', 'Señor de Valdoria', 3);
  }
  // ---------- the fight ----------
  function kgAI(h, dt) {
    const V = city.vt, d = dragon, T = TILE; h.t += dt;
    for (let i = h.gh.length - 1; i >= 0; i--) { h.gh[i].t += dt; if (h.gh[i].t > .35) h.gh.splice(i, 1); }
    for (let i = h.tr.length - 1; i >= 0; i--) { h.tr[i].t += dt; if (h.tr[i].t > .26) h.tr.splice(i, 1); }
    h.cvx = (h.cvx || 0) + ((h.vx || 0) - (h.cvx || 0)) * Math.min(1, dt * 2.5); kgCorner(h, dt); h.vx = h.vy = 0; h.dgCd -= dt; h.pyCd -= dt; h.cd -= dt; const sp = h.sp = h.enr ? 1.25 : 1; h.wt += dt * sp;
    if (h.ws === 'scene') return;
    if (h.ws === 'draw') { if (h.wt > .85) { h.drawn = true; h.ws = 'scene'; h.wt = 0; } return; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, e = h.enr, t = h.wt, safe = d.dead || d.fly || d.inv > 0;
    const track = () => { h.aim = Math.atan2(dy, dx); h.face = dx < 0 ? -1 : 1; };
    const cone = (range, half) => { const ax = d.x - h.x, ay = d.y - 4 - (h.y - 8), l = Math.hypot(ax, ay), da = Math.abs(Math.atan2(Math.sin(Math.atan2(ay, ax) - h.aim), Math.cos(Math.atan2(ay, ax) - h.aim))); return l < range + 10 && (da < half || l < 22); };
    const blow = (k, push) => { if (safe) return; hurtDragon({ x: h.x, y: h.y, dmg: kgDmg(h, k) }); nudge(d, Math.cos(h.aim), Math.sin(h.aim), push, .14); };
    const fwd = v => { h.vx = Math.cos(h.aim) * v; h.vy = Math.sin(h.aim) * v * .75; };
    const crack = (x, y) => { V.cr.push({ x, y, t: 0, s: Math.random() * 99 }); shake = Math.max(shake, .3); sfx('hit'); for (let q = 0; q < 8; q++) smoke.push({ x: x + (Math.random() - .5) * 26, y: y + 2, vx: (Math.random() - .5) * 60, vy: -10 - Math.random() * 20, life: 0, max: .6, size: 3 + Math.random() * 3 }); };
    if (h.ws === 'idle') {
      track(); h.strT -= dt; if (h.strT <= 0) { h.str = -h.str; h.strT = 1.4 + Math.random() * 1.6; }
      const want = dist > 100 ? 1 : dist < 56 ? -1 : 0, spd = 62 * sp; h.vx = ux * want * spd - uy * h.str * 40 * sp; h.vy = uy * want * spd + ux * h.str * 40 * sp; h.walk += dt * (Math.abs(h.vx) + Math.abs(h.vy)) * .05;
      { const sw = d.claw > 0 || d.bite > 0 || d.tailFx > 0; if (sw && !h.pSw && dist < 80 && h.dgCd <= 0 && Math.random() < .4) { h.dgCd = e ? 1.1 : 1.6; kgGo(h, 'dodge'); h.side = Math.random() < .5 ? 1 : -1; h.ghT = 0; } h.pSw = sw; } // he reads your swing and slips aside before it lands
      if (h.ws !== 'idle') {} else if (!e && h.hp < h.maxHp * .5) { kgGo(h, 'enrage'); kgSay(V, h, 'REY VALDO', '¡Valdoria no cae!', 2); }
      else if (h.cd <= 0 && !d.dead) {
        const opt = (dist > 160 ? (e ? ['leap', 'leap', 'thrust'] : ['leap', 'thrust']) : dist > 80 ? (e ? ['thrust', 'combo', 'cleave', 'leap', 'spin'] : ['thrust', 'combo', 'cleave']) : (e ? ['sweep', 'spin', 'cleave', 'pommel', 'combo'] : ['sweep', 'cleave', 'pommel', 'combo'])).filter(k => k !== h.last);
        const k = opt[Math.floor(Math.random() * opt.length)]; h.last = k; kgGo(h, k); track();
      }
    } else if (h.ws === 'thrust') {
      if (t < .5) track(); if (t >= .55 && t < .72) { fwd(560); if (!h.hitD && t > .6 && cone(60, .34)) { h.hitD = 1; blow(.36, 260); sfx('claw'); } }
      if (t > 1.15) { kgGo(h, 'idle'); h.cd = e ? .5 : .9; }
    } else if (h.ws === 'cleave') {
      if (t < .7) track(); if (t >= .85 && t < .98) fwd(210);
      if (t >= .97 && !h.hitD) { h.hitD = 1; const ix = h.x + Math.cos(h.aim) * 50, iy = h.y + Math.sin(h.aim) * 38; crack(ix, iy); if (!safe && Math.hypot(d.x - ix, (d.y - iy) / .8) < 52) blow(.5, 300); }
      if (t > 1.85) { kgGo(h, 'idle'); h.cd = e ? .6 : 1; }
    } else if (h.ws === 'sweep') {
      if (t < .6) track(); if (t >= .62 && t < .8) fwd(90); if (t >= .7 && !h.hitD && cone(78, 1.5)) { h.hitD = 1; blow(.36, 280); sfx('claw'); }
      if (t > 1.3) { kgGo(h, 'idle'); h.cd = e ? .5 : .85; }
    } else if (h.ws === 'combo') {
      const i = Math.min(2, Math.floor(t / .55)), lt = t - i * .55; if (lt < .25) track();
      if (lt >= .3 && lt < .42) fwd(i === 2 ? 380 : 170);
      if (lt >= .35 && !h['hs' + i] && cone(i === 2 ? 66 : 58, .6)) { h['hs' + i] = 1; blow(i === 2 ? .34 : .24, i === 2 ? 280 : 180); sfx('claw'); }
      if (t > 1.8) { kgGo(h, 'idle'); h.cd = e ? .55 : 1; }
    } else if (h.ws === 'spin') {
      const revs = e ? 2 : 1, end = .5 + .55 * revs; if (t < .5) track();
      if (t >= .5 && t < end) { h.vx = ux * 75; h.vy = uy * 75; const n = Math.floor((t - .5) / .275); if (n >= h.hitN) { h.hitN = n + 1; sfx('claw'); if (dist < 66) { h.aim = Math.atan2(dy, dx); blow(.26, 260); } } }
      if (t > end + .5) { kgGo(h, 'idle'); h.cd = e ? .6 : 1; }
    } else if (h.ws === 'leap') {
      if (t < .55) { track(); h.lx = d.x; h.ly = d.y; }
      else if (t < 1.1) { if (!h.sx) { h.sx = h.x; h.sy = h.y; const B = KG_BOX(); h.lx = Math.max(B[0], Math.min(B[2], h.lx)); h.ly = Math.max(B[1], Math.min(B[3], h.ly)); if (solidAt(h.lx, h.ly)) { h.lx = h.x; h.ly = h.y; } sfx('fly'); }
        const k = (t - .55) / .55, ek = kgEz(k); h.x = kgLerp(h.sx, h.lx, ek); h.y = kgLerp(h.sy, h.ly, ek); h.z = 78 * Math.sin(Math.PI * k); h.face = h.lx < h.sx ? -1 : 1; }
      else if (!h.hitD) { h.hitD = 1; h.z = 0; h.sx = 0; h.aim = Math.atan2(dy, dx); crack(h.x, h.y + 8); if (!safe && dist < 58) blow(.5, 320); }
      if (t > 1.75) { kgGo(h, 'idle'); h.cd = e ? .6 : 1.1; }
    } else if (h.ws === 'pommel') {
      if (t < .3) track(); if (t >= .3 && t < .42) fwd(150); if (t >= .34 && !h.hitD && cone(46, .8)) { h.hitD = 1; blow(.22, 380); sfx('hit'); }
      if (t > .85) { kgGo(h, 'idle'); h.cd = e ? .4 : .7; }
    } else if (h.ws === 'guard') {
      track(); if (t > .5) { kgGo(h, 'thrust'); track(); h.cd = 0; } // the riposte
    } else if (h.ws === 'dodge') {
      if (t < .3) { const s = h.side || 1, k = 1 - t / .3; h.vx = -uy * s * 340 * k - ux * 60 * k; h.vy = ux * s * 340 * k - uy * 60 * k; h.ghT -= dt; if (h.ghT <= 0) { h.ghT = .045; h.gh.push({ x: h.x, y: h.y, f: h.face || 1, t: 0 }); } }
      if (t > .34) { kgGo(h, 'idle'); h.cd = .15; }
    } else if (h.ws === 'enrage') {
      h.au = kgLerp(.15, 1, kgSeg(t, .4, 1.4));
      if (t > 1.7) { h.enr = true; h.au = .4; kgGo(h, 'idle'); h.cd = .4; }
    }
    if (h.ws === 'idle' && h.enr) { h.au += (.4 + Math.sin(h.t * .9) * .12 - h.au) * Math.min(1, dt * 2); }
    if (h.vx || h.vy) moveBody(h, dt, h.r);
    const B = KG_BOX(); h.x = Math.max(B[0], Math.min(B[2], h.x)); h.y = Math.max(B[1], Math.min(B[3], h.y));
    const P = kgPose(h); if (P.swing) { const [hx, hy, tx, ty] = kgHandF(P, P.crouch * 9), w = (lx, ly) => [h.x + lx, h.y - (h.z || 0) + ly]; const a = w(hx, hy), b = w(tx, ty); h.tr.push({ hx: a[0], hy: a[1], tx: b[0], ty: b[1], t: 0, id: h.swId * 4 + (h.ws === 'combo' ? Math.min(2, Math.floor(t / .55)) : 0) }); }
  }
  function kgTaken(h, a, ranged) { // he slips away from some blows, parries others, and takes the rest
    if (h.dying || h.ws === 'scene' || h.ws === 'draw' || h.ws === 'enrage' || h.ws === 'dodge') return 0;
    if (h.ws === 'guard') return a * .06;
    if ((h.ws === 'idle' || (h.ws !== 'leap' && h.wt > 1.2)) && h.dgCd <= 0 && Math.random() < (ranged ? .45 : .65)) { // (also while he recovers from a blow)
      h.dgCd = h.enr ? 1.1 : 1.6;
      if (!ranged && h.pyCd <= 0 && Math.random() < .4) { h.pyCd = 3.2; kgGo(h, 'guard'); sfx('hit'); sfx('claw'); const f = h.face || 1; for (let q = 0; q < 9; q++) sparks.push({ x: h.x + f * 22, y: h.y - 30, vx: f * (30 + Math.random() * 90), vy: -40 + Math.random() * 80, life: 0, max: .35, col: [255, 230, 150] }); return a * .06; }
      kgGo(h, 'dodge'); h.side = Math.random() < .5 ? 1 : -1; h.ghT = 0; return 0;
    }
    return a * (h.ws === 'idle' ? 1 : .92);
  }
  function kgKill(h) {
    if (!h.dying) { const V = city.vt; h.dying = true; h.hp = 1; h.ws = 'dying'; h.wt = 0; h.watcher = true; h.boss = false; V.ph = 'end'; V.et = 0; V.once = {}; for (const o of heroes) if (o !== h && o.state !== 'dead' && !o.vs) { o.state = 'dead'; o.deadT = 0; } cine = { t: 0, x: h.x, y: h.y, len: 9999 }; shake = 1; sfx('kill'); sfx('hit'); }
    return true;
  }
  // ---------- how he looks: a pose from his state, then the body ----------
  function kgPose(h) { // sword angle a (0 = forward, -π/2 = up, +π/2 = down), plane g = swung over the floor (seen foreshortened), reach, crouch, lean
    const t = h.wt, S = kgSeg, L = kgLerp, P = { a: -.42 + Math.sin((h.t || 0) * 2.1) * .05, g: false, reach: 4, crouch: 0, lean: 0, two: false, swing: false, sheathed: !h.drawn && h.ws !== 'draw' };
    switch (h.ws) {
      case 'scene': if (h.drawn) { P.a = .6; P.reach = 0; } break;
      case 'draw': { const k = S(t, 0, .75); P.a = L(2.2, -1.3, k); P.reach = L(-4, 2, k); P.crouch = .2 * Math.sin(k * Math.PI); break; }
      case 'thrust': P.crouch = .5 * S(t, 0, .5) * (1 - S(t, .7, 1)); P.reach = (t < .55 ? L(4, -12, S(t, 0, .5)) : L(-12, 22, S(t, .55, .64))) * (t > .9 ? 1 - S(t, .9, 1.15) : 1) + 4 * (t > .9 ? S(t, .9, 1.15) : 0); P.a = t < .55 ? L(-.42, -.1, S(t, 0, .5)) : t < .9 ? L(-.1, 0, S(t, .55, .64)) : L(0, -.42, S(t, .9, 1.15)); P.lean = t < .55 ? -.12 * S(t, 0, .5) : .2 * (1 - S(t, .9, 1.15)); P.swing = t > .56 && t < .74; break;
      case 'cleave': P.two = true; P.a = t < .7 ? L(-.42, -2.45, S(t, 0, .7)) : t < .85 ? -2.45 - .03 * Math.sin(t * 70) : t < .98 ? L(-2.45, 1.25, S(t, .85, .97)) : L(1.25, -.42, S(t, 1.5, 1.85)); P.lean = t < .85 ? -.2 * S(t, 0, .7) : t < 1.5 ? L(-.2, .32, S(t, .85, .97)) : .32 * (1 - S(t, 1.5, 1.85)); P.crouch = .15 + .35 * S(t, .85, .97) * (1 - S(t, 1.4, 1.75)); P.swing = t > .86 && t < 1; break;
      case 'sweep': P.g = true; P.a = t < .62 ? L(.1, -2.3, S(t, 0, .6)) : t < .82 ? L(-2.3, 2.4, S(t, .62, .8)) : L(2.4, 0, S(t, .85, 1.3)); P.crouch = .3 * S(t, 0, .5) * (1 - S(t, .85, 1.3)); P.lean = t < .62 ? -.1 * S(t, 0, .6) : .15 * (1 - S(t, .85, 1.3)); P.swing = t > .62 && t < .84; P.reach = 6; break;
      case 'combo': { const i = Math.min(2, Math.floor(t / .55)), lt = t - i * .55; P.crouch = .25; P.lean = lt > .3 && lt < .5 ? .18 : -.05;
        if (i === 0) P.a = lt < .3 ? L(-.42, -2.2, S(lt, 0, .3)) : L(-2.2, 1.0, S(lt, .3, .42));
        else if (i === 1) P.a = lt < .3 ? L(1.0, 1.3, S(lt, 0, .3)) : L(1.3, -2.0, S(lt, .3, .42));
        else { P.a = lt < .3 ? L(-2.0, -.2, S(lt, 0, .3)) : L(-.2, 0, S(lt, .3, .4)); P.reach = lt < .3 ? L(4, -10, S(lt, 0, .3)) : L(-10, 24, S(lt, .3, .4)); P.two = false; }
        if (i < 2) P.two = true; P.swing = lt > .3 && lt < .45; if (t > 1.7) { P.a = L(P.a, -.42, S(t, 1.7, 1.95)); P.crouch *= 1 - S(t, 1.7, 1.95); } break; }
      case 'spin': { const revs = h.enr ? 2 : 1, end = .5 + .55 * revs; P.g = true; P.crouch = .35 * S(t, 0, .45) * (1 - S(t, end, end + .45)); P.lean = .15; P.reach = 4;
        P.a = t < .5 ? L(0, -1, S(t, 0, .48)) : t < end ? L(-1, -1 + 6.283 * revs, S(t, .5, end)) : -1 + 6.283 * revs + L(0, 1, S(t, end, end + .4)); P.swing = t > .5 && t < end; break; }
      case 'leap': P.two = true; P.a = t < .55 ? L(-.42, -2.4, S(t, 0, .5)) : t < .85 ? -2.4 : t < 1.1 ? L(-2.4, 1.3, S(t, .85, 1.05)) : L(1.3, -.42, S(t, 1.4, 1.75)); P.crouch = t < .55 ? .8 * S(t, 0, .5) : t < 1.1 ? .8 * (1 - S(t, .55, .65)) : .6 * (1 - S(t, 1.1, 1.7)); P.lean = t > .85 && t < 1.4 ? .25 : 0; P.swing = t > .9 && t < 1.12; break;
      case 'pommel': P.a = -1.5; P.reach = t < .3 ? L(4, -14, S(t, 0, .3)) : L(-14, 16, S(t, .3, .38)) * (1 - S(t, .5, .75)) + 4 * S(t, .5, .75); P.crouch = .2; P.lean = t > .3 && t < .6 ? .2 : 0; break;
      case 'guard': P.two = true; P.a = L(-.42, -1.3, S(t, 0, .1)); P.reach = 12; P.crouch = .18; break;
      case 'dodge': P.a = -.2; P.crouch = .55 * Math.sin(S(t, 0, .34) * Math.PI); P.lean = -.28; break;
      case 'enrage': P.two = true; P.a = t < .55 ? L(-.42, 1.45, S(t, .1, .55)) : 1.45; P.crouch = .25 * S(t, .1, .55); P.reach = 6; break;
      case 'dying': P.two = true; P.a = 1.5; P.reach = 4; P.crouch = 1.75 * S(t, 0, 1); P.lean = .28 * S(t, 0, 1); P.drop = t > 1; break;
    }
    return P;
  }
  function kgHand(P, sh) { const a = P.a, hx = 13 + P.reach + 9 * Math.cos(a), hy = -44 + sh + 13 + 12 * Math.sin(a); return [hx, hy, hx + 40 * Math.cos(a), hy + 40 * (P.g ? .42 : 1) * Math.sin(a)]; } // hand and sword tip, in the king's own frame
  function kgSA(P) { const a = P.a; return P.g ? a + Math.PI / 2 : a <= -Math.PI / 2 ? -Math.PI / 2 - (-Math.PI / 2 - a) * .6 : a <= 0 ? Math.PI / 2 + 2 * a : Math.PI / 2 + a * .35; } // the pose's angle as seen from the front
  function kgHandF(P, sh) { const s = kgSA(P), x0 = 11, y0 = -41 + sh, r = P.reach; let hx, hy, L = 40; if (P.g) { hx = x0 + 3 + 7 * Math.cos(s); hy = y0 + 12 + 3 * Math.sin(s); return [hx, hy, hx + L * Math.cos(s), hy + L * .42 * Math.sin(s)]; } hx = x0 + 4 + 8 * Math.cos(s) + r * .15; hy = y0 + 9 + 9 * Math.sin(s) + r * .55; L *= 1 - .25 * Math.max(0, Math.sin(s)); return [hx, hy, hx + L * Math.cos(s), hy + L * Math.sin(s)]; } // hand and tip seen from the front; a blade pointing at you looks shorter
  function kgSword(hx, hy, P) {
    ctx.save(); ctx.translate(hx, hy); if (P.g) ctx.scale(1, .42); ctx.rotate(P.a);
    ctx.fillStyle = '#3a2418'; ctx.fillRect(-9, -1.6, 9, 3.2); ctx.fillStyle = '#d4a020'; ctx.beginPath(); ctx.arc(-10, 0, 2.6, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.35)'; for (let k = -7; k < 0; k += 2.5) ctx.fillRect(k, -1.6, .8, 3.2);
    ctx.fillStyle = '#d4a020'; ctx.fillRect(-.5, -6.5, 3.4, 13); ctx.beginPath(); ctx.arc(1.2, -6.5, 1.8, 0, 6.3); ctx.arc(1.2, 6.5, 1.8, 0, 6.3); ctx.fill();
    const g = ctx.createLinearGradient(0, -2.5, 0, 2.5); g.addColorStop(0, '#f4f6fa'); g.addColorStop(.5, '#b8bec8'); g.addColorStop(1, '#7c8290'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(2.9, -2.6); ctx.lineTo(36, -1.6); ctx.lineTo(42, 0); ctx.lineTo(36, 1.6); ctx.lineTo(2.9, 2.6); ctx.fill();
    ctx.strokeStyle = 'rgba(60,70,90,.55)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(34, 0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(4, -2.2); ctx.lineTo(38, -.7); ctx.stroke();
    ctx.restore();
  }
  function kgHead(h, hdY, w, front, t) { // a young king: dark hair swept back in long locks, sharp brows, a strong jaw, a slim gold circlet with a ruby
    const sway = Math.sin(t * 2.3) * (.6 + w * 2.4), blow = w * 6, HAIR = '#1e1418', HL = '#4a3436', SKIN = '#f0c8a4', SKD = '#c8987a';
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1.1;
    if (front) {
      ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(-7.4, hdY - 2); ctx.quadraticCurveTo(-9.6, hdY - 9, -6, hdY - 13); ctx.lineTo(-7.6 - blow * .3, hdY - 17 - blow * .4); ctx.lineTo(-2.4, hdY - 14.6); ctx.lineTo(0, hdY - 19 - blow * .5); ctx.lineTo(2.6, hdY - 14.6); ctx.lineTo(7.8 + blow * .3, hdY - 17 - blow * .4); ctx.lineTo(6, hdY - 13); ctx.quadraticCurveTo(9.6, hdY - 9, 7.4, hdY - 2); ctx.lineTo(6.4, hdY - 5); ctx.lineTo(-6.4, hdY - 5); ctx.closePath(); ctx.fill(); ctx.stroke(); // hair swept up and back from the brow, short at the temples
      const sk = ctx.createLinearGradient(-7, 0, 7, 0); sk.addColorStop(0, SKD); sk.addColorStop(.35, SKIN); sk.addColorStop(1, '#e2b48e'); ctx.fillStyle = sk; ctx.beginPath(); ctx.moveTo(-6.4, hdY - 5); ctx.quadraticCurveTo(-7, hdY + 3, -4.6, hdY + 6.4); ctx.lineTo(0, hdY + 9); ctx.lineTo(4.6, hdY + 6.4); ctx.quadraticCurveTo(7, hdY + 3, 6.4, hdY - 5); ctx.quadraticCurveTo(0, hdY - 8, -6.4, hdY - 5); ctx.fill(); ctx.stroke(); // a face with a pointed, strong jaw
      ctx.fillStyle = 'rgba(160,100,80,.35)'; ctx.beginPath(); ctx.moveTo(-.6, hdY - 1); ctx.lineTo(1.2, hdY + 2.6); ctx.lineTo(-.4, hdY + 3); ctx.fill(); // nose shadow
      for (const s of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(s * 1.4, hdY - 1.8); ctx.quadraticCurveTo(s * 3.4, hdY - 3.4, s * 5.2, hdY - 2); ctx.quadraticCurveTo(s * 3.4, hdY - .6, s * 1.4, hdY - 1.8); ctx.fill(); ctx.fillStyle = '#3a5a8a'; ctx.beginPath(); ctx.arc(s * 3.3, hdY - 1.9, 1.1, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0e0a10'; ctx.beginPath(); ctx.arc(s * 3.3, hdY - 1.9, .55, 0, 6.3); ctx.fill();
        ctx.strokeStyle = HAIR; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(s * 1.2, hdY - 3.4); ctx.lineTo(s * 5.6, hdY - 4.8); ctx.stroke(); } // fierce brows sloping to the nose
      ctx.strokeStyle = '#8a4a40'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-2, hdY + 5); ctx.quadraticCurveTo(.6, hdY + 5.6, 2.4, hdY + 4.4); ctx.stroke(); // a half smile
      ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(-6.6, hdY - 4); ctx.quadraticCurveTo(-4, hdY - 8.4, 0, hdY - 8); ctx.quadraticCurveTo(4, hdY - 8.4, 6.6, hdY - 4); ctx.quadraticCurveTo(3, hdY - 6.2, 0, hdY - 6.4); ctx.quadraticCurveTo(-3, hdY - 6.2, -6.6, hdY - 4); ctx.fill(); for (const sx of [-1, 1]) ctx.fillRect(sx > 0 ? 5.6 : -6.8, hdY - 4, 1.2, 4.4); // hairline and short sideburns
      ctx.strokeStyle = HL; ctx.lineWidth = .8; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 1.4, hdY - 8); ctx.quadraticCurveTo(s * 3, hdY - 13, s * 6.4, hdY - 15.4); ctx.stroke(); }
    } else {
      ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(6, hdY - 8); ctx.quadraticCurveTo(0, hdY - 14, -6, hdY - 10); for (let k = 0; k < 4; k++) { const ly = hdY - 9 + k * 4.4, tip = -14 - blow * 1.4 - k * 1.5 + sway * (.4 + k * .15); ctx.quadraticCurveTo(-9 - blow * .6, ly - 1, tip, ly + 1 - blow * .4); ctx.quadraticCurveTo(-9, ly + 2.4, -6, ly + 3); } ctx.lineTo(-3, hdY + 6); ctx.lineTo(1, hdY - 4); ctx.closePath(); ctx.fill(); ctx.stroke(); // locks swept back, moving in the air
      ctx.strokeStyle = HL; ctx.lineWidth = .8; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(4 - k * 3, hdY - 10 + k); ctx.quadraticCurveTo(-5 - k * 2, hdY - 9 + k * 3, -11 - blow - k * 1.4, hdY - 6 + k * 4.4); ctx.stroke(); }
      const sk = ctx.createLinearGradient(-3, 0, 9, 0); sk.addColorStop(0, SKD); sk.addColorStop(.5, SKIN); sk.addColorStop(1, '#e8bc98'); ctx.fillStyle = sk; ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(0, hdY - 8); ctx.quadraticCurveTo(6, hdY - 9, 7.4, hdY - 4); ctx.lineTo(8, hdY - 1.6); ctx.lineTo(10.4, hdY + 1.6); ctx.lineTo(8, hdY + 2.4); ctx.lineTo(8.2, hdY + 4.4); ctx.lineTo(7, hdY + 5.4); ctx.lineTo(6.4, hdY + 8.4); ctx.lineTo(2, hdY + 8.6); ctx.quadraticCurveTo(-1.6, hdY + 6, -1.6, hdY + 1); ctx.closePath(); ctx.fill(); ctx.stroke(); // profile: brow, straight nose, lips, a square chin and jaw
      ctx.fillStyle = SKD; ctx.beginPath(); ctx.ellipse(0, hdY + 1, 1.6, 2.4, 0, 0, 6.3); ctx.fill(); // ear
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(4.2, hdY - 1.6); ctx.quadraticCurveTo(5.8, hdY - 3, 7.2, hdY - 1.8); ctx.quadraticCurveTo(5.8, hdY - .8, 4.2, hdY - 1.6); ctx.fill(); ctx.fillStyle = '#3a5a8a'; ctx.beginPath(); ctx.arc(6.2, hdY - 1.8, .95, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0e0a10'; ctx.fillRect(6.1, hdY - 2.2, .9, .9);
      ctx.strokeStyle = HAIR; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(3.4, hdY - 3.6); ctx.lineTo(8, hdY - 3.4); ctx.stroke(); ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(-1, hdY - 2); ctx.lineTo(1.6, hdY - 2); ctx.lineTo(1, hdY + 3.4); ctx.lineTo(-.6, hdY + 2); ctx.fill(); // brow and sideburn
      ctx.strokeStyle = '#8a4a40'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(7.6, hdY + 3.6); ctx.lineTo(6, hdY + 3.4); ctx.stroke();
    }
    if (h.dying && h.wt > .9) { ctx.fillStyle = SKIN; for (const sg of [-1, 1]) { ctx.fillRect(sg * 3.3 - 2.6, hdY - 3.6, 5.2, 3.4); ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sg * 3.3 - 2, hdY - 1.8); ctx.quadraticCurveTo(sg * 3.3, hdY - .9, sg * 3.3 + 2, hdY - 1.8); ctx.stroke(); } } // eyes closed
    const cx = front ? 0 : 2.4, cy = hdY - 7; ctx.strokeStyle = '#7a5a14'; ctx.lineWidth = .8; const cg = ctx.createLinearGradient(cx - 7, 0, cx + 7, 0); cg.addColorStop(0, '#a87e1c'); cg.addColorStop(.5, '#ffe488'); cg.addColorStop(1, '#a87e1c'); ctx.fillStyle = cg; // the circlet
    ctx.beginPath(); ctx.moveTo(cx - 7, cy + 1.2); ctx.quadraticCurveTo(cx, cy - 1.2, cx + 7, cy + 1.2); ctx.lineTo(cx + 7, cy + 3); ctx.quadraticCurveTo(cx, cy + .6, cx - 7, cy + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const dx of [-4.4, 0, 4.4]) { const hh = dx ? 3.2 : 5; ctx.beginPath(); ctx.moveTo(cx + dx - 1.4, cy + .4); ctx.lineTo(cx + dx, cy - hh); ctx.lineTo(cx + dx + 1.4, cy + .4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#d0182c'; ctx.beginPath(); ctx.moveTo(cx, cy - .4); ctx.lineTo(cx + 1.3, cy + 1.2); ctx.lineTo(cx, cy + 2.8); ctx.lineTo(cx - 1.3, cy + 1.2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(cx - .5, cy + .3, .7, .7);
  }
  const KG_PL = () => { const g = ctx.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, '#7e8494'); g.addColorStop(.4, '#eef0f6'); g.addColorStop(.62, '#c4c8d4'); g.addColorStop(1, '#6e7484'); return g; }; // polished silver plate
  function kgArm(x0, y0, x1, y1, bend, grip) { // a navy sleeve under a silver rerebrace and vambrace, a gold-rimmed couter, a silver gauntlet
    const ex = (x0 + x1) / 2 + bend * 3, ey = (y0 + y1) / 2 + 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#120c10'; ctx.lineWidth = 7.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(ex, ey); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#1e2a48'; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = '#d8dce6'; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(ex + (x1 - ex) * .2, ey + (y1 - ey) * .2); ctx.lineTo(x1 - (x1 - ex) * .12, y1 - (y1 - ey) * .12); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex + (x1 - ex) * .25, ey + (y1 - ey) * .25 - 1.4); ctx.lineTo(x1 - (x1 - ex) * .15, y1 - (y1 - ey) * .15 - 1.4); ctx.stroke();
    ctx.fillStyle = '#c8ccd8'; ctx.beginPath(); ctx.arc(ex, ey, 3.2, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#e4e6ee'; ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1; ctx.beginPath(); grip ? ctx.ellipse(x1, y1, 3.6, 3.2, 0, 0, 6.3) : ctx.arc(x1, y1, 3.3, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d6a838'; ctx.fillRect(x1 - 3, y1 - 4.4, 6, 1.3);
  }
  function kgCapeFront(h, t, sy, Hx, Hy, k, cl) { // the great cape seen from the front: stiff rounded shoulders, one side falling to the floor, the other held out by his hand and hanging from it like a banner
    const w = h.au || 0, lag = -(h.cvx || 0) * .07, wv = (i, ph) => Math.sin(t * .9 + i * .9 + ph) * (.8 + w * 2.2);
    cl = cl || 0; const L2x = -26 - w * 9 - cl * 6 + wv(1, .5) * .6 + lag, L2y = 2, Fx = Hx + 5 + w * 7 + cl * 8 + wv(2, 1) * .6 + lag, Fy = 2 - Math.max(0, cl) * 24, n = 7, hemY = i => 2 + (Fy - 2) * Math.pow(i / n, 1.6) - w * 7 * Math.sin(Math.PI * i / n); // flung up, the corner under his hand leaves the floor
    const path = () => { ctx.beginPath(); ctx.moveTo(-12, sy - 3); ctx.quadraticCurveTo(-27 - w * 15 - cl * 8 + wv(0, 0) + lag * .6, sy + 20, L2x, L2y);
      for (let i = 1; i <= n; i++) { const x0 = L2x + (Fx - L2x) * (i - .5) / n, x1 = L2x + (Fx - L2x) * i / n, lf = hemY(i), l0 = hemY(i - .5); ctx.quadraticCurveTo(x0, l0 + 3 + wv(i, 2) * .4, x1, lf - (i % 2) * 1.2); } // the hem lies in soft billows on the floor
      ctx.quadraticCurveTo(Hx + 9 + wv(3, 2) + w * 6 + cl * 10, (Hy + 2 + Fy) * .5, Hx + 1, Hy + 2); // up the hanging edge to his hand
      ctx.quadraticCurveTo((Hx + 12) / 2 + 2, Math.min(Hy, sy) - 3 - 5 * k, 12, sy - 3); ctx.closePath(); };
    const g = ctx.createLinearGradient(-28, sy, Hx, 0); g.addColorStop(0, '#6a0c16'); g.addColorStop(.45, '#a8182a'); g.addColorStop(.75, '#c82634'); g.addColorStop(1, '#8a1220'); ctx.fillStyle = g; path(); ctx.fill();
    ctx.save(); path(); ctx.clip(); ctx.strokeStyle = 'rgba(40,0,8,.38)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) { const fx = L2x + (Fx - L2x) * (i + .5) / 5; ctx.beginPath(); ctx.moveTo(i < 2 ? -12 : Hx * .7, i < 2 ? sy : Hy + 4); ctx.quadraticCurveTo((fx + (i < 2 ? -12 : Hx)) / 2 + wv(i, 3), (sy + 2) / 2 + 6, fx, hemY((i + .5) / 5 * n) + 2); ctx.stroke(); } // folds from the shoulder and from the hand down to the hem
    ctx.strokeStyle = 'rgba(255,150,150,.16)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { const fx = L2x + (Fx - L2x) * (i + .9) / 5; ctx.beginPath(); ctx.moveTo(Hx * .6, Hy + 8); ctx.quadraticCurveTo(fx + 6, (sy + 2) / 2 + 10, fx + 4, hemY((i + .9) / 5 * n) + 2); ctx.stroke(); }
    ctx.fillStyle = 'rgba(40,0,10,.5)'; ctx.beginPath(); ctx.moveTo(Hx + 1, Hy + 2); ctx.quadraticCurveTo(Hx + 9 + w * 6 + cl * 10, (Hy + 2 + Fy) * .5, Fx, Fy); ctx.lineTo(Fx - 7, Fy + 1); ctx.quadraticCurveTo(Hx + 2, (Hy + 2 + Fy) * .5, Hx - 2, Hy + 6); ctx.fill(); // the darker lining where the held edge turns
    ctx.restore(); ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1.6; path(); ctx.stroke(); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(L2x + 1, L2y - 2); for (let i = 1; i <= n; i++) ctx.lineTo(L2x + (Fx - L2x) * i / n, hemY(i) - 2 - (i % 2) * 1.2); ctx.stroke();
  }
  function kgPads(front, sy) { // the cape's stiff, rounded shoulders, gold-rimmed, joined by a gold chain across the chest
    const pad = x => { ctx.fillStyle = '#b01e2c'; ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, sy, 9, 7, 0, Math.PI * .95, Math.PI * 2.05); ctx.quadraticCurveTo(x + 9, sy + 6, x, sy + 6); ctx.quadraticCurveTo(x - 9, sy + 6, x - 9, sy + 1); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(x, sy + 1, 7.4, 5.4, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.fillStyle = 'rgba(255,180,180,.25)'; ctx.beginPath(); ctx.ellipse(x - 2, sy - 3, 4, 2, -.3, 0, 6.3); ctx.fill(); };
    if (front) { pad(-13); pad(13); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-8, sy + 5); ctx.quadraticCurveTo(0, sy + 10, 8, sy + 5); ctx.stroke(); for (const s of [-1, 1]) { ctx.fillStyle = '#d6a838'; ctx.beginPath(); ctx.arc(s * 8, sy + 5, 2, 0, 6.3); ctx.fill(); } }
    else pad(-1);
  }
  function kgScab(x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#16121a'; ctx.fillRect(2, -2.6, 34, 5.2); ctx.strokeStyle = '#120c10'; ctx.lineWidth = .8; ctx.strokeRect(2, -2.6, 34, 5.2); ctx.fillStyle = '#d6a838'; ctx.fillRect(30, -2.8, 6, 5.6); ctx.fillRect(2, -3.2, 3, 6.4); ctx.fillRect(15, -2.8, 2, 5.6); ctx.fillRect(-1, -6, 3, 12); ctx.fillStyle = '#3a2418'; ctx.fillRect(-9, -1.6, 9, 3.2); ctx.fillStyle = '#d0182c'; ctx.beginPath(); ctx.arc(-10, 0, 2.4, 0, 6.3); ctx.fill(); ctx.restore(); } // the scabbard, a gold-bound hilt and a ruby pommel
  function kgBody(h, x, y, f, al, time, ghost) {
    const P = kgPose(h), z = h.z || 0, sit = h.sit || 0, w = h.au || 0, sh = P.crouch * 9 + sit * 13, sy = -44 + sh, hip = -22 + sh, t = h.t || 0, front = !!h.front, hold = front && !ghost ? h.hand || 0 : 0;
    const c = h.cc || { x: 16, y: sy + 24 }, Hx = c.x, Hy = Math.min(c.y, -4), cl = ghost ? 0 : Math.max(0, (sy + 24 - c.y) / 50), Ax = kgLerp(14, 32, kgEz(hold)), Ay = kgLerp(sy + 22, sy - 24, kgEz(hold)); // the cape's corner; the raised hand
    ctx.save(); ctx.globalAlpha = al;
    if (!ghost && !h.rot) { ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(x - (front ? 0 : f * 6), y + 4, Math.max(10, (front ? 24 + hold * 14 : 21) - z * .08), 6, 0, 0, 6.3); ctx.fill(); }
    ctx.translate(x, y - z); if (!front) ctx.scale(f, 1);
    if (!ghost) kgCapeFront(h, time, sy, Hx, Hy, cl, cl);
    const FP = { a: kgSA(P), g: P.g }, [hx, hy] = front ? kgHandF(P, sh) : kgHand(P, sh), back = P.g && Math.sin(front ? FP.a : P.a) < 0; if (back && !P.sheathed) kgSword(hx, hy, front ? FP : P);
    const PL = KG_PL(); ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1;
    if (front && P.sheathed) kgScab(-11, hip - 1, 1.66);
    // legs: navy hose, silver greaves with gold knee cops, tall dark leather boots with gold cuffs; feet apart when he stands to face you
    const leg = (lx, top, foot) => { ctx.fillStyle = '#1e2a48'; ctx.fillRect(lx - 3.6, top, 7.2, -top * .5 - 2); ctx.fillStyle = PL; ctx.fillRect(lx - 3.6, top * .5, 7.2, -top * .5 - 6); ctx.strokeRect(lx - 3.6, top * .5, 7.2, -top * .5 - 6); ctx.fillStyle = '#d6a838'; ctx.beginPath(); ctx.arc(lx, top * .5, 3, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a1810'; ctx.beginPath(); ctx.moveTo(lx - 4.2, -8); ctx.lineTo(lx + 4.2, -8); ctx.lineTo(lx + 4.2 + foot * 4, -.5); ctx.lineTo(lx - 4.2, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d6a838'; ctx.fillRect(lx - 4.2, -8.6, 8.4, 1.6); };
    if (sit > .5 && front) { for (const s of [-1, 1]) { ctx.fillStyle = '#1e2a48'; ctx.fillRect(s * 6 - 4.4, -15, 8.8, 9); leg(s * 6, -8, 0); } }
    else if (sit > .5) { ctx.fillStyle = '#1e2a48'; ctx.fillRect(-2, -14, 16, 8); leg(13, -8, 1); }
    else if (front) { for (const s of [-1, 1]) { const lift = Math.max(0, Math.sin((h.walk || 0) * 5 + (s > 0 ? Math.PI : 0))) * 2.6; ctx.save(); ctx.translate(0, -lift); leg(s * (7 + hold * 2 + P.crouch * 2), hip + lift, 0); ctx.restore(); } }
    else { const st = Math.sin((h.walk || 0) * 5) * 5; for (const s of [-1, 1]) leg(s * (5 + P.crouch * 3) + s * st * .3, hip, 1); }
    ctx.save(); if (front) ctx.translate(0, P.lean * 4); else { ctx.translate(0, hip); ctx.rotate(P.lean * .5); ctx.translate(0, -hip); }
    // the off arm: on his hip when he faces you, behind him in profile
    if (front && P.two && !P.sheathed) kgArm(-11, sy + 3, hx - 4, hy + 2, -1, true); else if (front) kgArm(-11, sy + 3, -10, hip - 4, -3.4, true); else { const ox = P.two ? hx - 4 : -9 - w * 4, oy = P.two ? hy + 2 : sy + 24 + Math.sin(t * 2) * 1.2; kgArm(-6, sy + 3, ox, oy, -1, P.two); }
    // a navy surcoat to mid-thigh, split, gold hem with a running pattern
    { const fl = Math.sin(t * 3.3) * (1 + w * 2.5), bk = -w * 5; ctx.fillStyle = '#1e2a48'; ctx.beginPath(); ctx.moveTo(-10, hip - 4); ctx.lineTo(10, hip - 4); ctx.lineTo(12 + fl * .3, hip + 13); ctx.lineTo(1.4, hip + 14); ctx.lineTo(0, hip + 8); ctx.lineTo(-1.4, hip + 14); ctx.lineTo(-13 + (front ? 1 : bk) + fl * .5, hip + 13); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1; ctx.stroke(); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(12 + fl * .3, hip + 12); ctx.lineTo(1.4, hip + 13); ctx.moveTo(-1.4, hip + 13); ctx.lineTo(-13 + (front ? 1 : bk) + fl * .5, hip + 12); ctx.stroke(); ctx.fillStyle = '#d6a838'; for (let k = -10; k <= 10; k += 4) if (Math.abs(k) > 2) ctx.fillRect(k - .6, hip + 9.4, 1.2, 1.2); }
    // polished silver breastplate with a gold rim and a gold lion's crown; a black belt with a gold buckle
    ctx.fillStyle = PL; ctx.beginPath(); ctx.moveTo(-10.5, sy + 1); ctx.lineTo(10.5, sy + 1); ctx.quadraticCurveTo(12, sy + 11, 8, hip - 4); ctx.lineTo(-8, hip - 4); ctx.quadraticCurveTo(-12, sy + 11, -10.5, sy + 1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#120c10'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.strokeStyle = '#d6a838'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-9, sy + 3); ctx.quadraticCurveTo(-10, sy + 11, -7, hip - 5.4); ctx.lineTo(7, hip - 5.4); ctx.quadraticCurveTo(10, sy + 11, 9, sy + 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,64,80,.5)'; ctx.beginPath(); ctx.moveTo(0, sy + 2); ctx.lineTo(0, hip - 5); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-3.4, sy + 7, 1.8, 4, .2, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#d6a838'; ctx.beginPath(); ctx.moveTo(-4, sy + 13); ctx.lineTo(-4, sy + 9); ctx.lineTo(-2, sy + 11); ctx.lineTo(0, sy + 8); ctx.lineTo(2, sy + 11); ctx.lineTo(4, sy + 9); ctx.lineTo(4, sy + 13); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#d0182c'; ctx.beginPath(); ctx.arc(0, sy + 15.4, 1.6, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#16121a'; ctx.fillRect(-10, hip - 5.4, 20, 3.8); ctx.fillStyle = '#d6a838'; ctx.fillRect(-2.4, hip - 6, 4.8, 5); ctx.fillStyle = '#16121a'; ctx.fillRect(-1, hip - 4.6, 2, 2.2);
    kgPads(front, sy);
    const hdY = sy - 12 + (P.lean > .2 ? 3 : 0); ctx.fillStyle = '#e8b48e'; ctx.fillRect(-2.6, sy - 6, 5.6, 6); ctx.fillStyle = '#1e2a48'; ctx.fillRect(-4.4, sy - 2.6, 9, 3); kgHead(h, hdY, w, front, t);
    // the sword arm: holding the cape out, or the sword (or resting by the scabbard)
    if (front && hold > .05) { kgArm(11, sy + 3, Ax, Ay, 1.5, false); ctx.fillStyle = '#e4e6ee'; ctx.strokeStyle = '#120c10'; ctx.lineWidth = .9; ctx.beginPath(); ctx.ellipse(Ax + .6, Ay - 2.4, 3.2, 3.8, .25, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { const fx = Ax - 1.6 + k * 1.7, a = -1.75 + k * .2; ctx.strokeStyle = '#120c10'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(fx, Ay - 4.6); ctx.lineTo(fx + Math.cos(a) * 4.6, Ay - 4.6 + Math.sin(a) * 4.6); ctx.stroke(); ctx.strokeStyle = '#e4e6ee'; ctx.lineWidth = 1.6; ctx.stroke(); } ctx.strokeStyle = '#120c10'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(Ax - 2.4, Ay - 1.6); ctx.lineTo(Ax - 5.6, Ay - 4.6); ctx.stroke(); ctx.strokeStyle = '#e4e6ee'; ctx.lineWidth = 1.6; ctx.stroke(); } // an open hand, palm out: stop
    else { const hy2 = P.sheathed ? sy + 22 : hy, hx2 = P.sheathed ? (front ? 13 : 10) : hx; kgArm(front ? 11 : 6, sy + 3, hx2, hy2, 1, !P.sheathed); }
    if (P.sheathed) { if (!front) kgScab(-7, hip - 1, 2.25); }
    else if (!back && !P.drop) kgSword(hx, hy, front ? FP : P);
    ctx.restore(); ctx.restore();
  }
  function kgDraw(h, time) {
    if (h.state === 'dead' || h.hide) return; const f = h.face || 1, w = h.au || 0;
    for (const g of h.gh) kgBody(h, g.x, g.y, g.f, .3 * (1 - g.t / .35), time, true);
    if (w > .2) { ctx.save(); for (let k = 0; k < 10; k++) { const ph = (time * (.35 + hash(k, 4) * .3) + hash(k, 2)) % 1, dx = (hash(k, 7) - .5) * 70, x = h.x + dx - f * ph * 50 * w, y = h.y + 4 - ph * (40 + hash(k, 3) * 50) * w; ctx.fillStyle = `rgba(210,196,170,${(Math.sin(ph * Math.PI) * .45 * Math.min(1, w)).toFixed(3)})`; ctx.fillRect(x, y, 1.6, 1.6); } ctx.restore(); } // dust lifted by the same air
    if (h.dying && h.wt > 1) { // he kneels, then topples sideways and lies still; the sword slips from his hands and lands beside him
      const side = h.dside || (h.dside = dragon.x < h.x ? 1 : -1), k = kgSeg(h.wt, 1, 1.9), rot = side * (Math.PI / 2) * k * k * (3 - 2 * k), bounce = h.wt > 1.9 && h.wt < 2.15 ? Math.sin((h.wt - 1.9) / .25 * Math.PI) * -.05 * side : 0;
      h.rot = rot; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.34)'; ctx.beginPath(); ctx.ellipse(h.x + side * 18 * k, h.y + 6, 12 + 26 * k, 6 + 2 * k, 0, 0, 6.3); ctx.fill();
      if (h.wt > 1.2) { const sw = kgSeg(h.wt, 1.2, 1.9); ctx.translate(h.x + side * (46 + 10 * sw), h.y + 10 + 4 * sw); ctx.rotate(side * .12); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(-8, 3, 56, 3); kgSword(0, 0, { a: 0, g: false }); }
      ctx.restore(); ctx.save(); ctx.translate(h.x, h.y + 5); ctx.rotate(rot + bounce); kgBody(h, 0, -5, f, 1, time, false); ctx.restore(); return;
    }
    kgBody(h, h.x, h.y, f, 1, time, false);
  }
  // ---------- words: speech bubbles from whoever speaks, and title cards ----------
  function kgSay(V, o, name, text, life) { V.bub = (V.bub || []).filter(b => b.o !== o); V.bub.push({ o, name, text, t: 0, life: life || 3 }); }
  function kgCard(V, title, sub, life) { V.card = { title, sub, t: 0, life: life || 3.2 }; }
  function kgRound(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); }
  function kgBubbles() { // a dark panel with a thin gold rule, the speaker's name in small capitals and the words appearing as they are said; it never sits on the speaker
    const V = city.vt; if (!V || !V.bub) return; const mapW = COLS * TILE;
    for (const b of V.bub) { const o = b.o; if (!o || o.state === 'dead') continue; const a = Math.min(1, b.t / .2, (b.life - b.t) / .4); if (a <= 0) continue;
      ctx.save(); ctx.globalAlpha = a; ctx.font = 'italic 10.5px Georgia, "Times New Roman", serif';
      const words = b.text.split(' '), lines = []; let cur = ''; for (const wd of words) { const tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > 150 && cur) { lines.push(cur); cur = wd; } else cur = tr; } lines.push(cur);
      const tw = Math.max(...lines.map(l => ctx.measureText(l).width)); ctx.font = 'bold 7.5px Georgia, serif'; const nw = ctx.measureText(b.name).width + 8;
      const lh = 13, bw = Math.max(tw, nw) + 18, bh = lines.length * lh + 24, isK = !!o.vk, below = isK && (o.front || o.ws === 'scene' || o.ws === 'dying');
      let bx, by, tx, ty, side = 1;
      if (below) { bx = o.x - bw / 2; by = o.y + 16; tx = o.x; ty = o.y + 7; }
      else { const hy = o.y - (isK ? 66 : 34); bx = o.x + 18; if (bx + bw > mapW - TILE - 2) { bx = o.x - 18 - bw; side = -1; } by = hy - bh + 4; tx = o.x + side * 8; ty = hy + 2; }
      bx = Math.max(TILE + 2, Math.min(mapW - TILE - 2 - bw, bx)); by = Math.max(2, by);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; kgRound(bx + 2, by + 3, bw, bh, 6); ctx.fill();
      ctx.fillStyle = 'rgba(22,14,16,.92)'; kgRound(bx, by, bw, bh, 6); ctx.fill(); ctx.strokeStyle = '#c9a040'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.strokeStyle = 'rgba(255,230,160,.16)'; kgRound(bx + 2.5, by + 2.5, bw - 5, bh - 5, 4); ctx.stroke();
      const ax = Math.max(bx + 10, Math.min(bx + bw - 10, tx)), ay = below ? by : by + bh; ctx.fillStyle = 'rgba(22,14,16,.92)'; ctx.beginPath(); ctx.moveTo(ax - 5, ay); ctx.lineTo(tx, ty); ctx.lineTo(ax + 5, ay); ctx.fill(); ctx.strokeStyle = '#c9a040'; ctx.beginPath(); ctx.moveTo(ax - 5, ay); ctx.lineTo(tx, ty); ctx.lineTo(ax + 5, ay); ctx.stroke();
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = '#e8c060'; ctx.font = 'bold 7.5px Georgia, serif'; ctx.fillText(b.name, bx + 9, by + 9); ctx.fillStyle = 'rgba(232,192,96,.4)'; ctx.fillRect(bx + 9, by + 15, bw - 18, .8);
      ctx.fillStyle = '#f3e9d6'; ctx.font = 'italic 10.5px Georgia, "Times New Roman", serif'; let n = Math.floor(b.t * 42);
      lines.forEach((l, i) => { if (n <= 0) return; ctx.fillText(l.slice(0, n), bx + 9, by + 24 + i * lh); n -= l.length + 1; });
      ctx.restore(); }
  }
  function kgHud(top) { // a title card: gold serif capitals between two thin rules, a line in italics below
    const V = city && city.vt; if (!V || !V.card) return; const c = V.card, k = Math.min(1, c.t / .5, (c.life - c.t) / .7); if (k <= 0) return;
    const cx = W / 2, cy = top + 82 - (1 - Math.min(1, c.t / .5)) * 6; ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const g = ctx.createLinearGradient(cx - 210, 0, cx + 210, 0); g.addColorStop(0, 'rgba(10,6,8,0)'); g.addColorStop(.5, 'rgba(10,6,8,.62)'); g.addColorStop(1, 'rgba(10,6,8,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 210, cy - 22, 420, c.sub ? 48 : 40);
    ctx.font = '600 19px Georgia, "Times New Roman", serif'; try { ctx.letterSpacing = '3px'; } catch (e) { /* older browsers */ }
    const tw = ctx.measureText(c.title).width, tg = ctx.createLinearGradient(0, cy - 10, 0, cy + 10); tg.addColorStop(0, '#fff4c8'); tg.addColorStop(.55, '#e8c060'); tg.addColorStop(1, '#a87c22');
    ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillText(c.title, cx + 1, cy + 2); ctx.fillStyle = tg; ctx.fillText(c.title, cx, cy);
    ctx.strokeStyle = 'rgba(232,192,96,.85)'; ctx.lineWidth = 1; for (const s of [-1, 1]) { const x0 = cx + s * (tw / 2 + 10), x1 = cx + s * (tw / 2 + 58); ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.stroke(); ctx.fillStyle = '#e8c060'; ctx.beginPath(); ctx.moveTo(x1 + s * 5, cy); ctx.lineTo(x1, cy - 3); ctx.lineTo(x1 - s * 5, cy); ctx.lineTo(x1, cy + 3); ctx.fill(); }
    if (c.sub) { try { ctx.letterSpacing = '1px'; } catch (e) { /* older browsers */ } ctx.font = 'italic 11px Georgia, "Times New Roman", serif'; ctx.fillStyle = '#efe3cc'; ctx.fillText(c.sub, cx, cy + 18); }
    try { ctx.letterSpacing = '0px'; } catch (e) { /* older browsers */ } ctx.restore();
  }
  // ---------- what it leaves on the floor and in the air ----------
  function kgGround() { // the marks of his blows (cracks), and the warnings of what comes next
    const V = city.vt; if (!V) return; ctx.save();
    for (const c of V.cr) { const a = Math.max(0, 1 - c.t / 6); ctx.strokeStyle = `rgba(20,14,16,${(.7 * a).toFixed(2)})`; ctx.lineWidth = 1.6; for (let k = 0; k < 7; k++) { let x = c.x, y = c.y, an = k * .9 + hash(k, c.s | 0) * .6; ctx.beginPath(); ctx.moveTo(x, y); for (let q = 0; q < 4; q++) { an += (hash(q, k + (c.s | 0)) - .5) * .9; x += Math.cos(an) * (7 + hash(k, q) * 9); y += Math.sin(an) * (7 + hash(k, q) * 9) * .7; ctx.lineTo(x, y); } ctx.stroke(); } ctx.fillStyle = `rgba(30,22,24,${(.3 * a).toFixed(2)})`; ctx.beginPath(); ctx.ellipse(c.x, c.y, 9, 5, 0, 0, 6.3); ctx.fill(); }
    const h = V.king; if (h && V.ph === 'fight' && !h.dying) {
      const t = h.wt, ws = h.ws, show = (end, k0) => kgSeg(t, 0, end) * (t < end + .12 ? 1 : Math.max(0, 1 - (t - end - .12) / .1)); let k = 0;
      const st = a => { ctx.fillStyle = `rgba(255,70,50,${(.06 + .12 * a).toFixed(3)})`; ctx.strokeStyle = `rgba(255,120,80,${(.18 + .4 * a).toFixed(3)})`; ctx.lineWidth = 1.5; };
      if (ws === 'thrust' && t < .66) { k = show(.55); st(k); ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + Math.cos(h.aim) * 100, h.y + Math.sin(h.aim) * 100 * .75); ctx.lineWidth = 12; ctx.stroke(); }
      else if (ws === 'cleave' && t < .98) { k = show(.85); st(k); ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.ellipse(h.x, h.y, 70, 56, 0, h.aim - .75, h.aim + .75); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if (ws === 'sweep' && t < .84) { k = show(.62); st(k); ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.ellipse(h.x, h.y, 80, 64, 0, h.aim - 1.5, h.aim + 1.5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if (ws === 'spin' && t < .52) { k = show(.5); st(k); ctx.beginPath(); ctx.ellipse(h.x, h.y, 68, 54, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
      else if (ws === 'leap' && t < 1.12) { k = kgSeg(t, 0, .55); st(k); ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.ellipse(t < .55 ? d0().x : h.lx, t < .55 ? d0().y : h.ly, 56, 44, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); }
    }
    ctx.restore();
  }
  function kgMarks() { // a small "!" pops over each soldier's head when the king raises his hand
    const V = city.vt; for (const o of V.sol || []) { if (o.ex === undefined || o.state === 'dead') continue; const t = o.ex; if (t < 0 || t > 1.1) continue; const k = t < .12 ? kgEz(t / .12) * 1.25 : t < .2 ? 1.25 - (t - .12) / .08 * .25 : 1, a = Math.min(1, (1.1 - t) / .25);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(o.x, o.y - 38 - Math.min(1, t / .12) * 3); ctx.scale(k, k); ctx.fillStyle = '#fff6d8'; ctx.strokeStyle = '#1a1014'; ctx.lineWidth = 1.4; kgRound(-4.5, -9, 9, 13, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d0182c'; ctx.fillRect(-1.1, -7, 2.2, 6.4); ctx.beginPath(); ctx.arc(0, 1.4, 1.3, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function kgBar() { // a small bar over his crown: dark frame, thin gold rule, a little crown and his name; red that turns to ember when he is furious, and a pale trail of the last blow
    const V = city.vt, K = V && V.king; if (!K || V.ph !== 'fight' || K.dying || K.state === 'dead') return;
    const k = Math.max(0, K.hp / K.maxHp), lag = K.hpLag === undefined ? k : K.hpLag, bw = 58, bh = 5, x = K.x - bw / 2, y = K.y - (K.z || 0) - 92;
    ctx.save(); ctx.font = 'bold 7px Georgia, "Times New Roman", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText('REY VALDO', K.x + .6, y - 6.4); ctx.fillStyle = '#ecc664'; ctx.fillText('REY VALDO', K.x, y - 7);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; kgRound(x - 1, y - .2, bw + 3, bh + 3, 3); ctx.fill(); ctx.fillStyle = '#1a1014'; kgRound(x - 1.5, y - 1.5, bw + 3, bh + 3, 3); ctx.fill(); ctx.strokeStyle = '#c9a040'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(255,236,200,.55)'; ctx.fillRect(x, y, bw * lag, bh);
    const g = ctx.createLinearGradient(0, y, 0, y + bh); if (K.enr) { g.addColorStop(0, '#ffb070'); g.addColorStop(1, '#c0381c'); } else { g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, '#a8141e'); } ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, bh); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, bw * k, 1.2);
    for (let q = 1; q < 4; q++) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + bw * q / 4, y, .8, bh); }
    ctx.fillStyle = '#ecc664'; ctx.strokeStyle = '#1a1014'; ctx.lineWidth = .8; const cx = x - 6, cy = y + 2.5; ctx.beginPath(); ctx.moveTo(cx - 4, cy + 2.6); ctx.lineTo(cx - 4, cy - 1.6); ctx.lineTo(cx - 2, cy); ctx.lineTo(cx, cy - 3); ctx.lineTo(cx + 2, cy); ctx.lineTo(cx + 4, cy - 1.6); ctx.lineTo(cx + 4, cy + 2.6); ctx.closePath(); ctx.fill(); ctx.stroke(); // a little crown
    ctx.restore();
  }
  function kgWorld() { // the sword's strokes: a pale crescent that follows the blade and fades; then the words
    const V = city.vt; if (!V || !V.king) return; kgBubbles(); kgBar(); kgMarks(); const tr = V.king.tr; if (!tr || tr.length < 2) return; ctx.save();
    for (let i = 1; i < tr.length; i++) { const a = tr[i - 1], b = tr[i]; if (a.id !== b.id) continue; const al = Math.max(0, 1 - b.t / .26);
      ctx.fillStyle = `rgba(215,232,255,${(al * .5).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(a.hx, a.hy); ctx.lineTo(a.tx, a.ty); ctx.lineTo(b.tx, b.ty); ctx.lineTo(b.hx, b.hy); ctx.fill();
      ctx.strokeStyle = `rgba(255,255,255,${(al * .9).toFixed(3)})`; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(a.tx, a.ty); ctx.lineTo(b.tx, b.ty); ctx.stroke(); }
    ctx.restore();
  }
