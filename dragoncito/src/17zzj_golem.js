  // ===== Gólem mineral (the sixth incursion): a moon of planet #YQ57778. Two brothers mine with a machine that does not detect the anomaly; the ground breaks and a big creature made of minerals rises. It throws rocks, charges with the energy of its crystals and fires beams; when it falls a soldier captures it =====
  const GOL_COLS = ['#5af0ff', '#ffb04a', '#ff5ae0'], GOL_MACH = { x: INC_GOL.x, y: INC_GOL.y - 70 }; // (the crystal colours; the place where the machine drills)
  // ---------- the moon (painted once): grey-violet rock, veins of crystals, outcrops where the grid is solid ----------
  function incPaintGol(m) {
    const y0 = INC_GY0 * 32 - 64, W0 = INC_C * 32, H0 = (INC_GY1 - INC_GY0) * 32 + 128;
    m.fillStyle = '#04050c'; m.fillRect(0, y0, W0, H0);
    for (let i = 0; i < 90; i++) { m.fillStyle = `rgba(255,255,255,${.2 + hash(i, 63) * .6})`; const r = hash(i, 64) > .94 ? 2 : 1.1; m.fillRect(hash(i, 61) * W0, y0 + hash(i, 62) * 120, r, r); }
    m.fillStyle = 'rgba(120,150,255,.22)'; m.beginPath(); m.arc(W0 * .8, y0 + 44, 52, 0, 6.3); m.fill(); m.fillStyle = 'rgba(190,210,255,.35)'; m.beginPath(); m.arc(W0 * .8 - 8, y0 + 38, 34, 0, 6.3); m.fill(); // the planet in the sky
    for (let y = INC_GY0; y < INC_GY1; y++) for (let x = 2; x < INC_C - 2; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 211, y + 17), b = 62 + r * 22;
      if (INC_GRID[y][x] === '#') { m.fillStyle = `rgb(${b - 14},${b - 20},${b - 4})`; m.fillRect(px, py, 32, 32); m.fillStyle = 'rgba(255,255,255,.08)'; m.fillRect(px + 3, py + 3, 26, 3); m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(px, py + 26, 32, 6); continue; }
      m.fillStyle = `rgb(${b + 4},${b - 2},${b + 12})`; m.fillRect(px, py, 32, 32);
      if (r > .82) { m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px + r * 10, py + 8 + r * 8, 10, 5); } if (r < .09) { m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(px + 4, py + 6); m.lineTo(px + 15, py + 15 + r * 30); m.lineTo(px + 28, py + 12); m.stroke(); }
    }
    for (const [cx, cy, cr] of [[6, 186, 30], [17, 193, 26], [8, 199, 34], [15, 207, 28], [11, 189, 20]]) { m.fillStyle = 'rgba(0,0,0,.28)'; m.beginPath(); m.ellipse(cx * 32, cy * 32, cr, cr * .7, 0, 0, 6.3); m.fill(); m.strokeStyle = 'rgba(200,205,225,.35)'; m.lineWidth = 2; m.beginPath(); m.ellipse(cx * 32, cy * 32 - 1.5, cr, cr * .7, 0, Math.PI * 1.05, Math.PI * 1.95); m.stroke(); } // craters
    for (let i = 0; i < 26; i++) { const cx = 80 + hash(i, 71) * (W0 - 160), cy = INC_GY0 * 32 + 30 + hash(i, 72) * (INC_GY1 - INC_GY0 - 2) * 32; if (Math.hypot(cx - INC_GOL.x, cy - INC_GOL.y) < 110 || solidAtGrid(cx, cy)) continue; const col = GOL_COLS[i % 3]; m.globalAlpha = .8; m.fillStyle = col; for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(cx + k * 6 - 6, cy + 5); m.lineTo(cx + k * 6 - 3, cy - 9 - hash(i, 73 + k) * 12); m.lineTo(cx + k * 6, cy + 5); m.fill(); } m.globalAlpha = 1; } // little clusters of crystals on the floor
    for (const [x0, y0s, w, h] of INC_K3SOLID) if (y0s >= INC_GY0) for (let k = 0; k < 3; k++) { const cx = (x0 + w * (.25 + k * .25)) * 32, cy = y0s * 32 + 6; m.fillStyle = GOL_COLS[k]; m.globalAlpha = .85; m.beginPath(); m.moveTo(cx - 5, cy + 8); m.lineTo(cx - 1, cy - 14 - k * 4); m.lineTo(cx + 5, cy + 8); m.fill(); m.globalAlpha = 1; } // crystals growing on the outcrops
    const eg = (x0, y0e, x1, y1e, a0, b0, a1, b1) => { const g = m.createLinearGradient(a0, b0, a1, b1); g.addColorStop(0, 'rgba(2,2,8,.85)'); g.addColorStop(1, 'rgba(2,2,8,0)'); m.fillStyle = g; m.fillRect(x0, y0e, x1 - x0, y1e - y0e); };
    eg(64, INC_GY1 * 32 - 80, W0 - 64, INC_GY1 * 32, 0, INC_GY1 * 32, 0, INC_GY1 * 32 - 80); eg(64, INC_GY0 * 32, 140, INC_GY1 * 32, 64, 0, 140, 0); eg(W0 - 140, INC_GY0 * 32, W0 - 64, INC_GY1 * 32, W0 - 64, 0, W0 - 140, 0);
  }
  const solidAtGrid = (x, y) => { const gx = Math.floor(x / 32), gy = Math.floor(y / 32); return !INC_GRID[gy] || INC_GRID[gy][gx] !== '.'; };
  // ---------- the golem's body: a hulking creature of dark rock with glowing crystals; o: { sc, charge (crystals glow), raise (an arm goes up), crumble, capK, capA, rise (0 buried .. 1 out), calm (a caged one) } ----------
  function golFig(x, y, t, o) {
    const sc = (o.sc || 1) * (o.capK === undefined ? 1 : o.capK), ch = o.charge || 0, cr = o.crumble || 0, rs = o.rise === undefined ? 1 : o.rise; if (sc <= .02) return;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.34)'; ctx.beginPath(); ctx.ellipse(0, 6 * sc, 34 * sc, 8 * sc, 0, 0, 6.3); ctx.fill();
    if (rs < 1) { ctx.beginPath(); ctx.rect(-90 * sc, -140 * sc, 180 * sc, 140 * sc + 6 * sc); ctx.clip(); } // (while it rises everything below the ground line is hidden)
    ctx.scale(sc, sc * (1 - cr * .34)); if (o.capK !== undefined) ctx.rotate(o.capA || 0); ctx.translate(0, (1 - rs) * 84);
    const br = o.calm ? 0 : Math.sin(t * 2.4) * 1.6, sh = o.calm ? 0 : Math.sin(t * 24) * ch * 1.4; ctx.translate(sh, br * .5);
    const rock = (pts, c0, c1) => { const g = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.strokeStyle = '#1c1820'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); ctx.stroke(); };
    const crys = (cx, cy, hh, ww, ci) => { const col = GOL_COLS[ci % 3], a = (.55 + ch * .45) * (1 - cr * .7); ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = col; ctx.shadowBlur = 6 + ch * 12; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - ww, cy); ctx.lineTo(cx - ww * .2, cy - hh); ctx.lineTo(cx + ww, cy); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.moveTo(cx - ww * .2, cy - hh); ctx.lineTo(cx + ww * .1, cy - hh * .3); ctx.lineTo(cx - ww * .5, cy - hh * .2); ctx.closePath(); ctx.fill(); ctx.restore(); };
    crys(-18, -54, 26, 5, 0); crys(-8, -60, 32, 6, 1); crys(8, -60, 28, 5, 2); crys(19, -52, 22, 5, 0); // the crystals of its back
    rock([[-14, -8], [-6, -8], [-4, 2], [-17, 2]], '#4a444c', '#2c2830'); rock([[6, -8], [14, -8], [17, 2], [4, 2]], '#4a444c', '#2c2830'); // legs
    const rz = o.raise || 0, ay = -18 - rz * 52, ax = 36 + rz * 4, sw = Math.sin(t * 2.4) * 2;
    rock([[-24, -50], [-34, -40], [-38, -20 + sw], [-30, -12 + sw], [-22, -22 + sw], [-18, -44]], '#5e5862', '#363038'); // left arm
    crys(-36, -30 + sw, 16, 4, 2);
    rock([[24, -50], [34, -52 + rz * -4], [ax + 4, ay - 12], [ax + 8, ay + 6], [ax - 4, ay + 10], [20, -40]], '#5e5862', '#363038'); // right arm (it goes up to throw)
    rock([[ax - 6, ay - 12], [ax + 10, ay - 10], [ax + 14, ay + 6], [ax - 6, ay + 10]], '#6a646e', '#403a44'); crys(ax + 4, ay - 8, 10, 3, 1); // the fist
    rock([[-24, -34], [-16, -60], [10, -62], [26, -38], [18, -8], [-18, -8]], '#6a646e', '#2e2a32'); // torso
    rock([[-14, -46], [-4, -58], [8, -54], [4, -36], [-10, -32]], '#7a7480', '#4a444e'); // a lighter facet
    const cp = .5 + Math.sin(t * 3.2) * .5 * (o.calm ? .4 : 1), cg = ctx.createRadialGradient(0, -34, 1, 0, -34, 14 + ch * 8); cg.addColorStop(0, `rgba(255,255,255,${(.9 + ch * .1) * (1 - cr * .8)})`); cg.addColorStop(.4, `rgba(255,${150 + ch * 80},70,${(.55 + cp * .25 + ch * .2) * (1 - cr * .8)})`); cg.addColorStop(1, 'rgba(255,90,40,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, -34, 14 + ch * 8, 0, 6.3); ctx.fill(); ctx.restore(); // the energy core
    ctx.strokeStyle = `rgba(255,190,90,${(.4 + ch * .5) * (1 - cr * .8)})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-10, -22); ctx.lineTo(-8, -12); ctx.moveTo(0, -34); ctx.lineTo(12, -26); ctx.lineTo(10, -14); ctx.moveTo(0, -34); ctx.lineTo(-4, -50); ctx.stroke(); // glowing cracks
    rock([[-9, -72], [9, -72], [11, -62], [-11, -62]], '#7a7480', '#4a444e'); // head
    ctx.fillStyle = `rgba(120,250,255,${1 - cr * .8})`; ctx.shadowColor = '#5af0ff'; ctx.shadowBlur = 6; ctx.fillRect(-6, -69, 4, 3); ctx.fillRect(2, -69, 4, 3); ctx.shadowBlur = 0;
    if (!o.calm) for (let i = 0; i < 3; i++) { const a = t * 1.6 + i * 2.1, rr = 46 + ch * 6; ctx.fillStyle = '#5a5460'; ctx.strokeStyle = '#1c1820'; ctx.lineWidth = 1; ctx.save(); ctx.translate(Math.cos(a) * rr, -36 + Math.sin(a) * 14 * (1 + ch)); ctx.rotate(a * 2); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(0, -5); ctx.lineTo(4, 1); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } // floating pieces
    ctx.restore();
  }
  // ---------- the creature ----------
  function golSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(120, Math.round(bossPool(100, 52)));
    Object.assign(h, { dmgK: 1.25, golx: true, mini: true, title: ' ', r: 24, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, form: 'hid', ft: 0, ws: 'idle', cd: 1.4, A: null, last: '', ai: golAI, drawFn: golDraw, onKill: golKill, dyT: 0, untouchable: true, watcher: true, charge: 0, raise: 0 });
    city.inc.an = h; return h;
  }
  function golPick(h) {
    const o = ['throw', 'nova', 'beam', 'spikes'].filter(k => k !== h.last), k = o[Math.floor(Math.random() * o.length)], d = dragon; h.last = k; h.A = { k, s: 0, t: 0, n: 0, a: Math.atan2(d.y - h.y, d.x - h.x), mk: [] };
    if (k === 'spikes') for (let i = 0; i < 3; i++) h.A.mk.push({ x: d.x + (i ? (Math.random() - .5) * 150 : 0), y: d.y + (i ? (Math.random() - .5) * 110 : 0) });
    incSnd('warn');
  }
  function golRock(G, x, y, a, sp, dmg, big, col) { G.rocks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, big: !!big, dmg, col: col || null, rot: Math.random() * 6 }); }
  function golAI(h, dt) {
    const I = city && city.inc, G = I && I.gol; if (!G) return; const d = dragon; h.t += dt; h.ft += dt; h.vx = h.vy = 0;
    if (h.form === 'hid' || h.form === 'rise') { h.charge = 0; return; }
    if (h.dying) { h.hp = 1; h.dyT += dt; return; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; if (!h.A) h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'idle') return;
    const fast = h.hp < h.maxHp * .5 ? .78 : 1, A = h.A; h.charge = Math.max(0, h.charge - dt * 2.5); h.raise = Math.max(0, h.raise - dt * 4);
    if (!A) {
      if (dist > 120) { h.vx = dx / dist * 34; h.vy = dy / dist * 34; } else if (dist < 70) { h.vx = -dx / dist * 22; h.vy = -dy / dist * 22; } else { h.vx = -dy / dist * 14; h.vy = dx / dist * 14; }
      h.cd -= dt; if (h.cd <= 0 && !d.dead) golPick(h); moveBody(h, dt, h.r); return;
    }
    A.t += dt; const t = A.t, done = () => { h.A = null; h.cd = (1.1 + Math.random() * .9) * fast; h.charge = 0; };
    if (A.k === 'throw') { // it lifts a rock over its head and hurls three, a fan, at you
      h.face = Math.cos(A.a) < 0 ? -1 : 1; if (A.s === 0) { h.raise = Math.min(1, t / .6); if (t < .5) A.a = Math.atan2(d.y - h.y, d.x - h.x); if (t >= .75 * fast) { A.s = 1; A.t = 0; incSnd('stop'); const n = h.hp < h.maxHp * .5 ? 5 : 3; for (let i = 0; i < n; i++) golRock(G, h.x + h.face * 14, h.y - 40, A.a + (i - (n - 1) / 2) * .22, 250, incAnomDmg(.8), true); } }
      else if (t >= .6) done();
    } else if (A.k === 'nova') { // it gathers the energy of its crystals and releases it as a ring of shards
      if (A.s === 0) { h.charge = Math.min(1, t / (1.0 * fast)); if (t >= 1.0 * fast) { A.s = 1; A.t = 0; A.n = 0; } }
      else if (A.s === 1) { if (A.n === 0 || (A.n === 1 && t >= .5 && h.hp < h.maxHp * .5)) { const off = A.n ? Math.PI / 14 : 0; for (let i = 0; i < 14; i++) golRock(G, h.x, h.y - 30, i / 14 * 6.283 + off, 190, incAnomDmg(.7), false, GOL_COLS[i % 3]); A.n++; incSnd('stop'); shake = Math.max(shake, .35); G.ex.push({ x: h.x, y: h.y - 30, t: 0, r: 120 }); } h.charge = Math.max(0, 1 - t * 2); if (t >= (h.hp < h.maxHp * .5 ? 1 : .6)) done(); }
    } else if (A.k === 'beam') { // an energy beam: it aims, locks the line and fires
      if (A.s === 0) { h.charge = Math.min(1, t / .8); if (t < .5) A.a = Math.atan2(d.y - h.y + 4, d.x - h.x); h.face = Math.cos(A.a) < 0 ? -1 : 1; if (t >= .85 * fast) { A.s = 1; A.t = 0; incSnd('warn'); shake = Math.max(shake, .3); A.hit = false; } }
      else if (A.s === 1) { h.charge = 1; const L = 380, ex = Math.cos(A.a), ey = Math.sin(A.a), px = d.x - h.x, py = d.y - (h.y - 30), pr = px * ex + py * ey, pd = Math.abs(px * -ey + py * ex); if (!A.hit && t > .12 && pr > 0 && pr < L && pd < 20) { A.hit = true; incAnomHit(1.2, d.x, d.y); } if (t >= .55) done(); }
    } else if (A.k === 'spikes') { // crystals break through the floor under the marked places
      if (A.s === 0) { h.raise = Math.min(1, t / .5); if (t >= .9 * fast) { A.s = 1; A.t = 0; incSnd('stop'); shake = Math.max(shake, .4); for (const m of A.mk) { G.spk.push({ x: m.x, y: m.y, t: 0, col: GOL_COLS[Math.floor(Math.random() * 3)] }); if (Math.hypot(d.x - m.x, d.y - m.y) < 30) incAnomHit(1.1, m.x, m.y); } } }
      else if (t >= .5) done();
    }
  }
  function golKill(h) {
    const I = city.inc; if (h.dying) return true; h.dying = true; h.dyT = 0; h.hp = 1; h.A = null; h.charge = 0; I.fight3 = false; I.gol.rocks.length = 0; incSnd('glitch'); shake = Math.max(shake, .9); golWin(); return true;
  }
  function golDraw(h) {
    const I = city && city.inc, G = I && I.gol; if (!G || h.form === 'hid') return; const t = h.t || 0;
    const A = h.A, o = { sc: 1.15, charge: h.charge, raise: h.raise, capK: h.capK, capA: h.capA };
    if (h.form === 'rise') o.rise = Math.min(1, h.ft / 2.2); if (h.dying) o.crumble = Math.min(1, h.dyT / 1.2);
    golFig(h.x, h.y + 14, t, o);
    if (I.fight3 && !h.dying) { const k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 28, h.y - 100, 56, 5); ctx.fillStyle = '#ffb04a'; ctx.fillRect(h.x - 27, h.y - 99, 54 * k, 3); ctx.restore(); }
    void A;
  }
  // ---------- scenes ----------
  function golBrother(x, y, hat, skin, hair) { return { x, y, f: 1, mv: false, hat, skin, hair, t: Math.random() * 4, a: 1 }; }
  function incStartGol() {
    const I = city.inc, K = INC_GOL; I.ph = 'g0'; I.mode = 'gol'; I.titleTxt = 'LUNA DE #YQ57778'; I.speedK = 1;
    I.gol = { rocks: [], spk: [], ex: [], dust: [], crack: 0, flee: false, mach: 0, bro: [golBrother(K.x - 44, K.y - 54, '#ffb02a', '#c88a5a', '#2a1a10'), golBrother(K.x + 48, K.y - 56, '#ff6a2a', '#b07a50', '#10141e')], beam: null };
    dragon.hidden = true; dragon.x = K.x; dragon.y = K.y + 190; I.fade = 1; I.fadeTo = 0; I.flash = 0; cine = { t: 0, x: K.x, y: K.y - 20, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), AN = golSpawn(K.x, K.y - 24), M = GOL_MACH;
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.4, () => { incPort([K.x, K.y + 190], 0); incSnd('open'); shake = Math.max(shake, .3); });
    W(.5, () => { dragon.hidden = false; dragon.fadeIn = 0; dragon.x = K.x; dragon.y = K.y + 190; incWalkDragon(K.x - 26, K.y + 84, 70); });
    W(.5, () => { const h = incSpawn(K.x, K.y + 190, false, K.x + 30, K.y + 90, 'ready', 12); h.inEm = 0; I.esc = h; });
    W(1.2, () => {});
    W(.3, () => { const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = { x: M.x, y: M.y + 18 }; I.holoTxt = 'ESCANEANDO...'; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(2.2, () => { I.holoTxt = 'SIN ANOMALÍAS'; I.holo = 0; incSnd('beep'); }); // (the machine finds nothing: the soldier says nothing at all)
    W(2.2, () => { I.holoOn = false; I.holoTxt = null; I.esc.dev = false; });
    W(.2, () => { I.bub = null; incWalkDragon(K.x, K.y + 60, 62, incResume); });
    W(1e9, () => {});
    W(.1, () => { I.gol.crack = 1; incSnd('warn'); shake = Math.max(shake, .5); }); // the ground starts to crack where they were mining
    W(.9, () => { shake = Math.max(shake, .8); incSnd('stop'); I.gol.flee = true; for (const b of I.gol.bro) b.panic = 1; });
    W(.7, () => { AN.form = 'rise'; AN.ft = 0; I.gol.mach = 1; incSnd('stop'); shake = Math.max(shake, 1); for (let i = 0; i < 16; i++) burst(K.x + (Math.random() - .5) * 70, K.y - 10, 1, [150, 140, 160]); });
    W(2.6, () => {});
    W(.1, () => { AN.form = 'main'; I.esc.face = AN.x < I.esc.x ? -1 : 1; });
    W(.4, () => { const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = AN; I.holoTxt = null; I.holo = 0; I.scan = 0; incSnd('beep'); }); // (only now, seeing the real one, the scanner says it)
    W(3.0, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.esc.dev = false; });
    W(.1, () => { cine = null; AN.untouchable = AN.watcher = false; AN.ws = 'chase'; AN.cd = 1.2; I.fight3 = true; I.ph = 'gfight'; incGo(AN); });
    incQueue(Q);
  }
  function golWin() { // it crumbles, a soldier captures it and you go back to the base
    const I = city.inc, h = I.an, d = dragon; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.ph = 'gwin'; I.bul.length = 0; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(2.0, () => {});
    W(.5, () => { incCapStart(h, I.esc, 'gol', incResume); });
    W(1e9, () => {});
    W(1.2, () => { const q = incClamp(d.x, d.y + 110); INC_AGENT[0] = q[0]; INC_AGENT[1] = q[1]; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { I.esc.pi = 12; I.esc.ws = 'leave'; I.leaving = true; I.dgo = true; });
    incQueue(Q);
  }
  function golUpdate(dt) {
    const I = city.inc, G = I.gol, h = I.an, d = dragon;
    for (const b of G.bro) { b.t += dt; b.mv = false; if (G.flee) { const tx = b.x < INC_GOL.x ? 30 : INC_C * 32 - 30, ty = INC_GOL.y - 130; const ex = tx - b.x, ey = ty - b.y, ed = Math.hypot(ex, ey) || 1; b.x += ex / ed * 120 * dt; b.y += ey / ed * 120 * dt; b.f = ex < 0 ? -1 : 1; b.mv = true; if (b.x < 76 || b.x > (INC_C - 2) * 32 - 8) b.a = Math.max(0, b.a - dt * 3); } }
    for (let i = G.rocks.length - 1; i >= 0; i--) { // thrown rocks and shards
      const r = G.rocks[i]; if (!r) continue; r.t += dt; r.x += r.vx * dt; r.y += r.vy * dt; r.rot += dt * 6;
      if (r.t > 2.2 || solidAt(r.x, r.y)) { if (solidAt(r.x, r.y)) { for (let k = 0; k < 4; k++) sparks.push({ x: r.x, y: r.y, vx: (Math.random() - .5) * 60, vy: -Math.random() * 40, life: 0, max: .3, col: [200, 190, 210] }); } G.rocks.splice(i, 1); continue; }
      if (!d.dead && !d.fly && Math.hypot(r.x - d.x, r.y - (d.y - 2)) < (r.big ? 15 : 10)) { if (d.inv <= 0) hurtDragon({ x: r.x, y: r.y, dmg: r.dmg }); burst(r.x, r.y, 4, [200, 190, 210]); G.rocks.splice(i, 1); }
    }
    for (let i = G.spk.length - 1; i >= 0; i--) { G.spk[i].t += dt; if (G.spk[i].t > .9) G.spk.splice(i, 1); }
    for (let i = G.ex.length - 1; i >= 0; i--) { G.ex[i].t += dt; if (G.ex[i].t > .5) G.ex.splice(i, 1); }
    if (h && h.golx && h.dying) { if (Math.random() < dt * 14) burst(h.x + (Math.random() - .5) * 40, h.y - 10 - Math.random() * 40, 1, GOL_COLS[Math.floor(Math.random() * 3)] === '#5af0ff' ? [90, 240, 255] : [255, 176, 74]); }
  }
  function golWorld(time) {
    const I = city.inc, G = I.gol, h = I.an, K = INC_GOL, M = GOL_MACH;
    if (G.crack) { ctx.save(); ctx.strokeStyle = 'rgba(10,6,14,.9)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + .3, L = (26 + hash(i, 5) * 40) * (G.mach ? 1.4 : 1); ctx.beginPath(); ctx.moveTo(K.x, K.y + 6); ctx.lineTo(K.x + Math.cos(a) * L * .5, K.y + 6 + Math.sin(a) * L * .3); ctx.lineTo(K.x + Math.cos(a + .25) * L, K.y + 6 + Math.sin(a + .25) * L * .6); ctx.stroke(); } if (G.mach) { ctx.fillStyle = 'rgba(8,4,12,.85)'; ctx.beginPath(); ctx.ellipse(K.x, K.y + 8, 40, 14, 0, 0, 6.3); ctx.fill(); } ctx.restore(); }
    if (!G.noMach) { // the mining machine: a squat rig with a drill and a lamp
    ctx.save(); const tilt = G.mach ? .35 : 0, bob = G.mach ? 0 : Math.sin(time * 14) * 1.6; ctx.translate(M.x, M.y + 20); ctx.rotate(tilt); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 8, 34, 7, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#4a5a74'; ctx.strokeStyle = '#1a2234'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(-30, -22, 60, 26, 4); ctx.fill(); ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#e8c030' : '#14141a'; ctx.fillRect(-28 + i * 9, -4, 9, 5); }
    ctx.fillStyle = '#10182a'; ctx.fillRect(-22, -18, 18, 9); ctx.fillStyle = G.mach ? '#ff5a4a' : (Math.floor(time * 3) % 2 ? '#7aff9a' : '#3a8a5a'); ctx.fillRect(-20, -16, 14, 5); ctx.fillStyle = '#8a97b0'; ctx.fillRect(8, -34, 4, 14); ctx.fillStyle = G.mach ? '#ff5a4a' : (Math.floor(time * 4) % 2 ? '#ffd04a' : '#8a6a1a'); ctx.beginPath(); ctx.arc(10, -36, 3.4, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#8a97b0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(14, 2); ctx.lineTo(14, 22 + bob); ctx.stroke(); ctx.fillStyle = '#c8d0e0'; ctx.beginPath(); ctx.moveTo(8, 22 + bob); ctx.lineTo(20, 22 + bob); ctx.lineTo(14, 34 + bob); ctx.closePath(); ctx.fill(); // the drill
    ctx.restore();
    if (!G.mach && !G.flee) { ctx.save(); ctx.fillStyle = 'rgba(200,190,210,.5)'; for (let i = 0; i < 3; i++) { const k = (time * 1.4 + i / 3) % 1; ctx.globalAlpha = (1 - k) * .6; ctx.beginPath(); ctx.arc(M.x + 14 + Math.sin(i * 3 + k * 5) * 8, M.y + 50 - k * 22, 2 + k * 3, 0, 6.3); ctx.fill(); } ctx.restore(); }
    }
    for (const b of G.bro) { if (b.a <= .02) continue; ctx.save(); ctx.globalAlpha = b.a; incFig({ x: b.x, y: b.y, f: b.f, t: b.t, mv: b.mv, bare: true, skin: b.skin, hair: b.hair, nogun: true, aim: false }); ctx.fillStyle = b.hat; ctx.strokeStyle = '#3a2a10'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b.x, b.y - 11, 5.6, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillRect(b.x - 6.6, b.y - 11.4, 13.2, 1.8); if (b.panic) { ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('!', b.x, b.y - 22 + Math.sin(time * 30) * 1.2); } ctx.restore(); }
    // telegraphs of the attacks
    if (h && h.golx && h.A && !h.dying) { const A = h.A;
      if (A.k === 'nova' && A.s === 0) { ctx.save(); ctx.strokeStyle = `rgba(255,190,90,${.3 + h.charge * .5})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y - 30, 130 * (1 - h.charge * .6), 0, 6.3); ctx.stroke(); ctx.restore(); }
      if (A.k === 'beam') { const L = 380, ex = Math.cos(A.a), ey = Math.sin(A.a), x0 = h.x, y0 = h.y - 30; ctx.save(); ctx.globalCompositeOperation = 'lighter';
        if (A.s === 0) { ctx.strokeStyle = `rgba(255,${A.t < .5 ? 190 : 70},70,${.25 + Math.sin(time * 30) * .12})`; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ex * L, y0 + ey * L); ctx.stroke(); }
        else { const w = 22 * (1 - A.t / .6 * .4); ctx.strokeStyle = 'rgba(255,170,70,.45)'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ex * L, y0 + ey * L); ctx.stroke(); ctx.strokeStyle = 'rgba(255,250,220,.95)'; ctx.lineWidth = w * .4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + ex * L, y0 + ey * L); ctx.stroke(); }
        ctx.restore(); }
      if (A.k === 'spikes' && A.s === 0) { ctx.save(); for (const m of A.mk) { ctx.strokeStyle = `rgba(255,90,70,${.45 + Math.sin(time * 20) * .25})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(m.x, m.y + 6, 24, 9, 0, 0, 6.3); ctx.stroke(); ctx.fillStyle = 'rgba(255,90,70,.12)'; ctx.fill(); } ctx.restore(); }
    }
    for (const s of G.spk) { const k = Math.min(1, s.t / .15), f = s.t > .6 ? Math.max(0, 1 - (s.t - .6) / .3) : 1; ctx.save(); ctx.globalAlpha = f; ctx.fillStyle = s.col; ctx.shadowColor = s.col; ctx.shadowBlur = 10; for (let q = -1; q <= 1; q++) { ctx.beginPath(); ctx.moveTo(s.x + q * 10 - 6, s.y + 8); ctx.lineTo(s.x + q * 10, s.y + 8 - (34 - Math.abs(q) * 10) * k); ctx.lineTo(s.x + q * 10 + 6, s.y + 8); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    for (const e of G.ex) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,200,120,${1 - e.t / .5})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e.x, e.y, 20 + e.t / .5 * e.r, 0, 6.3); ctx.stroke(); ctx.restore(); }
    for (const r of G.rocks) { ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.rot); if (r.fire) { ctx.globalCompositeOperation = 'lighter'; const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, 16); fg.addColorStop(0, 'rgba(255,250,210,.95)'); fg.addColorStop(.4, 'rgba(255,150,50,.8)'); fg.addColorStop(1, 'rgba(255,70,20,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 6.3); ctx.fill(); } else if (r.col) { ctx.fillStyle = r.col; ctx.shadowColor = r.col; ctx.shadowBlur = 8; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(0, -8); ctx.lineTo(5, 0); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); } else { const s = r.big ? 1.5 : 1; ctx.fillStyle = '#6a646e'; ctx.strokeStyle = '#1c1820'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-8 * s, -3 * s); ctx.lineTo(-2 * s, -9 * s); ctx.lineTo(8 * s, -4 * s); ctx.lineTo(7 * s, 6 * s); ctx.lineTo(-4 * s, 8 * s); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-3 * s, -6 * s, 5 * s, 2 * s); } ctx.restore(); }
  }
