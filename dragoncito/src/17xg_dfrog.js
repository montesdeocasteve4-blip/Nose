  // ===== La cripta del sapo (a mission of the guild, rank E): a swamp crypt. Frogs jump out of the bog, and at the end sits the Frog King with his crown. Everything here is much stronger than in the rank F dungeons =====
  const DF_COLS = 58, DF_END = 51.6;
  const DF_AMB = [{ x: 8, s: 't' }, { x: 13, s: 'b' }, { x: 18, s: 't' }, { x: 18, s: 'b' }, { x: 24, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }, { x: 35, s: 't' }, { x: 40, s: 'b' }, { x: 45, s: 't' }, { x: 45, s: 'b' }]; // the holes of the bog (3 wide)
  const DF_EVENTS = [{ x: 5.5, k: 'front', n: 3 }, { x: 7.8, k: 'amb', a: [0] }, { x: 11, k: 'front', n: 3 }, { x: 12.2, k: 'amb', a: [1] }, { x: 16.5, k: 'amb', a: [2, 3] }, { x: 21, k: 'front', n: 3 }, { x: 22.8, k: 'amb', a: [4] }, { x: 27.5, k: 'amb', a: [5, 6] }, { x: 31.5, k: 'front', n: 4 }, { x: 33.6, k: 'amb', a: [7] }, { x: 38, k: 'amb', a: [8] }, { x: 43.4, k: 'amb', a: [9, 10] }, { x: 47, k: 'front', n: 4 }, { x: 47.5, k: 'boss' }];
  const DF_CFG = { amb: DF_AMB, events: DF_EVENTS, boss: 'kg', bossName: 'Rey Sapo · El soberano del pantano', title: '🐸 La cripta del sapo · Misión rango E', mission: 'cripta', lvl: 15, k: 0.55, weapon: 'crown', reward: 60, xpMul: 4.5, front: 'fr', endX: DF_END, win: 'El Rey Sapo cae de su trono con un croar apagado. La cripta se hunde en el silencio... y nadie sospecha del detective.' };
  Object.assign(DG_K, { fr: { hp: 5, dmg: .85, sp: 54, r: 8, sc: 1.1 }, kg: { hp: 60, dmg: .8, sp: 40, r: 24, sc: 1.9 } }); // (rank E: about two and a half times the life and four times the blows of the rank F ones)
  const DF_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DF_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 50, 6, '.'); put(51, 1, 56, 7, '.');
    for (const a of DF_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    for (const [x, y] of [[4, 2], [5, 2], [10, 6], [11, 6], [15, 2], [16, 2], [21, 6], [22, 6], [26, 2], [27, 2], [32, 6], [33, 6], [37, 2], [38, 2], [42, 6], [48, 2], [48, 6], [8, 4], [14, 3], [20, 5], [27, 4], [34, 4], [41, 3], [46, 5], [54, 3], [53, 6]]) g[y][x] = 'o'; // (mossy stumps and lily ponds: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dfPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) {
        const b = 48 + Math.floor(h * 14); m.fillStyle = `rgb(${b},${b + 24},${b - 8})`; m.fillRect(px, py, T, T);
        for (let k = 0; k < 6; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? 'rgba(20,40,20,.35)' : 'rgba(110,150,70,.22)'; m.beginPath(); m.ellipse(px + hash(k, y * 5 + x) * T, py + hash(x * 7, y + k) * T, 1.6 + q * 3, 1 + q * 1.6, hash(k, x), 0, 6.3); m.fill(); }
        if (h > .86) { m.fillStyle = 'rgba(70,120,160,.5)'; m.beginPath(); m.ellipse(px + 16, py + 17, 10, 5, 0, 0, 6.3); m.fill(); m.strokeStyle = 'rgba(200,230,255,.3)'; m.lineWidth = 1; m.beginPath(); m.ellipse(px + 15, py + 16, 6, 2.6, 0, 0, 6.3); m.stroke(); }
      } else {
        m.fillStyle = '#16231a'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 6; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#1e3224' : '#101a14'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 4 + q * 7, 3 + q * 5, hash(k, y), 0, 6.3); m.fill(); }
        if (hash(x, y * 9) > .82) { m.fillStyle = 'rgba(110,160,80,.5)'; m.beginPath(); m.ellipse(px + 14, py + 8, 9, 5, 0, 0, 6.3); m.fill(); }
        if (hash(x * 2, y) > .88) { m.strokeStyle = '#3a6a2a'; m.lineWidth = 1.6; m.lineCap = 'round'; m.beginPath(); m.moveTo(px + 6, py); m.bezierCurveTo(px + 12, py + 10, px + 2, py + 20, px + 10, py + 31); m.stroke(); } // a hanging vine
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T, pond = hash(x, y) > .5; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 25, 13, 4, 0, 0, 6.3); m.fill();
      if (pond) { m.fillStyle = '#2a5a7a'; m.strokeStyle = '#0e2230'; m.lineWidth = 1.4; m.beginPath(); m.ellipse(px + 16, py + 19, 14, 8, 0, 0, 6.3); m.fill(); m.stroke(); for (const [ox, oy] of [[9, 18], [19, 21], [22, 16]]) { m.fillStyle = '#4a9a3a'; m.beginPath(); m.ellipse(px + ox, py + oy, 4.4, 2.6, 0, 0, 6.3); m.fill(); m.strokeStyle = '#1e4a16'; m.lineWidth = .8; m.stroke(); } m.fillStyle = '#f0a0c0'; m.beginPath(); m.arc(px + 20, py + 15, 1.8, 0, 6.3); m.fill(); }
      else { m.fillStyle = '#5a4a32'; m.strokeStyle = '#1e160a'; m.lineWidth = 1.4; m.beginPath(); m.ellipse(px + 16, py + 20, 11, 8, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#6a9a4a'; m.beginPath(); m.ellipse(px + 15, py + 14, 9, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#3a5a2a'; m.fillRect(px + 8, py + 12, 3, 3); } }
    for (const a of DF_AMB) { m.fillStyle = 'rgba(0,0,0,.5)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); }
    for (let i = 0; i < 26; i++) { const x = (2 + hash(i, 1) * 48) * T, y = (2.3 + hash(i, 2) * 4.4) * T; if (grid[Math.floor(y / T)][Math.floor(x / T)] !== 0) continue; m.strokeStyle = '#7a9a5a'; m.lineWidth = 1.4; m.lineCap = 'round'; for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(x + k * 3, y + 4); m.lineTo(x + k * 3 + (k - 1) * 2, y - 8 - k); m.stroke(); } m.fillStyle = '#7a5a2a'; m.fillRect(x + 3, y - 12, 3, 7); } // reeds and cattails
    for (const bx of [3, 10, 17, 24, 31, 38, 44, 49]) { const px = bx * T; for (const py of [2 * T - 4, 6 * T + 4]) { m.fillStyle = '#3a2e1a'; m.strokeStyle = '#120c06'; m.lineWidth = 1.4; m.fillRect(px - 4, py - 6, 8, 18); m.strokeRect(px - 4, py - 6, 8, 18); m.fillStyle = 'rgba(120,180,90,.4)'; m.fillRect(px - 4, py - 6, 8, 4); } }
    const gr = m.createLinearGradient(0, 0, 4 * T, 0); gr.addColorStop(0, 'rgba(170,220,190,.3)'); gr.addColorStop(1, 'rgba(170,220,190,0)'); m.fillStyle = gr; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // the throne room: a great pond with a mossy throne of stone and a ring of lily pads
    m.fillStyle = '#25506a'; m.strokeStyle = '#0c1c28'; m.lineWidth = 3; m.beginPath(); m.ellipse(54 * T, 4 * T, 3.2 * T, 2.6 * T, 0, 0, 6.3); m.fill(); m.stroke(); m.strokeStyle = 'rgba(200,235,255,.3)'; m.lineWidth = 1; for (let i = 0; i < 3; i++) { m.beginPath(); m.ellipse(54 * T, 4 * T, (1 + i * .8) * T, (.7 + i * .6) * T, 0, 0, 6.3); m.stroke(); }
    for (const [x, y] of [[51.8, 3], [52.6, 5.4], [55.8, 2.6], [56, 5.2], [54, 1.7], [54.4, 6.4]]) { m.fillStyle = '#4a9a3a'; m.strokeStyle = '#1e4a16'; m.lineWidth = 1; m.beginPath(); m.ellipse(x * T, y * T, 11, 6, 0, 0, 6.3); m.fill(); m.stroke(); }
    m.fillStyle = '#5a6a5a'; m.strokeStyle = '#0e140e'; m.lineWidth = 2; m.fillRect(55.2 * T, 3 * T, 1.6 * T, 2 * T); m.strokeRect(55.2 * T, 3 * T, 1.6 * T, 2 * T); m.fillStyle = '#6a9a4a'; m.fillRect(55.2 * T, 3 * T, 1.6 * T, 8);
  }
  // ---------- the frog ----------
  function dfFrog(x, y, sc, o) {
    const skin = o.flash ? '#fff' : '#5aa83a', dk = o.flash ? '#fff' : '#2f6a1e', bel = o.flash ? '#fff' : '#d8e8a0', ol = '#12260a', hop = o.walk ? Math.abs(Math.sin(o.t * 7)) : 0, up2 = hop * 5, tg = o.tongue || 0;
    ctx.save(); ctx.translate(x, y - up2); ctx.scale((o.face || 1) * sc, sc); if (o.lying) { ctx.translate(0, 4); ctx.rotate(Math.PI); ctx.translate(0, -4); } ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = dk; ctx.strokeStyle = ol; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(-5.6, 5, 4.6, 3, -.3 + hop * .4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(1.4, 6.4, 4, 2.4, .1, 0, 6.3); ctx.fill(); ctx.stroke(); // hind legs
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 0, 9.4, 6.8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = bel; ctx.beginPath(); ctx.ellipse(1, 2.6, 6.4, 3.4, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = dk; for (const [wx, wy] of [[-4, -3], [-1, -4.6], [3, -3.6], [-6, 0.6]]) { ctx.beginPath(); ctx.arc(wx, wy, 1.1, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(8, -1, 5.4, 4.6, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    for (const ex of [5.6, 9]) { ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(ex, -5, 2.7, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f6e84a'; ctx.beginPath(); ctx.arc(ex + .3, -5, 1.7, 0, 6.3); ctx.fill(); ctx.fillStyle = '#14100a'; ctx.fillRect(ex, -6.3, .9, 2.6); }
    ctx.strokeStyle = ol; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4, .4); ctx.quadraticCurveTo(9, 3.4, 13, .2); ctx.stroke();
    if (tg > 0) { ctx.strokeStyle = '#d8485a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(12, 1); ctx.lineTo(12 + 26 * tg, 1 - 2 * tg); ctx.stroke(); ctx.fillStyle = '#d8485a'; ctx.beginPath(); ctx.arc(12 + 26 * tg, 1 - 2 * tg, 2.6, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  function dfKing(h, sc, o) { // the Frog King: huge, warty, a pale belly, bulging eyes and a golden crown
    const skin = o.flash ? '#fff' : o.rage ? '#8a8a3a' : '#4f8f3a', dk = o.flash ? '#fff' : o.rage ? '#5a5a22' : '#2d5a22', bel = o.flash ? '#fff' : '#e0e8a8', ol = '#10200a', f = h.face || 1, crouch = o.crouch || 0, air = o.air || 0, sac = o.sac || 0;
    ctx.save(); ctx.translate(h.x, h.y - air); ctx.scale(f * sc, sc * (1 - crouch * .18)); if (o.dead) { ctx.translate(0, 5); ctx.rotate(.5); } ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = dk; ctx.strokeStyle = ol; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(-8, 5, 6, 3.6, -.3, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(2, 7, 5.4, 3, .1, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, -1, 12.4, 9.2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = bel; ctx.beginPath(); ctx.ellipse(1.6, 2.6, 8.4, 5, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = dk; for (const [wx, wy, r] of [[-7, -4, 1.7], [-3, -7, 1.4], [3, -6, 1.6], [-9, 1, 1.3], [6, -2, 1.2], [-1, -3, 1.3]]) { ctx.beginPath(); ctx.arc(wx, wy, r, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = '#8a1a2a'; ctx.strokeStyle = ol; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-8, -8); ctx.quadraticCurveTo(-2, -2, 6, -8); ctx.lineTo(6, -10); ctx.quadraticCurveTo(-2, -12, -8, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); // a little red cape on the back
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(10.4, -2, 7.4, 6.2, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    if (sac > 0) { ctx.fillStyle = bel; ctx.beginPath(); ctx.ellipse(11, 4.6 + sac * 2, 4 + sac * 4, 2.6 + sac * 4, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
    for (const ex of [6.6, 11.8]) { ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(ex, -8, 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f6e84a'; ctx.beginPath(); ctx.arc(ex + .4, -8, 2.3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#14100a'; ctx.fillRect(ex, -9.8, 1.1, 3.6); }
    const open = o.open || 0; ctx.strokeStyle = ol; ctx.lineWidth = 1.2; if (open > .1) { ctx.fillStyle = '#7a1a2a'; ctx.beginPath(); ctx.moveTo(5, 0); ctx.quadraticCurveTo(12, 1 + open * 4, 17.4, -.4); ctx.quadraticCurveTo(12, 3 + open * 6, 5, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(11, 3.6, 17.4, -.4); ctx.stroke(); }
    if (o.tongue > 0) { ctx.strokeStyle = '#d8485a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(16, .6); ctx.lineTo(16 + 34 * o.tongue, .6 - 2 * o.tongue); ctx.stroke(); ctx.fillStyle = '#d8485a'; ctx.beginPath(); ctx.arc(16 + 34 * o.tongue, .6 - 2 * o.tongue, 3.4, 0, 6.3); ctx.fill(); }
    // the crown: gold with three points, jewels and a green gem
    ctx.save(); ctx.translate(9.4, -14.4); ctx.rotate(.14); ctx.fillStyle = o.flash ? '#fff' : '#f2c63a'; ctx.strokeStyle = '#6a4a0a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-6, 3); ctx.lineTo(-6.6, -3.6); ctx.lineTo(-3.2, -.4); ctx.lineTo(0, -5.6); ctx.lineTo(3.2, -.4); ctx.lineTo(6.6, -3.6); ctx.lineTo(6, 3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d82a3a'; ctx.beginPath(); ctx.arc(-3.4, 1, 1, 0, 6.3); ctx.arc(3.4, 1, 1, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3ae08a'; ctx.beginPath(); ctx.arc(0, .6, 1.4, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.restore();
  }
  function dfDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', boss = h.dgg === 'kg';
    if (h.ws === 'rise') { const k = Math.max(0, Math.min(1, h.wt / .9)); ctx.save(); ctx.fillStyle = '#2a5a7a'; ctx.beginPath(); ctx.ellipse(x, y + 8, 13 * (1 - k * .2), 4.4, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.rect(x - 18, y - 22, 36, 31); ctx.clip(); ctx.globalAlpha = Math.min(1, k * 1.6); dfFrog(x, y + (1 - k) * 12, K.sc, { face: h.face, t: h.t }); ctx.restore(); return; }
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9 * K.sc, (boss ? 15 : 9) * K.sc, 3 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && h.ws === 'die' && Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0);
    if (boss) dfKing(h, K.sc, { flash: h.hurtFlash > 0, dead: h.ws === 'die', rage: h.hp < h.maxHp * .5, crouch: h.ws === 'leapW' ? Math.min(1, h.wt / .5) : 0, air: h.ws === 'leap' ? Math.sin(Math.min(1, h.wt / .7) * Math.PI) * 30 : 0, sac: h.ws === 'croakW' ? Math.min(1, h.wt / .9) : h.ws === 'spitW' ? .5 : 0, open: h.ws === 'tongue' || h.ws === 'spitW' || h.ws === 'croakW' || h.ws === 'swat' ? 1 : h.ws === 'tongueW' ? .5 : 0, tongue: h.ws === 'tongue' ? Math.min(1, h.wt / .12) * (h.wt > .26 ? Math.max(0, 1 - (h.wt - .26) / .09) : 1) : 0 });
    else dfFrog(x, y, K.sc, { face: h.face, walk: !!h.walk && h.ws === 'walk', t: h.t * 1.6, flash: h.hurtFlash > 0, lying: dead, tongue: h.ws === 'swing' ? Math.min(1, h.wt / .1) : 0 });
    ctx.restore();
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 18; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 18, bw, 2.6); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 18, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 8 * K.sc, 8 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- the boss ----------
  function dfBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('kg', 54 * 32, 4 * 32, false); h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; cine = { t: 0, x: 50 * 32, y: 4 * 32, len: 3 }; dsSnd('crack'); shake = 1;
    setTimeout(() => say('👑 ¡El Rey Sapo!', '#d8ff9a', true), 400);
  }
  function dfBossAI(h, dt) { // slow and huge: a long tongue, a leap that shakes the ground, bubbles of poison and, hurt, he croaks and calls his subjects
    const G = city.gb, t = dgTarget(h), K = DG_K.kg; h.wt += dt; h.cdT = (h.cdT === undefined ? 2.5 : h.cdT) - dt; h.cdL = (h.cdL === undefined ? 7 : h.cdL) - dt; h.cdS = (h.cdS === undefined ? 4.5 : h.cdS) - dt; h.cdC = (h.cdC === undefined ? 0 : h.cdC) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.8) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws === 'walk' || h.ws === 'tongueW' || h.ws === 'spitW' || h.ws === 'leapW') h.face = dx < 0 ? -1 : 1;
    if (h.hp < h.maxHp * .5 && h.cdC <= 0 && h.ws === 'walk') { h.ws = 'croakW'; h.wt = 0; dsSnd('crack'); }
    switch (h.ws) {
      case 'walk': { const want = dist > 40 ? 1 : dist < 26 ? -.4 : 0, orb = Math.sin(h.t * 1.7) * .5; dsMove(h, (ux * want * K.sp * rage - uy * orb * K.sp * .6) * dt, (uy * want * K.sp * rage + ux * orb * K.sp * .6) * dt); h.walk = true; // (he keeps moving: he circles you instead of standing still)
        if (h.cdA <= 0 && dist < 50) { h.ws = 'swatW'; h.wt = 0; h.hit = false; dsSnd('warn'); }
        else if (h.cdT <= 0 && dist > 34 && dist < 150) { h.ws = 'tongueW'; h.wt = 0; h.ta = Math.atan2(uy, ux); dsSnd('warn'); }
        else if (h.cdS <= 0 && dist > 70 && dist < 280) { h.ws = 'spitW'; h.wt = 0; dsSnd('warn'); }
        else if (h.cdL <= 0 && dist > 60) { h.ws = 'leapW'; h.wt = 0; h.lx0 = h.x; h.ly0 = h.y; h.lx1 = Math.max(32 * 32, Math.min(55.5 * 32, t.x - ux * 14)); h.ly1 = Math.max(2 * 32, Math.min(6.6 * 32, t.y)); dsSnd('warn'); }
        break; }
      case 'tongueW': h.walk = false; h.ta = Math.atan2(uy, ux); if (h.wt > .7 / rage) { h.ws = 'tongue'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'tongue': if (!h.hit && h.wt > .08) { h.hit = true; const ex = h.x + Math.cos(h.ta) * 92, ey = h.y + Math.sin(h.ta) * 92; for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead) { const ax = tt.x - h.x, ay = tt.y - 4 - h.y, L = 92, proj = Math.max(0, Math.min(L, ax * Math.cos(h.ta) + ay * Math.sin(h.ta))), px = h.x + Math.cos(h.ta) * proj, py = h.y + Math.sin(h.ta) * proj; if (Math.hypot(tt.x - px, tt.y - 4 - py) < 16) dgHit(tt, K.dmg, h); } } if (h.wt > .36) { h.ws = 'walk'; h.wt = 0; h.cdT = 2.1 / rage + Math.random() * .8; } break;
      case 'spitW': h.walk = false; if (h.wt > .6) { for (const a of [-.3, 0, .3]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 16, y: h.y - 10, vx: Math.cos(ang) * 105, vy: Math.sin(ang) * 105, t: 0, rot: 0, venom: true, dmg: K.dmg * .7 }); } dsSnd('swish'); h.ws = 'rec'; h.wt = 0; h.cdS = 4 / rage; } break;
      case 'rec': h.walk = false; if (h.wt > .35) { h.ws = 'walk'; h.wt = 0; } break;
      case 'swatW': h.walk = false; if (h.wt > .4 / rage) { h.ws = 'swat'; h.wt = 0; dsSnd('swish'); } break;
      case 'swat': if (!h.hit && h.wt > .06) { h.hit = true; for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 56) dgHit(tt, K.dmg * .8, h); } if (h.wt > .3) { h.ws = 'walk'; h.wt = 0; h.cdA = 1.3 / rage; } break;
      case 'leapW': h.walk = false; if (h.wt > .5) { h.ws = 'leap'; h.wt = 0; dsSnd('swish'); } break;
      case 'leap': { const k = Math.min(1, h.wt / .7); h.x = h.lx0 + (h.lx1 - h.lx0) * k; h.y = h.ly0 + (h.ly1 - h.ly0) * k; if (k >= 1) { h.ws = 'walk'; h.wt = 0; h.cdL = 6.5 / rage + Math.random() * 1.5; shake = Math.max(shake, .8); dsSnd('crack'); (G.rings = G.rings || []).push({ x: h.x, y: h.y + 4, t: 0 }); burst(h.x, h.y + 4, 22, [90, 140, 70]); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 66) dgHit(tt, K.dmg * 1.3, h); } break; }
      case 'croakW': h.walk = false; if (h.wt > .9) { for (let i = 0; i < 3; i++) { const q = dgSpawn('fr', h.x + (i - 1) * 46, h.y + (Math.random() - .5) * 50, true); q.ws = 'rise'; q.wt = -i * .15; q.untouchable = true; } burst(h.x, h.y, 16, [90, 160, 70]); shake = Math.max(shake, .4); h.ws = 'walk'; h.wt = 0; h.cdC = 24; } break;
    }
  }
  function dfGround(time) { // the holes of the bog: a cover of lily pads that shakes, then water
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0; ctx.translate(sh, 0); ctx.fillStyle = '#2a5a7a'; ctx.beginPath(); ctx.ellipse(px, py, 44, 13, 0, 0, 6.3); ctx.fill(); for (const [ox, oy] of [[-26, 2], [-8, -3], [12, 3], [28, -2], [0, 6]]) { ctx.fillStyle = '#4a9a3a'; ctx.strokeStyle = '#1e4a16'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, 11, 5.6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } }
      else { ctx.fillStyle = '#1e4666'; ctx.beginPath(); ctx.ellipse(px, py, 44, 13, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(200,235,255,.35)'; ctx.lineWidth = 1; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.ellipse(px, py, 18 + i * 12 + Math.sin(time * 2 + i) * 2, 5 + i * 3, 0, 0, 6.3); ctx.stroke(); } }
      ctx.restore(); }
  }
  registerMap({ id: 'dfrog', challenge: true, hidden: true, name: 'La cripta del sapo', label: 'La cripta del sapo', ico: '🐸', boss: 'Rey Sapo', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DF_MAP, paint: m => dfPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '🐸 La cripta del sapo', bg: '#06100a',
    torches: () => [[4, 1.9], [10.5, 1.9], [17, 7.1], [24, 1.9], [30, 7.1], [37, 1.9], [43, 7.1], [49.4, 1.9], [49.4, 7.1], [52, 1.5], [56, 1.5], [52, 7.5], [56, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(4,14,8,.72)', onEnter: () => dgEnter(), update: dt => dgUpdate(dt), drawGround: t => dfGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
